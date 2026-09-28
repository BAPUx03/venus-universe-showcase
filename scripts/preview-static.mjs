import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, relative } from "node:path";

process.env.DEPLOY_TARGET = "netlify";
await import("./prerender-static.mjs");

const root = join(process.cwd(), ".output", "public");
const port = Number(process.env.PORT || 4173);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

createServer((request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
  const requested = normalize(pathname).replace(/^([/\\])+/, "");
  let file = join(root, requested);
  const outsideRoot = relative(root, file).startsWith("..");

  if (outsideRoot) {
    response.writeHead(400).end("Invalid path");
    return;
  }
  if (pathname.endsWith("/") || (existsSync(file) && statSync(file).isDirectory())) {
    file = join(file, "index.html");
  } else if (!extname(file)) {
    file = join(file, "index.html");
  }
  if (!existsSync(file)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": contentTypes[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => {
  console.log(`[preview] Netlify-style output available at http://127.0.0.1:${port}`);
});
