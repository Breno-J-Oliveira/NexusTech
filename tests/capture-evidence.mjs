import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

const publicUrl = process.env.NEXT_PUBLIC_SITE_URL;
const prefix = publicUrl ? new URL(publicUrl).pathname.replace(/\/+$/, "") : "";
const port = process.env.NEXUS_EVIDENCE_PORT || "4174";
const origin = `http://127.0.0.1:${port}`;
const directory = "tests/evidence";
const featured = [
  ["home", "/"],
  ["nexly", "/projetos/nexly/"],
  ["equipe", "/equipe/"],
];
const cases = ["keeper", "nexusauth", "bank24horas", "arduino"]
  .map((slug) => [slug, `/projetos/${slug}/`]);
const viewports = [
  { width: 1440, height: 900, routes: [...featured, ...cases] },
  { width: 768, height: 900, routes: featured },
  { width: 390, height: 844, routes: featured },
];

const server = spawn(process.execPath, ["scripts/serve-static.mjs"], {
  env: { ...process.env, PORT: port },
  stdio: ["ignore", "inherit", "inherit"],
});

async function waitForServer() {
  for (let attempt = 0; attempt < 60 && server.exitCode === null; attempt++) {
    const available = await fetch(origin + prefix + "/")
      .then((response) => response.ok)
      .catch(() => false);
    if (available && server.exitCode === null) return;
    await delay(250);
  }
  throw new Error("Servidor estático fora do ar. Compile o site e confira a porta escolhida.");
}

let browser;
try {
  await waitForServer();
  await mkdir(directory, { recursive: true });
  browser = await chromium.launch();
  for (const { width, height, routes } of viewports) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
    for (const [name, route] of routes) {
      const response = await page.goto(origin + prefix + route, { waitUntil: "networkidle" });
      if (!response?.ok()) throw new Error(`${route} HTTP ${response?.status()}`);
      await page.evaluate(async () => {
        await document.fonts.ready;
        const inFrame = [...document.images].filter((image) => {
          const bounds = image.getBoundingClientRect();
          return bounds.width > 0 && bounds.height > 0 && bounds.top < window.innerHeight && bounds.bottom > 0;
        });
        await Promise.all(inFrame.map((image) => image.decode()));
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      const path = `${directory}/${name}-${width}.jpg`;
      await page.screenshot({ path, type: "jpeg", quality: 88, animations: "disabled" });
      console.log(path);
    }
    await page.close();
  }
} finally {
  try {
    await browser?.close();
  } finally {
    server.kill();
  }
}
