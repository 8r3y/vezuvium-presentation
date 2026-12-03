import { test, expect } from "@playwright/test";
import * as path from "path";

test.describe("vezuvium-presentation screenshots", () => {
  const out = path.join(process.cwd(), "tests", "screenshots");

  test("portrait 390x844", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("file:///" + process.cwd().replace(/\\/g, "/") + "/index.html");
    await page.waitForSelector("#frame");
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(out, "portrait.png"), fullPage: true });
  });

  test("landscape 844x390", async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    await page.goto("file:///" + process.cwd().replace(/\\/g, "/") + "/index.html");
    await page.waitForSelector("#frame");
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(out, "landscape.png"), fullPage: true });
  });

  test("portrait fullscreen button visible", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("file:///" + process.cwd().replace(/\\/g, "/") + "/index.html");
    await page.waitForSelector("#frame");
    await page.waitForTimeout(400);
    await page.locator("#fs").screenshot({ path: path.join(out, "portrait-fs-btn.png") });
  });

  test("chapters de-emphasized in portrait", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("file:///" + process.cwd().replace(/\\/g, "/") + "/index.html");
    await page.waitForSelector("#frame");
    await page.waitForTimeout(400);
    const opacity = await page.locator("#chapters").evaluate((el) => {
      const style = window.getComputedStyle(el);
      return parseFloat(style.opacity);
    });
    expect(opacity).toBeLessThan(1);
    await page.screenshot({ path: path.join(out, "portrait-chapters-deemph.png"), fullPage: true });
  });
});
