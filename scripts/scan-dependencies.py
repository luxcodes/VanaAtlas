"""Regenerate pinned recipe metadata offline. Requires Python 3.10+ and objdump for DLL imports."""
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

# Skip comments, quoted text and long strings when finding Lua calls. Never evaluate a script.
TOKEN = re.compile(r"""--\[(=*)\[.*?\]\1\]|--[^\r\n]*|\[(=*)\[.*?\]\2\]|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[A-Za-z_]\w*|\.\.|\S""", re.S)
LOADERS = {"require", "include", "dofile", "loadfile"}
LUA = {"bit","ffi","jit","string","table","math","package","coroutine","debug","os","io","utf8","bit32"}
RUNTIME = {
    "Ashita": set("bitreader chat common d3d8 fonts imgui inheritance json mime primitives reflect reflex scaling settings socket sugar switch win32types".split()),
    "Windower": set("actions chat config dialog extdata files functions images json lists logger ltn12 luau maths matrices mime packets queues resources sets slips socket ssl strings tables texts timeit vectors xml".split()),
}

def module(path):
    return path.lower().replace(chr(92), "/").removesuffix(".lua").replace(".", "/").removesuffix("/init")

def scan(platform, sources, files):
    """Literal references are evidence, not a claim that a conditional import always runs."""
    local = {module(p) for p in files if p.lower().endswith(".lua")}
    deps = {key:set() for key in ("bundled", "runtime", "unresolved", "nativeFiles", "nativeLoads", "dynamic")}
    deps["nativeFiles"].update(p for p in files if p.lower().endswith(".dll"))
    for path, source in sources.items():
        tokens = [m[0] for m in TOKEN.finditer(source) if not m[0].startswith("--")] + [""]*5
        for i, token in enumerate(tokens[:-5]):
            native = token == "ffi" and tokens[i+1:i+3] == [".","load"]
            if not native and token not in LOADERS:
                continue
            if tokens[i-1] in ("function",":","."):
                continue
            j = i + (3 if native else 1)
            if tokens[j] == "(":
                j += 1
            elif not tokens[j].startswith(("'",'"',"[")):
                continue
            value = tokens[j]
            if not value.startswith(("'",'"')) or tokens[j+1] == "..":
                deps["dynamic"].add(path)
                continue
            name = value[1:-1].replace(chr(92)*2,"/")
            if not name or len(name)>180 or any(ord(c)<32 for c in name):
                deps["dynamic"].add(path)
                continue
            key = module(name)
            if native:
                group = "nativeLoads"
            elif key in local or module(path).rpartition("/")[0]+"/"+key in local:
                group = "bundled"
            elif key.split("/")[0] in LUA | RUNTIME[platform]:
                group = "runtime"
            else:
                group = "unresolved"
            deps[group].add(name)
    return {k:sorted(v) for k,v in deps.items() if v}

def inspect_dll(data):
    with tempfile.TemporaryDirectory() as temp:
        file=Path(temp)/"module.dll"
        file.write_bytes(data)
        output=subprocess.check_output(["objdump","-p",str(file)],timeout=10).decode(errors="replace")
    return set(re.findall(r"DLL Name:\s+(\S+)",output)), "expCreatePlugin" in output

def generate(cache):
    archives=json.loads(Path("src/review/archives.json").read_text())
    result={}
    for a in archives:
        path=cache/(a["sha256"]+".zip")
        if hashlib.sha256(path.read_bytes()).hexdigest()!=a["sha256"]:
            raise ValueError("Invalid archive digest: "+a["url"])
        with zipfile.ZipFile(path) as z:
            for r in a["recipes"]:
                root=(r["root"]+"/") if r["root"] else ""
                files=r["files"]
                kind=r.get("kind","addon")
                folder=r.get("destination") or r["root"].split("/")[-1]
                entry=next(f for f in files if f.lower()==(r["key"]+".dll" if kind=="plugin" else folder.lower()+".lua"))
                sources={f:z.read(root+f).decode("utf8","replace") for f in files if f.lower().endswith(".lua")}
                deps=scan(r["platform"],sources,files)
                imports=set()
                for dll in deps.get("nativeFiles",[]):
                    names,plugin=inspect_dll(z.read(root+dll))
                    if plugin != (kind=="plugin" and dll==entry):
                        raise ValueError("Review DLL entry point: "+dll)
                    imports.update(names)
                if imports:
                    deps["imports"]=sorted(imports)
                identity=r["platform"]+":"+r["key"]
                if identity in result:
                    raise ValueError(identity)
                result[identity]=dict(sha256=a["sha256"],entryPoint=entry,dependencies=deps)
    return result

if __name__=="__main__":
    records=generate(Path(sys.argv[1]))
    Path("src/review/dependencies.json").write_text("{\n"+",\n".join("  "+json.dumps(k)+": "+json.dumps(v) for k,v in sorted(records.items()))+"\n}\n")
