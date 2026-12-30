import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const dist = path.join(root, "dist");
const port = Number(process.env.PORT || 8080);

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
};

function notFound(response) {
  response.writeHead(404, { "content-type": "text/html; charset=utf-8" });
  response.end("<!doctype html><html><head><title>404</title></head><body><h1>404</h1><p><a href=\"/fr/index.html\">Français</a> · <a href=\"/en/index.html\">English</a></p></body></html>");
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", `http://localhost:${port}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/") pathname = "/index.html";

    let filePath = path.resolve(dist, `.${pathname}`);
    if (!filePath.startsWith(dist)) return notFound(response);

    const info = await stat(filePath).catch(() => null);
    if (info?.isDirectory()) filePath = path.join(filePath, "index.html");

    const body = await readFile(filePath);
    const extension = path.extname(filePath).toLowerCase();
    response.writeHead(200, {
      "content-type": mime[extension] || "application/octet-stream",
      "cache-control": "no-cache",
    });
    response.end(body);
  } catch {
    notFound(response);
  }
});

server.listen(port, () => {
  console.log(`Preview: http://localhost:${port}`);
});
