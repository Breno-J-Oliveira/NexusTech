import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";

const port = Number(process.env.PORT || 4173);
const prefix = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).pathname.replace(/\/+$/, "") : "";
const root = resolve("out");
const mime = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json",
  ".xml": "application/xml; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2", ".woff": "font/woff", ".webp": "image/webp",
  ".png": "image/png", ".jpg": "image/jpeg", ".ico": "image/x-icon",
};

await stat(join(root, "index.html"));

async function findFile(path) {
  if (prefix && path !== prefix && !path.startsWith(prefix + "/")) return null;
  const relative = path.slice(prefix.length);
  const candidate = resolve(root, "." + relative);
  if (candidate !== root && !candidate.startsWith(root + sep)) return null;
  const info = await stat(candidate).catch(() => null);
  if (info?.isFile()) return { path: candidate };
  if (!info?.isDirectory()) return null;
  const index = join(candidate, "index.html");
  if (!(await stat(index).catch(() => null))?.isFile()) return null;
  return path.endsWith("/") ? { path: index } : { redirect: path + "/" };
}

createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url ?? "/", "http://localhost");
    const found = await findFile(decodeURIComponent(requestUrl.pathname));
    if (found?.redirect) {
      res.writeHead(308, { Location: found.redirect + requestUrl.search }).end();
      return;
    }
    const path = found?.path ?? join(root, "404.html");
    res.writeHead(found ? 200 : 404, { "Content-Type": mime[extname(path)] ?? "application/octet-stream", "X-Content-Type-Options": "nosniff" });
    if (req.method === "HEAD") { res.end(); return; }
    createReadStream(path).on("error", () => res.end()).pipe(res);
  } catch {
    res.writeHead(400).end("Endereço inválido");
  }
}).listen(port, "127.0.0.1", () => console.log(`NexusTech · http://127.0.0.1:${port}${prefix}/`));
