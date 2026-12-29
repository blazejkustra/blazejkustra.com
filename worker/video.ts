import videoSizes from "./video-sizes.json";

declare const caches: { default: Cache };
declare const FixedLengthStream: new (length: number) => TransformStream;

type FetchAsset = (request: Request) => Promise<Response>;

const sizes: Record<string, number> = videoSizes;

function cacheableCopy(asset: Response, size: number) {
  const headers = new Headers(asset.headers);
  headers.set("Cache-Control", "public, max-age=31536000");
  return new Response(asset.body?.pipeThrough(new FixedLengthStream(size)), {
    headers,
  });
}

async function matchRange(request: Request, asset: Response, size: number) {
  const url = `${request.url}?etag=${asset.headers.get("ETag")}`;
  const key = new Request(url, {
    headers: { Range: request.headers.get("Range") ?? "" },
  });
  const cached = await caches.default.match(key);
  if (cached) return cached;

  await caches.default.put(url, cacheableCopy(asset, size));
  return caches.default.match(key);
}

/**
 * Workers static assets ignore Range headers, and Safari refuses to play a
 * video from a server that does. The Cache API answers ranges natively, which
 * keeps the CPU time far below what slicing the file here would cost.
 */
export async function serveVideo(request: Request, fetchAsset: FetchAsset) {
  const asset = await fetchAsset(request);
  const size = sizes[new URL(request.url).pathname];
  const wantsRange = request.method === "GET" && request.headers.has("Range");
  if (!wantsRange || !size || asset.status !== 200) return asset;

  const partial = await matchRange(request, asset, size);
  if (!partial) return fetchAsset(request);

  const response = new Response(partial.body, partial);
  response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return response;
}
