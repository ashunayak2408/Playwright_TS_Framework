import { test, expect, chromium, Page } from "@playwright/test";

test.describe("Navigate Actions Test", () => {

 let page : Page;
  test.beforeAll("", async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();
    page = await context.newPage();
    await page.goto("https://playwright.dev/");
    await page.waitForTimeout(500);
  });
  test.afterAll("", async () => {
    await page.close();
  });

  test("Navigate to new page", async () => {
    await page.goto("https://www.google.com");
    await page.waitForTimeout(5000);
    await page.goto("https://www.facebook.com");
    await page.waitForTimeout(5000);
  });
  test("Navigate to previous page", async () => {
    await page.goBack();
    await page.waitForTimeout(5000);
  });

  test("Navigate to forward page", async () => {
    await page.goForward();
    await page.waitForTimeout(5000);
  });
  test("Refresh current page", async () => {
    await page.reload();
    await page.waitForTimeout(5000);
  });
});
