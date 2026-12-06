import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const publicUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
const prefix = publicUrl.pathname.replace(/\/+$/, "");
const route = (path: string) => `${prefix}${path}`;
const canonical = (path: string) => `${publicUrl.origin}${route(path)}`;
const slugs = ["nexly", "keeper", "nexusauth", "bank24horas", "arduino"];
const casePath = (slug: string) => `/projetos/${slug}/`;
const mainRoutes = ["/", "/projetos/", "/equipe/", "/sobre/", ...slugs.map(casePath)];

test("home e arquivo compartilham a ordem canônica e abrem o código", async ({ page }) => {
  await page.goto(route("/"));
  await expect(page.getByRole("heading", { level: 1 })).toContainText("SENAI");
  const paths = slugs.map((slug) => route(casePath(slug)));
  const rail = page.getByRole("list", { name: "Cronologia dos projetos" });
  expect(await rail.getByRole("link").evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual(paths);
  await rail.getByRole("link", { name: /keeper/i }).focus();
  await expect(page.locator(".hero-rail")).toHaveAttribute("data-theme", "keeper");
  await page.getByRole("link", { name: "Explorar os projetos" }).click();
  await expect(page.getByRole("navigation", { name: "Navegação principal" }).getByText("Projetos")).toHaveAttribute("aria-current", "page");
  const items = page.getByRole("main").getByRole("list").getByRole("link");
  expect(await items.evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual(paths);
  await items.first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nexly");
  await expect(page.getByRole("link", { name: "Ver código no GitHub" }).first()).toHaveAttribute("href", "https://github.com/Breno-J-Oliveira/Nexly");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nexly");
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projetos");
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

test("menu móvel funciona por teclado, devolve o foco e abre o filtro de equipe", async ({ page }) => {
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
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(navigation).toBeHidden();
  await page.keyboard.press("Enter");
  const teamLink = navigation.getByRole("link", { name: "Equipe" });
  await teamLink.focus();
  await page.keyboard.press("Enter");
  const filter = page.getByLabel("Filtrar por projeto");
  await expect(filter).toBeVisible();
  await expect(page.getByRole("heading", { name: "Jean Ediler" })).toBeVisible();
  await filter.selectOption("keeper");
  await expect(page.getByRole("heading", { name: "Jean Ediler" })).toBeHidden();
  await expect(page.getByRole("heading", { name: "Mariana Felipe" })).toBeVisible();
  await filter.selectOption("arduino");
  await expect(page.getByRole("heading", { name: "Jean Ediler" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mariana Felipe" })).toBeHidden();
  await page.getByRole("button", { name: "Limpar filtro" }).click();
  await expect(filter).toHaveValue("");
  await expect(page.getByRole("heading", { name: "Orientação acadêmica" })).toBeVisible();
  const breno = page.locator("#breno");
  await breno.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(breno.getByRole("link", { name: "Nexly", exact: true })).toBeVisible();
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
    await page.getByRole("link", { name: "Ver o Nexly" }).click();
    await expect(page.getByRole("heading", { name: "Conferir movimentação" })).toBeVisible();
    const image = page.getByRole("link", { name: /ampliar imagem/i }).first();
    await image.click();
    expect(new URL(page.url()).pathname).toMatch(/\.webp$/);
    await page.goto(route("/equipe/"));
    await expect(page.getByRole("heading", { name: "Breno Oliveira" })).toBeVisible();
    await expect(page.getByLabel("Filtrar por projeto")).toBeHidden();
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
