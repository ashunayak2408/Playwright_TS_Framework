import { test } from "@playwright/test";
import { NetworkPerformanceUtils } from "../../playwrightUtiles/NetworkPerformanceUtils";
import { PerformanceReporter } from "../../reporter/PerformanceReporter";


test.describe('Perfromance Matrix', () => {
test("Performance monitoring on Playwright Script", async ({ page }) => {

  const networkMetrics: any[] = [];

  // Start tracking network
  NetworkPerformanceUtils.trackNetwork(page, networkMetrics);

  await page.goto("https://playwright.dev");

  // Browser metrics
  await PerformanceReporter.reportBrowserPerformance(page);

  // Network metrics
  PerformanceReporter.reportNetworkPerformance(networkMetrics);

});


test("Performance monitoring on Demo QA Side", async ({ page }) => {

  const networkMetrics: any[] = [];

  // Start tracking network
  NetworkPerformanceUtils.trackNetwork(page, networkMetrics);

  await page.goto("https://demoqa.com/automation-practice-form");

  // Browser metrics
  await PerformanceReporter.reportBrowserPerformance(page);

  // Network metrics
  PerformanceReporter.reportNetworkPerformance(networkMetrics);

});
    
    test.skip("Performance monitoring on BBC News Website", async ({ page }) => {

  const networkMetrics: any[] = [];

  // Start tracking network
  NetworkPerformanceUtils.trackNetwork(page, networkMetrics);

  await page.goto("https://www.bbc.com/");

  // Browser metrics
  await PerformanceReporter.reportBrowserPerformance(page);

  // Network metrics
  PerformanceReporter.reportNetworkPerformance(networkMetrics);

    });
    
     test.skip("Performance monitoring on Unsplash Website", async ({ page }) => {

  const networkMetrics: any[] = [];

  // Start tracking network
  NetworkPerformanceUtils.trackNetwork(page, networkMetrics);

  await page.goto("https://unsplash.com/");

  // Browser metrics
  await PerformanceReporter.reportBrowserPerformance(page);

  // Network metrics
  PerformanceReporter.reportNetworkPerformance(networkMetrics);

});

});