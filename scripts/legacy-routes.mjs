import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
const prefix = url.pathname.replace(/\/+$/, "");
const routes = {
  "nexly": ["nexly", "Nexly"],
  "keeper": ["keeper", "KEEPER"],
  "nexusauth": ["nexusauth", "NexusAuth"],
  "bank24horas": ["bank24horas", "Bank 24 Horas"],
  "semaforo": ["arduino", "Arduino · Semáforo Inteligente"],
  "arduino": ["arduino", "Arduino · Semáforo Inteligente"],
};
const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]);

for (const [oldSlug, [slug, title]] of Object.entries(routes)) {
  const target = escape(`${prefix}/projetos/${slug}/`);
  const canonical = escape(url.origin + target);
  await writeFile(join("out", "projetos", `${oldSlug}.html`), `<!doctype html>
<html lang="pt-BR">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>${title} | NexusTech</title>
<link rel="canonical" href="${canonical}">
<meta http-equiv="refresh" content="0;url=${target}">
<main><h1>${title}</h1><p><a href="${target}">Abrir o estudo de caso</a></p></main>
</html>`);
}
await writeFile(join("out", ".nojekyll"), "");
