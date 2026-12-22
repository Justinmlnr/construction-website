import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { quoteUrl } from "../src/quote.ts";

test("Encodage du devis sans ouvrir de messagerie", () => {
  const data = new FormData();
  data.set("name", "Léa");
  data.set("email", "lea+test@example.org");
  data.set("project", "Maçonnerie & structure");
  data.set("message", "Lot #2 &cc=test@example.org");
  const url = new URL(quoteUrl(data));
  expect(url.pathname).toBe("bonjour@ateliermatiere.fr");
  expect([...url.searchParams.keys()]).toEqual(["subject", "body"]);
  expect(url.searchParams.get("subject")).toContain(data.get("project"));
  for (const value of data.values()) expect(url.searchParams.get("body")).toContain(value);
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
