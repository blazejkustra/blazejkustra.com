import type { D1Database } from "@cloudflare/workers-types";
import slugs from "./slugs.json";
import { serveVideo } from "./video";
import { getViews, incrementViews, visitorId } from "./views";

type Env = {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  DB: D1Database;
  VIEWS_SALT: string;
};

const ALLOWED_METHODS = "GET, HEAD, OPTIONS, POST";

const knownSlugs = new Set(slugs);

function handleViews(request: Request, env: Env, slug: string) {
  switch (request.method) {
    case "GET":
    case "HEAD":
      return readCounter(env, slug);
    case "POST":
      return countVisit(request, env, slug);
    case "OPTIONS":
      return new Response(null, {
        status: 204,
        headers: { Allow: ALLOWED_METHODS },
      });
    default:
      return new Response(null, { status: 405 });
  }
}

async function readCounter(env: Env, slug: string) {
  if (!knownSlugs.has(slug)) return notFound();
  return Response.json({ views: await getViews(env.DB, slug) });
}

async function countVisit(request: Request, env: Env, slug: string) {
  if (!knownSlugs.has(slug)) return notFound();
  const address = request.headers.get("CF-Connecting-IP") ?? "unknown";
  const visitor = await visitorId(address, env.VIEWS_SALT);
  return Response.json({ views: await incrementViews(env.DB, slug, visitor) });
}

function notFound() {
  return new Response("Not found", { status: 404 });
}

const worker = {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/views/")) {
      return serveVideo(request, (video) => env.ASSETS.fetch(video));
    }
    if (url.pathname.endsWith("/")) {
      url.pathname = url.pathname.replace(/\/+$/, "");
      return Response.redirect(url.href, 308);
    }

    const slug = url.pathname.replace("/api/views/", "");
    const response = await handleViews(request, env, slug);
    response.headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    return response;
  },
};

export default worker;
