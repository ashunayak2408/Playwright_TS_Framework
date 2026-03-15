import { Page } from "@playwright/test";

export interface PerformanceMetrics {

  // Navigation metrics
  dnsLookup?: number;
  tcpConnection?: number;
  serverResponse?: number;
  domProcessing?: number;
  pageLoadTime?: number;

  // Core Web Vitals
  firstPaint?: number;
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;

  // Other
  domContentLoaded?: number;
}

export class PerformanceUtils {

  static async getBrowserMetrics(page: Page): Promise<PerformanceMetrics> {

    const metrics = await page.evaluate(() => {

      const result: any = {};

      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;

      if (navigation) {

        result.dnsLookup = navigation.domainLookupEnd - navigation.domainLookupStart;

        result.tcpConnection = navigation.connectEnd - navigation.connectStart;

        result.serverResponse = navigation.responseEnd - navigation.requestStart;

        result.domProcessing = navigation.domComplete - navigation.domInteractive;

        result.pageLoadTime = navigation.loadEventEnd - navigation.startTime;

        result.domContentLoaded =
          navigation.domContentLoadedEventEnd - navigation.startTime;

      }

      const paintEntries = performance.getEntriesByType("paint");

      paintEntries.forEach(entry => {

        if (entry.name === "first-paint") {
          result.firstPaint = entry.startTime;
        }

        if (entry.name === "first-contentful-paint") {
          result.firstContentfulPaint = entry.startTime;
        }

      });

      return result;

    });

    return metrics;

  }

  static async getLCP(page: Page): Promise<number | undefined> {

    return await page.evaluate(() => {

      return new Promise<number>((resolve) => {

        new PerformanceObserver((entryList) => {

          const entries = entryList.getEntries();

          const lastEntry = entries[entries.length - 1];

          resolve(lastEntry.startTime);

        }).observe({
          type: "largest-contentful-paint",
          buffered: true
        });

      });

    });

  }

}