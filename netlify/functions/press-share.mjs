import page from "../../api/social-page.js";
import image from "../../api/social-image.js";

// Adapt the existing Vercel handlers to the Netlify Request/Response contract.
export default async function handler(request) {
  const url = new URL(request.url);
  const match = url.pathname.match(/^\/(journal|og)\/([^/]+)$/);
  const slug = match ? decodeURIComponent(match[2]) : url.searchParams.get("slug");
  const kind = match ? (match[1] === "og" ? "image" : "page") : url.searchParams.get("kind");
  if (!slug || !["image", "page"].includes(kind)) return new Response("Missing essay slug", { status: 400 });
  const headers = Object.fromEntries(request.headers);
  // Use the Netlify request origin rather than a caller-supplied forwarded host.
  headers["x-forwarded-proto"] = url.protocol.slice(0, -1);
  headers["x-forwarded-host"] = url.host;
  let status = 200;
  let body = null;
  const output = new Headers();
  const response = {
    setHeader(name, value) { output.set(name, String(value)); return this; },
    status(code) { status = code; return this; },
    send(value) { body = value; return this; },
    redirect(code, location) { status = code; output.set("Location", location); return this; },
  };
  await (kind === "image" ? image : page)({ headers, query: { slug } }, response);
  return new Response(request.method === "HEAD" ? null : body, { status, headers: output });
}
