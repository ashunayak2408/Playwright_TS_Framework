import { Page } from "@playwright/test";
import { PerformanceUtils } from "../playwrightUtiles/PerformanceUtils";
import { NetworkMetric } from "../playwrightUtiles/NetworkPerformanceUtils";
import { logger } from "../logger/applicationLogger";

export class PerformanceReporter {

  static async reportBrowserPerformance(page: Page) {

    const metrics = await PerformanceUtils.getBrowserMetrics(page);
    const lcp = await PerformanceUtils.getLCP(page);

    const result = {
      ...metrics,
      largestContentfulPaint: lcp
    };

    console.log("\n===== Browser Performance =====");
    console.table(result);

    logger.info("Browser Performance Metrics", result);

  }

  static reportNetworkPerformance(metrics: NetworkMetric[]) {

    console.log("\n===== Network Performance =====");

    console.table(metrics);

    logger.info("Network Metrics", { metrics });

    const slowApis = metrics.filter(api => api.duration > 1000);

    if (slowApis.length) {

      console.log("\n⚠ Slow APIs Detected");
      console.table(slowApis);

      logger.warn("Slow APIs detected", { slowApis });

    }

  }

}