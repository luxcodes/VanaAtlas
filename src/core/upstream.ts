import { catalogSchema, type Catalog } from "./catalog.ts";
export type Cache = {
  catalog: Catalog;
  checked: string;
  etag?: string;
  url: string;
};
export async function request(url: string, max: number, etag?: string) {
  for (let i = 0; i < 5; i++) {
    if (new URL(url).protocol !== "https:") throw Error("HTTPS required");
    const r = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(30000),
      headers: etag ? { "If-None-Match": etag } : {},
    });
    if (r.status === 304 && etag) return;
    if (
      [301, 302, 303, 307, 308].includes(r.status) &&
      r.headers.has("location")
    ) {
      await r.body?.cancel();
      url = new URL(r.headers.get("location")!, url).href;
      continue;
    }
    if (r.status !== 200 || !r.body)
      throw Error("Download failed (" + r.status + ")");
    const chunks: Uint8Array[] = [];
    let n = 0;
    for await (const chunk of r.body as unknown as AsyncIterable<Uint8Array>) {
      if ((n += chunk.length) > max) throw Error("Download exceeds limit");
      chunks.push(chunk);
    }
    return {
      bytes: Buffer.concat(chunks),
      etag: r.headers.get("etag") ?? undefined,
    };
  }
  throw Error("Too many redirects");
}
export async function refresh(url: string, old?: Cache): Promise<Cache> {
  const result = await request(
    url,
    4 << 20,
    old?.url === url ? old.etag : undefined,
  );
  const checked = new Date().toISOString();
  if (!result && old) return { ...old, checked };
  return {
    url,
    checked,
    etag: result?.etag,
    catalog: catalogSchema.parse(JSON.parse(result!.bytes.toString())),
  };
}
