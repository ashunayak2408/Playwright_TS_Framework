import { Page, Request } from "@playwright/test";

export interface NetworkMetric {
  url: string;
  method: string;
  status: number;
  duration: number;
}

export class NetworkPerformanceUtils {

  static trackNetwork(page: Page, metrics: NetworkMetric[]) {

    page.on("request", (request: Request) => {

      (request as any)._startTime = Date.now();

    });

    page.on("response", async (response) => {

      const request = response.request();
      const startTime = (request as any)._startTime;

      if (!startTime) return;

      const duration = Date.now() - startTime;

      metrics.push({
        url: request.url(),
        method: request.method(),
        status: response.status(),
        duration: duration
      });

    });

  }

}