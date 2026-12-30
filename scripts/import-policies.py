"""Extract metadata from locally saved public list responses without executing site code.
Usage: python scripts/import-policies.py horizon.js phoenix.js unbound.html launcher.html YYYY-MM-DD
Requires Beautiful Soup 4. Review the diff before committing, especially policy text and aliases.
"""
import json
import re
import sys
from datetime import date
from pathlib import Path
from bs4 import BeautifulSoup

horizon, phoenix, unbound, launcher = [Path(p).read_text() for p in sys.argv[1:5]]
checked = date.fromisoformat(sys.argv[5]).isoformat()
output = Path(__file__).resolve().parents[1] / 'src' / 'policies'

conditions = {
    "Chatmon": "Use the original script. Changes require separate approval.",
    "Fillmode": "Do not use visibility through walls to take otherwise impossible actions, including pulling hidden enemies.",
    "NinjaTool": "No automation of the elemental cycle or switching between Ichi and Ni.",
    "Shorthand": "No claiming or unfair advantages. On Ashita this includes targeting unclaimed enemies by name in commands or macros.",
    "XIUI": "Only the Horizon build is approved.",
    "Wireframe": "Do not use visibility through walls to take otherwise impossible actions.",
}
notes = {
    "AreYouSure": "Confirms high-value sales and drops.",
    "Barfiller": "Crash risk.", "ConsolidatedUI": "Renamed HXUI.",
    "HXIPresence": "Also called HXUIPresence.", "InstantChat": "Crash risk.",
    "Me": "XITools component.", "Packetflow": "Reported stability problems.",
    "Petinfo": "Includes Ayechonk’s updated version.", "Recasts": "Nexus Mods variant of Recast.",
    "XITools": "Covers cast, craft, fishe, inv, me, pet, tgt, tracker, treas, us and week.",
    "Xivui": "Crash risk.", "ASCII-Joy": "Affected by the Taxi prohibition.",
    "Dats": "Conflicts with the launcher’s XIPivot setup.", "Debuff": "Affected by the Cancel prohibition.",
    "ja0wait": "Also applies to equivalent animation lock bypasses.", "RFKAway": "Includes forks.",
    "Wheel": "XITools component.",
}
phoenix_rules = {
    "boussole": "Keep monster tracking, outbound packets and widescan disabled.",
    "EnemyBar": "Hide distance.", "enemybar2": "Hide distance.",
    "MoveItems": "Disable automatic stowing.",
}
def save(key, rows, expected):
    if len(rows) != expected:
        raise ValueError(f"Review {key} size before importing: {len(rows)}")
    lines = [json.dumps(row, ensure_ascii=False) for row in rows]
    (output / (key+'.json')).write_text('{"checked":"'+checked+'","entries":[\n  '+',\n  '.join(lines)+'\n]}\n')

rows = []
sections = re.split(r'\{platform:"(ashita|windower)",status:"(approved|prohibited)",label:"[^"]+",items:\[', horizon)
if len(sections)!=13:
    raise ValueError("Review Horizon list structure")
for i in range(1,len(sections),3):
    platform, status, body = sections[i:i+3]
    for name, extra in re.findall(r'\{name:"([^"]+)"([^}]*)\}',body.split(']}',1)[0]):
        row = dict(name=name, platform=platform.title())
        if status == 'prohibited':
            row['disallowed'] = True
        if 'note:' in extra:
            if name in conditions:
                row['condition'] = conditions[name]
            else:
                row['note'] = notes[name]
        if 'link:' in extra:
            row['link'] = re.search(r'link:"(https://[^"]+)"',extra)[1]
        rows.append(row)
save("horizon",rows,489)

rows = []
for name, platform, extra in re.findall(r'\{name:"([^"]+)",program:"([^"]+)"([^}]*)\}',phoenix):
    row = dict(name=name.split(' (joke addon')[0],platform=platform)
    if 'condition:' in extra:
        row['condition'] = phoenix_rules[name]
    if name in ('Fillmode','Wireframe'):
        row['condition'] = conditions[name]
    rows.append(row)
save("phoenix",rows,469)

def table_rows(table):
    for tr in table.select('tr:has(td)'):
        yield [td.get_text(strip=True) for td in tr.select("td")], tr.find('a')

rows = []
for (name, _, version, _), link in table_rows(BeautifulSoup(unbound,'html.parser').table):
    row = dict(name=name,platform="Ashita",link=link['href'])
    if version != 'v4':
        row['note'] = "Ashita compatibility listed as "+version+"."
    rows.append(row)
save("unbound",rows,226)

rows = []
for kind, table in zip(("Addon","Plugin"),BeautifulSoup(launcher,'html.parser').select("table"),strict=True):
    for (name, _, author, _), _link in table_rows(table):
        row = dict(name=name,platform="Ashita",kind=kind,author=author)
        if name=="Chains":
            row['note']="Launcher distributes the Phoenix build."
        rows.append(row)
save("launcher",rows,56)
