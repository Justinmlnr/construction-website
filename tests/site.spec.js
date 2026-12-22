import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Démonstration locale sans envoi ni conservation des saisies", async ({ page }) => {
  const form = page.locator("form");
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
  await expect(form.locator("[name]")).toHaveCount(0);
  await form.scrollIntoViewIfNeeded();
  const url = page.url();
  const requests = [];
  page.on("request", request => {
    if (request.resourceType() !== "image") requests.push(request.url());
  });
  await page.getByLabel("Votre nom").fill("Exemple");
  await page.getByLabel("Votre e-mail").fill("demo@example.org");
  await page.getByLabel("Téléphone").fill("06 XX XX XX XX");
  await form.locator("select").selectOption({ index: 1 });
  await page.getByLabel("Quelques détails").fill("Projet fictif");
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toHaveText(
    "Formulaire de démonstration validé. Aucun message n'a été envoyé."
  );
  for (const field of await form.locator("input, select, textarea").all()) {
    await expect(field).toHaveValue("");
  }
  expect(page.url()).toBe(url);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(await page.context().cookies()).toEqual([]);
  expect(requests).toEqual([]);
  await page.getByLabel("Votre nom").fill("Autre exemple");
  await expect(form.getByRole("status")).toHaveCount(0);
});

test("Validation du formulaire et lien d’évitement", async ({ page }) => {
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const form = page.locator("form");
  const valid = () => form.evaluate(el => el.checkValidity());
  expect(await valid()).toBe(false);
  await page.getByLabel("Votre nom").fill("Léa");
  await page.getByLabel("Votre e-mail").fill("invalide");
  await page.getByLabel("Votre projet", { exact: false }).and(page.locator("select")).selectOption({index: 1});
  await page.getByLabel("Quelques détails").fill("Projet de rénovation");
  expect(await valid()).toBe(false);
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toHaveCount(0);
  await page.getByLabel("Votre e-mail").fill("lea@example.org");
  expect(await valid()).toBe(true);
});

test.beforeEach(async ({ page }) => {
  // Keep the suite independent of the external photo service.
  await page.route("https://images.unsplash.com/**", route => route.fulfill({
    contentType: "image/svg+xml",
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"/>',
  }));
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
});

test("Mise en page et ancres", async ({ page }) => {
  for (const width of [320, 375, 381, 390, 680, 681, 768, 900, 901, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    const errors = await page.evaluate(() => {
      const failures = [];
      for (const el of document.querySelectorAll("a, button, input, select, textarea, h1, h2, h3, p, form, .form-row, .primary-nav")) {
        const rect = el.getBoundingClientRect();
        if (rect.left < -1 || rect.right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1)
          failures.push(el.className || el.tagName);
        if (el.hash && !document.getElementById(el.hash.slice(1))) failures.push(el.hash);
      }
      return failures;
    });
    expect.soft(errors, String(width)).toEqual([]);
  }
});

for (const width of [375, 1440]) {
  test(`Accessibilité à ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    if (width === 375) await page.locator(".menu-toggle").click();
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(violations.map(v => [v.id, v.nodes.map(n => n.target.join())])).toEqual([]);
  });
}

test("Menu au clavier et retour en haut", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  const toggle = page.locator(".menu-toggle");
  await toggle.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.locator("nav a").last().click();
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator("#devis")).toBeInViewport();
  await page.locator(".footer-bottom a").click();
  await expect(page.locator("header")).toBeInViewport();
});
