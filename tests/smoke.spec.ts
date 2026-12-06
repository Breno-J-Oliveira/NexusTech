import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const publicUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
const prefix = publicUrl.pathname.replace(/\/+$/, "");
const route = (path: string) => `${prefix}${path}`;
const canonical = (path: string) => `${publicUrl.origin}${route(path)}`;
const slugs = ["nexly", "keeper", "nexusauth", "bank24horas", "arduino"];
const casePath = (slug: string) => `/projetos/${slug}/`;
const members = {
  breno: "Breno Oliveira",
  felipe: "Felipe Bertaco",
  gustavo: "Gustavo Barreto",
  jean: "Jean Ediler",
  mariana: "Mariana Felipe",
  nicolas: "Nicolas Tukaze",
  vinicius: "Vinícius Vila Nova",
};
const portraits = ["breno", "gustavo", "jean", "nicolas", "vinicius"];
const memberPath = (id: string) => `/equipe/${id}/`;
const mainRoutes = ["/", "/projetos/", "/equipe/", "/sobre/", ...slugs.map(casePath), ...Object.keys(members).map(memberPath)];
const internalPaths = (links: Element[]) => links.map((link) => link.getAttribute("href"));

test("home e arquivo compartilham a ordem canônica e abrem o código", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route("/"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("NexusTech");
  await expect(page.getByText(/equipe do SENAI/i)).toBeVisible();
  const navigation = page.getByRole("navigation", { name: "Navegação principal" });
  expect(await navigation.getByRole("link").evaluateAll(internalPaths)).toEqual(["#projetos", "#equipe", "#sobre"]);
  for (const section of ["projetos", "equipe", "sobre"]) {
    await expect(page.locator(`section#${section}`)).toBeVisible();
  }
  await page.getByRole("link", { name: "Explorar projetos", exact: true }).click();
  await page.waitForURL((url) => url.hash === "#projetos");
  await expect(navigation.getByRole("link", { name: "Projetos" })).toHaveAttribute("aria-current", "location");
  const showcase = page.locator("#projetos");
  const featured = showcase.getByRole("article");
  await expect(featured.getByRole("heading", { name: "Nexly" })).toBeVisible();
  await expect(featured.getByRole("link", { name: "Código no GitHub" })).toHaveAttribute("href", "https://github.com/Breno-J-Oliveira/Nexly");
  const paths = slugs.map((slug) => route(casePath(slug)));
  const gridLinks = showcase.getByRole("list").getByRole("link");
  expect(await gridLinks.evaluateAll(internalPaths)).toEqual(paths.slice(1));
  await featured.getByRole("link", { name: "Conhecer o Nexly" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nexly");
  await expect(page.getByRole("link", { name: "Ver código no GitHub" }).first()).toHaveAttribute("href", "https://github.com/Breno-J-Oliveira/Nexly");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nexly");
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("NexusTech");
  await page.goto(route("/projetos/"));
  await expect(page.getByRole("navigation", { name: "Navegação principal" }).getByText("Projetos")).toHaveAttribute("aria-current", "page");
  const items = page.getByRole("main").getByRole("list").getByRole("link");
  expect(await items.evaluateAll(internalPaths)).toEqual(paths);
});

test("cases, títulos, canonical, capa e links legados funcionam na exportação", async ({ page, request }) => {
  const titles = new Set<string>();
  const media = new Set<string>();
  for (const path of mainRoutes) {
    const response = await page.goto(route(path));
    expect(response?.status(), path).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical(path));
    const og = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(og).toBeTruthy();
    expect(new URL(og!).origin).toBe(publicUrl.origin);
    media.add(new URL(og!).pathname);
    titles.add(await page.title());
    for (const src of await page.locator("img").evaluateAll((images) => images.map((image) => image.getAttribute("src")))) {
      expect(src).toBeTruthy();
      media.add(src!);
    }
  }
  expect(titles.size).toBe(mainRoutes.length);
  for (const src of media) {
    const response = await request.get(src);
    expect(response.ok(), src).toBe(true);
    expect(response.headers()["content-type"], src).toContain("image/");
  }
  const legacyRoutes = slugs.map((slug) => [slug, slug]).concat([["semaforo", "arduino"]]);
  for (const [legacy, slug] of legacyRoutes) {
    const legacyPath = route(`/projetos/${legacy}.html`);
    const response = await request.get(legacyPath);
    expect(response.ok(), legacy).toBe(true);
    const html = await response.text();
    expect(html).toContain(`<link rel="canonical" href="${canonical(casePath(slug))}">`);
    expect(html).toContain(`<a href="${route(casePath(slug))}">`);
    await page.goto(legacyPath);
    await page.waitForURL((url) => url.pathname === route(casePath(slug)));
  }
  const missing = await page.goto(route("/projetos/rota-inexistente/"));
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/não encontrada/i);
  await expect(page.getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", route("/"));
});

for (const width of [1440, 768, 390]) {
  test(`rotas renderizam sem transbordamento a ${width}px`, async ({ page }) => {
    const issues: string[] = [];
    page.on("pageerror", (error) => issues.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") issues.push(message.text()); });
    await page.setViewportSize({ width, height: 900 });
    for (const path of mainRoutes) {
      await page.goto(route(path), { waitUntil: "networkidle" });
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }));
      expect(dimensions.page, path).toBeLessThanOrEqual(dimensions.viewport + 1);
    }
    expect(issues).toEqual([]);
  });
}

test("menu móvel abre as âncoras e devolve o foco ao fechar com Escape", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(route("/"));
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  const menu = page.getByText("Menu", { exact: true });
  await menu.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  const navigation = page.getByRole("navigation", { name: "Navegação principal" });
  await expect(navigation.getByRole("link", { name: "Projetos" })).toBeFocused();
  expect(await navigation.getByRole("link").evaluateAll(internalPaths)).toEqual(["#projetos", "#equipe", "#sobre"]);
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(navigation).toBeHidden();
  await page.keyboard.press("Enter");
  const teamLink = navigation.getByRole("link", { name: "Equipe" });
  await teamLink.focus();
  await page.keyboard.press("Enter");
  await page.waitForURL((url) => url.pathname === route("/") && url.hash === "#equipe");
  await expect(navigation).toBeHidden();
  await expect(page.getByRole("heading", { name: "A equipe NexusTech" })).toBeInViewport();
});

test("sete perfis exibem projetos relacionados, retratos autorizados e links documentados", async ({ page }) => {
  const profilePaths = Object.keys(members).map((id) => route(memberPath(id)));
  await page.goto(route("/"));
  const showcase = page.locator("#equipe");
  expect(await showcase.getByRole("list").getByRole("link").evaluateAll(internalPaths)).toEqual(profilePaths);
  await showcase.getByRole("link", { name: "Conhecer a equipe" }).click();
  const directory = page.getByRole("main");
  await expect(directory.getByRole("heading", { level: 1 })).toHaveText("Equipe NexusTech");
  expect(await directory.getByRole("list").getByRole("link").evaluateAll(internalPaths)).toEqual(profilePaths);
  expect(await directory.locator("img").evaluateAll((images) => images.map((image) => image.getAttribute("src"))))
    .toEqual(portraits.map((id) => route(`/media/membros/${id}.webp`)));
  const privateCredits = /Raul Lopes|Paulo Camargo|Diogo Nascimento|orientação acadêmica|contribuições/i;
  await expect(directory).not.toContainText(privateCredits);

  for (const [id, name] of Object.entries(members)) {
    const card = directory.getByRole("link", { name, exact: true });
    await card.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    const profile = page.getByRole("main");
    await expect(profile.getByRole("heading", { name: "Projetos relacionados" })).toBeVisible();
    const relatedLinks = profile.getByRole("region", { name: "Projetos relacionados" }).getByRole("link");
    const relatedPaths = await relatedLinks.evaluateAll(internalPaths);
    expect(relatedPaths.length).toBeGreaterThan(0);
    expect(slugs.map((slug) => route(casePath(slug))).filter((candidate) => relatedPaths.includes(candidate))).toEqual(relatedPaths);
    await expect(profile).not.toContainText(privateCredits);
    if (portraits.includes(id)) {
      await expect(profile.getByRole("img", { name: `Retrato de ${name}` })).toBeVisible();
    } else {
      await expect(profile.locator("img")).toHaveCount(0);
    }
    if (id === "breno") {
      await expect(profile.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", "https://github.com/Breno-J-Oliveira");
      await expect(profile.getByRole("link", { name: "LinkedIn", exact: true })).toHaveAttribute("href", "https://www.linkedin.com/in/breno-j-oliveira-672619352/");
    } else {
      await expect(profile.getByRole("list", { name: `Perfis de ${name}` })).toHaveCount(0);
    }
    await profile.getByRole("link", { name: "Equipe", exact: true }).click();
    await expect(directory.getByRole("heading", { level: 1 })).toHaveText("Equipe NexusTech");
  }
});

test("abertura termina sozinha e não repete na sessão", async ({ page }) => {
  await page.goto(route("/"), { waitUntil: "domcontentloaded" });
  const intro = page.locator(".opening");
  await expect(intro).toHaveAttribute("hidden", "");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("NexusTech");
  expect(await page.evaluate(() => sessionStorage.getItem("nexustech-intro-seen"))).toBe("1");
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(intro).toHaveAttribute("hidden", "", { timeout: 1_200 });
});

for (const key of ["Escape", "Tab"]) {
  test(`abertura respeita ${key} antes do fim da animação`, async ({ page }) => {
    await page.addInitScript(() => {
      document.addEventListener("DOMContentLoaded", () => {
        const style = document.createElement("style");
        style.textContent = ".opening { animation-delay: 30s !important; }";
        document.head.append(style);
      });
    });
    await page.goto(route("/"), { waitUntil: "networkidle" });
    const intro = page.locator(".opening");
    await expect(intro).toBeVisible();
    await page.keyboard.press(key);
    await expect(intro).toHaveAttribute("hidden", "");
    if (key === "Tab") await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  });
}

test("abertura é omitida com movimento reduzido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route("/"), { waitUntil: "domcontentloaded" });
  await expect(page.locator(".opening")).toHaveCSS("display", "none");
  await expect(page.getByRole("link", { name: "Explorar projetos" })).toBeVisible();
});

test("etapas e galeria do Nexly respeitam teclado, foco e movimento reduzido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route(casePath("nexly")));
  const chapters = page.getByRole("list", { name: "Etapas do fluxo" });
  const step = chapters.getByRole("button", { name: "Visualizar consumo" });
  await step.focus();
  await page.keyboard.press("Enter");
  await expect(step).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: "Visualizar consumo" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Visualizar consumo" }).locator("../..")).toHaveCSS("opacity", "1");
  const thumbnail = page.getByRole("link", { name: /ampliar imagem/i }).first();
  await thumbnail.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Galeria do projeto" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Fechar" })).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(dialog.getByText(/^2 de /)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(thumbnail).toBeFocused();
});

test("KEEPER oferece o caminho pedestre e Arduino informa a fase em texto", async ({ page }) => {
  await page.goto(route(casePath("keeper")));
  const pedestrian = page.getByRole("button", { name: "Pedestre" });
  const steps = page.getByRole("list", { name: "Etapas do fluxo" });
  const vehicleFirst = await steps.getByRole("button").first().textContent();
  await pedestrian.click();
  await expect(pedestrian).toHaveAttribute("aria-pressed", "true");
  await expect(steps.getByRole("button").first()).not.toHaveText(vehicleFirst!);
  await page.goto(route(casePath("arduino")));
  const phase = page.getByRole("status");
  const advance = page.getByRole("button", { name: "Avançar fase" });
  await expect(phase).toContainText("Verde");
  await advance.focus();
  await page.keyboard.press("Enter");
  await expect(phase).toContainText("Amarelo");
  await page.keyboard.press("Space");
  await expect(phase).toContainText("Vermelho");
});

test("navegação, etapas e links de imagem permanecem disponíveis sem JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto(route("/"));
    await expect(page.locator(".opening")).toBeHidden();
    await page.getByRole("link", { name: "Explorar projetos" }).click();
    await page.waitForURL((url) => url.hash === "#projetos");
    await page.getByRole("link", { name: "Conhecer o Nexly" }).click();
    await expect(page.getByRole("heading", { name: "Conferir movimentação" })).toBeVisible();
    const image = page.getByRole("link", { name: /ampliar imagem/i }).first();
    await image.click();
    expect(new URL(page.url()).pathname).toMatch(/\.webp$/);
    await page.goto(route("/equipe/"));
    await expect(page.getByRole("heading", { name: "Breno Oliveira" })).toBeVisible();
    await page.getByRole("main").getByRole("link", { name: "Breno Oliveira", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Breno Oliveira");
    await expect(page.getByRole("region", { name: "Projetos relacionados" }).getByRole("link", { name: "Nexly" })).toBeVisible();
  } finally {
    await context.close();
  }
});

test("axe verifica semântica e contraste dos modelos renderizados", async ({ page }) => {
  for (const path of mainRoutes) {
    await page.goto(route(path));
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const details = result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
    expect(details, path).toEqual([]);
  }
});
