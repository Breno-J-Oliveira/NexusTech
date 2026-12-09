import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const publicUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
const prefix = publicUrl.pathname.replace(/\/+$/, "");
const route = (path: string) => `${prefix}${path}`;
const canonical = (path: string) => `${publicUrl.origin}${route(path)}`;
const slugs = ["nexly", "keeper", "nexusauth", "bank24horas", "arduino"];
const casePath = (slug: string) => `/projetos/${slug}/`;
const members = {
  breno: "Breno J. Oliveira",
  felipe: "Felipe Bertaco",
  gustavo: "Gustavo Barreto",
  jean: "Jean Ediler Silva",
  mariana: "Mariana Nascimento",
  nicolas: "Nicolas Tukaze",
  vinicius: "Vinícius Vila",
};
const publicProfiles: Record<keyof typeof members, { GitHub?: string; LinkedIn?: string }> = {
  breno: { GitHub: "Breno-J-Oliveira", LinkedIn: "brenojoliveira" },
  felipe: { GitHub: "Bertaaco", LinkedIn: "felipe-bertaco-a2643b352" },
  gustavo: { GitHub: "gustavohbarreto6-bit", LinkedIn: "gustavo-barreto-913b40403" },
  jean: { LinkedIn: "jean-ediler-silva-5843a1244" },
  mariana: { GitHub: "Marinsc13", LinkedIn: "mariana-nascimento-954440352" },
  nicolas: {},
  vinicius: { GitHub: "ViniVila", LinkedIn: "vinicius-vila-nova" },
};
const memberPath = (id: string) => `/equipe/${id}/`;
const mainRoutes = ["/", "/projetos/", "/equipe/", "/sobre/", ...slugs.map(casePath), ...Object.keys(members).map(memberPath)];
const internalPaths = (links: Element[]) => links.map((link) => link.getAttribute("href"));

test("home seleciona os cinco projetos na ordem canônica e abre o case", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route("/"), { waitUntil: "domcontentloaded" });
  const lockup = page.locator(".brand-lockup");
  await expect(lockup.getByRole("heading", { level: 1 })).toHaveText("NexusTech");
  await expect(lockup.locator("img")).toHaveAttribute("src", route("/media/nexus-mark.webp"));
  const hero = page.getByRole("region", { name: "NexusTech", exact: true });
  await expect(hero.getByRole("link")).toHaveCount(1);
  await expect(hero.getByRole("button")).toHaveCount(0);
  await expect(hero.locator("p")).toHaveCount(0);
  const navigation = page.getByRole("navigation", { name: "Navegação principal" });
  expect(await navigation.getByRole("link").evaluateAll(internalPaths)).toEqual(["#projetos", "#equipe", "#sobre"]);
  await hero.getByRole("link", { name: "Descer até Projetos" }).click();
  await page.waitForURL((url) => url.hash === "#projetos");
  await expect(navigation.getByRole("link", { name: "Projetos" })).toHaveAttribute("aria-current", "location");
  const showcase = page.locator("#projetos");
  const picker = showcase.getByRole("list", { name: "Selecionar projeto" });
  const choices = picker.getByRole("button");
  await expect(choices).toHaveText([/Nexly/, /KEEPER/, /NexusAuth/, /Bank 24 Horas/, /Arduino/]);
  const presentation = showcase.getByRole("article");
  await expect(presentation.getByRole("heading", { name: "Nexly" })).toBeVisible();
  const paths = slugs.map((slug) => route(casePath(slug)));
  for (const [index, path] of paths.entries()) {
    const choice = choices.nth(index);
    await choice.focus();
    await page.keyboard.press("Enter");
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await expect(picker.getByRole("button", { pressed: true })).toHaveCount(1);
    await expect(presentation.getByRole("link", { name: "Ver projeto" })).toHaveAttribute("href", path);
  }
  await choices.first().click();
  await expect(presentation.getByRole("link", { name: "Código" })).toHaveAttribute("href", "https://github.com/Breno-J-Oliveira/Nexly");
  await presentation.getByRole("link", { name: "Ver projeto" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nexly");
  await expect(page.getByRole("link", { name: "Ver código no GitHub" }).first()).toHaveAttribute("href", "https://github.com/Breno-J-Oliveira/Nexly");
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nexly");
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("NexusTech");
  await showcase.getByRole("link", { name: "Ver índice completo" }).click();
  await expect(page.getByRole("navigation", { name: "Navegação principal" }).getByText("Projetos")).toHaveAttribute("aria-current", "page");
  const items = page.getByRole("main").getByRole("list").getByRole("link");
  expect(await items.evaluateAll(internalPaths)).toEqual(paths);
});

for (const [width, height] of [[1366, 768], [1440, 900], [1920, 900]]) {
  test(`capítulos cabem sob o cabeçalho a ${width}×${height} ao seguir âncoras`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height });
    await page.goto(route("/"), { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    const navigation = page.getByRole("navigation", { name: "Navegação principal" });
    const sections = [[".hero-chapter", ""], ["#projetos", "Projetos"], ["#equipe", "Equipe"], ["#sobre", "Sobre"]];
    for (const [selector, label] of sections) {
      if (label) {
        await navigation.getByRole("link", { name: label }).click();
        await expect(navigation.getByRole("link", { name: label })).toHaveAttribute("aria-current", "location");
      }
      const geometry = await page.locator(selector).evaluate((chapter) => {
        const header = document.querySelector("body > header")!;
        const box = chapter.getBoundingClientRect();
        return { top: box.top, bottom: box.bottom, headerBottom: header.getBoundingClientRect().bottom, height: window.innerHeight };
      });
      expect(Math.abs(geometry.top - geometry.headerBottom), `topo ${selector}: ${JSON.stringify(geometry)}`).toBeLessThanOrEqual(2);
      expect(geometry.bottom, `base ${selector}: ${JSON.stringify(geometry)}`).toBeLessThanOrEqual(geometry.height + 2);
    }
  });
}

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
  await expect(page.getByRole("main").getByRole("link", { name: "Voltar ao início" })).toHaveAttribute("href", route("/"));
});

for (const width of [1440, 768, 390]) {
  test(`rotas renderizam sem transbordamento a ${width}px`, async ({ page }) => {
    const issues: string[] = [];
    page.on("pageerror", (error) => issues.push(error.message));
    page.on("console", (message) => { if (message.type() === "error") issues.push(message.text()); });
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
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
  await page.goto(route("/"), { waitUntil: "domcontentloaded" });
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
  await expect(page.getByRole("heading", { name: "Equipe NexusTech" })).toBeInViewport();
});

test("sete perfis exibem projetos relacionados, retratos e links documentados", async ({ page }) => {
  const profilePaths = Object.keys(members).map((id) => route(memberPath(id)));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route("/"), { waitUntil: "domcontentloaded" });
  await page.locator("#equipe").getByRole("link", { name: "Ver todos os perfis" }).click();
  const directory = page.getByRole("main");
  await expect(directory.getByRole("heading", { level: 1 })).toHaveText("Equipe NexusTech");
  expect(await directory.getByRole("list").getByRole("link").evaluateAll(internalPaths)).toEqual(profilePaths);
  const privateCredits = /Raul Lopes|Paulo Camargo|Diogo Nascimento|orientação acadêmica|contribuições/i;
  await expect(directory).not.toContainText(privateCredits);

  for (const id of Object.keys(members) as (keyof typeof members)[]) {
    const name = members[id];
    const card = directory.getByRole("link", { name, exact: true });
    const portraitPath = route(`/media/portraits/${id}.webp`);
    await expect(card.locator("img")).toHaveAttribute("src", portraitPath);
    await card.click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    const profile = page.getByRole("main");
    await expect(profile.getByRole("heading", { name: "Projetos relacionados" })).toBeVisible();
    const relatedLinks = profile.getByRole("region", { name: "Projetos relacionados" }).getByRole("link");
    const relatedPaths = await relatedLinks.evaluateAll(internalPaths);
    expect(relatedPaths.length).toBeGreaterThan(0);
    expect(slugs.map((slug) => route(casePath(slug))).filter((candidate) => relatedPaths.includes(candidate))).toEqual(relatedPaths);
    await expect(profile).not.toContainText(privateCredits);
    const portrait = profile.getByRole("img", { name: `Retrato de ${name}` });
    await expect(portrait).toHaveAttribute("src", portraitPath);
    const opaque = await portrait.evaluate(async (element) => {
      const image = element as HTMLImageElement;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d")!;
      context.drawImage(image, 0, 0);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      for (let alpha = 3; alpha < pixels.length; alpha += 4) {
        if (pixels[alpha] !== 255) return false;
      }
      return true;
    });
    expect(opaque, `Retrato com fundo de ${name}`).toBe(true);
    const contacts = publicProfiles[id];
    for (const network of ["GitHub", "LinkedIn"] as const) {
      const link = profile.getByRole("link", { name: network, exact: true });
      const handle = contacts[network];
      if (handle) {
        const href = network === "LinkedIn" ? `https://www.linkedin.com/in/${handle}/` : `https://github.com/${handle}`;
        await expect(link).toHaveAttribute("href", href);
      } else {
        await expect(link).toHaveCount(0);
      }
    }
    await profile.getByRole("link", { name: "Equipe", exact: true }).click();
    await expect(directory.getByRole("heading", { level: 1 })).toHaveText("Equipe NexusTech");
  }
});

test("equipe alterna manualmente e o perfil modal devolve o foco", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route("/#equipe"));
  const showcase = page.locator("#equipe");
  const list = showcase.getByRole("list", { name: "Selecionar integrante" });
  const choices = list.getByRole("button");
  await expect(choices).toHaveCount(Object.keys(members).length);
  for (const [index, name] of Object.values(members).entries()) {
    await expect(choices.nth(index)).toHaveAccessibleName(name);
  }
  await expect(choices.first()).toHaveAttribute("aria-pressed", "true");
  await showcase.getByRole("button", { name: "Pessoa anterior" }).click();
  await expect(choices.last()).toHaveAttribute("aria-pressed", "true");
  await showcase.getByRole("button", { name: "Próxima pessoa" }).click();
  await expect(choices.first()).toHaveAttribute("aria-pressed", "true");
  await list.getByRole("button", { name: "Gustavo Barreto" }).click();
  const trigger = showcase.getByRole("button", { name: "Ver perfil" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = showcase.getByRole("dialog", { name: "Gustavo Barreto" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", "https://github.com/gustavohbarreto6-bit");
  await expect(dialog.getByRole("link", { name: "LinkedIn", exact: true })).toHaveAttribute("href", "https://www.linkedin.com/in/gustavo-barreto-913b40403/");
  await expect(dialog.getByRole("link", { name: "Abrir página individual" })).toHaveAttribute("href", route(memberPath("gustavo")));
  await expect(dialog.getByRole("button", { name: "Fechar perfil" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("galeria Sobre tem uma imagem principal e três miniaturas sem JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 1440, height: 900 } });
  try {
    const page = await context.newPage();
    await page.goto(route("/#sobre"));
    const gallery = page.getByRole("group", { name: "Selecionar imagem do acervo NexusTech" });
    const choices = gallery.getByRole("radio");
    await expect(choices).toHaveCount(4);
    const photoIds = ["turma", "equipe-nexly", "senai", "capa-nexly"];
    for (const id of photoIds) {
      const figure = gallery.locator("figure").filter({ has: page.locator(`#about-gallery-${id}`) });
      const photo = figure.locator("img");
      await expect(photo).toHaveAttribute("src", route(`/media/sobre/${id}.webp`));
      await expect(photo).toHaveAttribute("alt", /\S/);
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    const layout = async () => gallery.locator("figure").evaluateAll((figures) => figures.map((figure) => {
      const box = figure.getBoundingClientRect();
      return { top: box.top, width: box.width };
    }));
    const firstLayout = await layout();
    await expect(choices.first()).toBeChecked();
    expect(firstLayout[0].width).toBeGreaterThan(firstLayout[1].width * 2);
    expect(firstLayout[1].top).toBeGreaterThan(firstLayout[0].top);
    expect(firstLayout.slice(1).every(({ top }) => Math.abs(top - firstLayout[1].top) < 2)).toBe(true);
    await choices.first().focus();
    await page.keyboard.press("ArrowRight");
    await expect(choices.nth(1)).toBeChecked();
    const nextLayout = await layout();
    expect(nextLayout[1].width).toBeGreaterThan(nextLayout[0].width * 2);
    expect(nextLayout[0].top).toBeGreaterThan(nextLayout[1].top);
    expect(nextLayout.filter((_geometry, index) => index !== 1).every(({ top }) => Math.abs(top - nextLayout[0].top) < 2)).toBe(true);
    await page.goto(route("/sobre/"));
    const archive = page.getByRole("group", { name: "Selecionar imagem do acervo NexusTech" });
    expect(await archive.locator("img").evaluateAll(images => images.map(image => image.getAttribute("src"))))
      .toEqual(photoIds.map(id => route(`/media/sobre/${id}.webp`)));
  } finally {
    await context.close();
  }
});

test("filme toca por cerca de 9,6 segundos e permite replay e pular", async ({ page }) => {
  await page.goto(route("/"), { waitUntil: "domcontentloaded" });
  const film = page.getByRole("region", { name: "Abertura da NexusTech" });
  await expect(film).toBeVisible();
  const shown = Date.now();
  await expect(film).toHaveCount(0, { timeout: 15_000 });
  expect(Date.now() - shown).toBeGreaterThan(8_000);
  await page.reload({ waitUntil: "networkidle" });
  await expect(film).toHaveCount(0);
  await page.getByRole("contentinfo").getByRole("button", { name: "Rever abertura" }).click();
  await expect(film).toBeVisible();
  await film.getByRole("button", { name: "Pular abertura" }).click();
  await expect(film).toHaveCount(0);
});

test("replay do rodapé em um case leva à abertura na Home", async ({ page }) => {
  await page.goto(route(casePath("nexly")));
  await page.getByRole("contentinfo").getByRole("link", { name: "Rever abertura" }).click();
  const film = page.getByRole("region", { name: "Abertura da NexusTech" });
  await expect(film).toBeVisible();
  await film.getByRole("button", { name: "Pular abertura" }).click();
  await expect(film).toHaveCount(0);
});
for (const key of ["Escape", "Tab"]) {
  test(`abertura respeita ${key} antes do fim do filme`, async ({ page }) => {
    await page.goto(route("/"), { waitUntil: "networkidle" });
    const film = page.getByRole("region", { name: "Abertura da NexusTech" });
    await expect(film).toBeVisible();
    await page.keyboard.press(key);
    await expect(film).toHaveCount(0);
    if (key === "Tab") await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toBeFocused();
  });
}

test("filme e replay são omitidos com movimento reduzido", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route("/"), { waitUntil: "networkidle" });
  await expect(page.locator(".brand-film")).toHaveCount(0);
  await expect(page.getByRole("contentinfo").getByRole("button", { name: "Rever abertura" })).toBeHidden();
  await expect(page.getByRole("link", { name: "Descer até Projetos" })).toBeVisible();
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
  const phase = page.getByRole("region", { name: "Quatro versões no laboratório" }).getByRole("status");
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
    await page.goto(route("/"), { waitUntil: "domcontentloaded" });
    await expect(page.locator(".brand-film")).toHaveCount(0);
    await page.getByRole("link", { name: "Descer até Projetos" }).click();
    await page.waitForURL((url) => url.hash === "#projetos");
    const showcase = page.locator("#projetos");
    await expect(showcase.getByRole("list", { name: "Selecionar projeto" })).toBeHidden();
    await showcase.getByRole("link", { name: "Nexly", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Conferir movimentação" })).toBeVisible();
    const image = page.getByRole("link", { name: /ampliar imagem/i }).first();
    await image.click();
    expect(new URL(page.url()).pathname).toMatch(/\.webp$/);
    await page.goto(route("/equipe/"));
    await expect(page.getByRole("heading", { name: members.breno })).toBeVisible();
    await page.getByRole("main").getByRole("link", { name: members.breno, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(members.breno);
    await expect(page.getByRole("region", { name: "Projetos relacionados" }).getByRole("link", { name: "Nexly" })).toBeVisible();
  } finally {
    await context.close();
  }
});

test("axe verifica semântica e contraste dos modelos renderizados", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of mainRoutes) {
    await page.goto(route(path));
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const details = result.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }));
    expect(details, path).toEqual([]);
  }
});

test("busca e tecnologia filtram o acervo e permitem voltar à lista completa", async ({ page }) => {
  await page.goto(route("/projetos/"));
  const search = page.getByRole("search", { name: "Buscar no acervo" });
  await search.getByRole("searchbox").fill("bank");
  await expect(search.getByRole("status")).toHaveText("1 projeto");
  await expect(page.getByRole("heading", { name: "Bank 24 Horas" })).toBeVisible();
  await search.getByLabel("Tecnologia", { exact: true }).selectOption("Flet");
  await expect(page.getByText("Nenhum projeto combina com esses filtros.")).toBeVisible();
  await search.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(search.getByRole("searchbox")).toBeFocused();
  await expect(search.getByRole("status")).toHaveText("5 projetos");
  await search.getByRole("searchbox").fill("semaforo inteligente");
  await expect(page.getByRole("heading", { name: /Semáforo Inteligente/ })).toBeVisible();
  const thumbnailWidth = await page.locator(".archive-image").evaluate((image) => image.getBoundingClientRect().width);
  expect(thumbnailWidth).toBeLessThan(300);
  await expect(search.getByRole("status")).toHaveText("1 projeto");
});

test("a seleção de projeto aceita setas e fica no endereço ao recarregar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(route("/?projeto=keeper#projetos"));
  const picker = page.getByRole("list", { name: "Selecionar projeto" });
  const keeper = picker.getByRole("button", { name: /KEEPER/ });
  const nexusAuth = picker.getByRole("button", { name: /NexusAuth/ });
  await expect(keeper).toHaveAttribute("aria-pressed", "true");
  await keeper.focus();
  await page.keyboard.press("ArrowDown");
  await expect(nexusAuth).toHaveAttribute("aria-pressed", "true");
  await expect(nexusAuth).toBeFocused();
  await expect(page).toHaveURL(/projeto=nexusauth#projetos$/);
  await page.reload();
  await expect(nexusAuth).toHaveAttribute("aria-pressed", "true");
});

test("o índice do estudo leva ao trecho e o botão copia o endereço", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(route(casePath("nexly")));
  await page.getByRole("navigation", { name: "Neste estudo de caso" }).getByRole("link", { name: "Tecnologia" }).click();
  await expect(page).toHaveURL(/#tecnologia$/);
  await page.getByRole("button", { name: "Copiar link" }).click();
  await expect(page.getByRole("button", { name: "Link copiado" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
});

test("filtros do acervo ficam no endereço e aceitam sinônimos", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(route("/projetos/"));
  await expect(page.locator(".archive-list > li").last()).toBeInViewport({ ratio: 1 });
  const box = page.getByRole("searchbox");
  await box.fill("hardware");
  await expect(page).toHaveURL(/busca=hardware/);
  await page.reload();
  await expect(box).toHaveValue("hardware");
  await expect(page.getByRole("heading", { name: /Semáforo Inteligente/ })).toBeVisible();
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page).not.toHaveURL(/busca=/);
});

test("case mostra as camadas e a página de bastidores passa no axe", async ({ page }) => {
  await page.goto(route("/projetos/nexly/"));
  await expect(page.getByRole("list", { name: "Camadas do Nexly" }).getByRole("listitem")).toHaveCount(4);
  await page.getByRole("link", { name: "Como foi feito" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Como este portfólio foi feito");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});
