import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { repositoryRoot } from "../../src/root.js";

const root = repositoryRoot();
const artifactUrl = pathToFileURL(
  resolve(root, "artifacts/acceptance/kicksaw-composer-acceptance.html")
).href;
const adrUrl = artifactUrl;
const screenshotDirectory = resolve(root, "artifacts/acceptance/screenshots");

test.beforeAll(async () => {
  await mkdir(screenshotDirectory, { recursive: true });
});

test("generated document is responsive and accessible", async ({ page }, testInfo) => {
  await page.goto(artifactUrl);
  await expect(page.locator("h1")).toContainText("A governed documentation system");

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);

  if (testInfo.project.name === "mobile") {
    await expect(page.locator(".ks-diagram-mobile").first()).toBeVisible();
    await expect(page.locator(".ks-diagram-wide").first()).toBeHidden();
    await expect(page.locator(".ks-mobile-edges").first()).toBeVisible();
    await expect(page.getByText(/Returns to Compose/)).toBeVisible();
  } else {
    await expect(page.locator(".ks-diagram-wide").first()).toBeVisible();
    await expect(page.locator("svg[data-diagram-family]")).toHaveCount(2);
  }

  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(
    accessibility.violations.filter((violation) =>
      violation.tags.some((tag) => tag === "cat.aria" || tag === "cat.keyboard")
    )
  ).toEqual([]);

  await page.screenshot({
    path: resolve(screenshotDirectory, `document-${testInfo.project.name}.png`),
    fullPage: true
  });
});

test("ADR drawer opens, closes, and returns focus", async ({ page }, testInfo) => {
  await page.goto(adrUrl);
  const firstCard = page.locator(".ks-adr-card").first();
  await firstCard.focus();
  await firstCard.press("Enter");

  const drawer = page.locator(".ks-adr-drawer");
  await expect(drawer).toHaveAttribute("open", "");
  await expect(drawer.locator("h3")).toContainText("ADR-001");
  await expect(drawer.locator("button")).toBeFocused();
  await page.screenshot({
    path: resolve(screenshotDirectory, `adr-drawer-open-${testInfo.project.name}.png`)
  });

  await page.keyboard.press("Escape");
  await expect(drawer).not.toHaveAttribute("open", "");
  await expect(firstCard).toBeFocused();

  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".ks-adr-sources")).toHaveCSS("position", "static");

  await page.emulateMedia({ media: "screen" });
  await page.screenshot({
    path: resolve(screenshotDirectory, `adr-explorer-${testInfo.project.name}.png`),
    fullPage: true
  });
});
