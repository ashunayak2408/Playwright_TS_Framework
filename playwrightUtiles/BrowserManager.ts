import {
  chromium,
  firefox,
  webkit,
  Browser,
  BrowserContext,
  Page,
  LaunchOptions,
  BrowserContextOptions
} from '@playwright/test';

import { logger } from "../logger/applicationLogger";

export type SupportedBrowser =
  | 'chromium'
  | 'firefox'
  | 'webkit'
  | 'chrome'
  | 'edge'
  | 'msedge';

export class BrowserManager {

  private static browser?: Browser;
  private static context?: BrowserContext;

  // Prevent instantiation
  private constructor() {}

  static async launchBrowser(
    browserName: SupportedBrowser = 'chromium',
    options: LaunchOptions = { headless: true }
  ): Promise<Browser> {

    if (this.browser) {
      logger.debug('Browser already initialized', { browserName });
      return this.browser;
    }

    logger.info('Launching browser', {
      browserName,
      headless: options.headless
    });

    switch (browserName) {

      case 'firefox':
        this.browser = await firefox.launch(options);
        break;

      case 'webkit':
        this.browser = await webkit.launch(options);
        break;

      case 'chrome':
        this.browser = await chromium.launch({
          ...options,
          channel: 'chrome'
        });
        break;

      case 'edge':
      case 'msedge':
        this.browser = await chromium.launch({
          ...options,
          channel: 'msedge'
        });
        break;

      case 'chromium':
      default:
        this.browser = await chromium.launch(options);
    }

    logger.info('Browser launched successfully', { browserName });

    return this.browser;
  }

  static async createContext(
    contextOptions?: BrowserContextOptions
  ): Promise<BrowserContext> {

    if (!this.browser) {
      throw new Error('Browser not launched. Call launchBrowser() first.');
    }

    this.context = await this.browser.newContext(contextOptions);

    logger.info('Context created');

    return this.context;
  }

  static async createPage(): Promise<Page> {

    if (!this.context) {
      throw new Error('Context not created. Call createContext() first.');
    }

    const page = await this.context.newPage();

    logger.debug('New page created');

    return page;
  }

  static async init(
    browserName: SupportedBrowser = 'chromium',
    launchOptions: LaunchOptions = { headless: true },
    contextOptions?: BrowserContextOptions
  ): Promise<Page> {

    await this.launchBrowser(browserName, launchOptions);
    await this.createContext(contextOptions);
    return await this.createPage();
  }

  static async closeBrowser(): Promise<void> {

    await this.context?.close();
    await this.browser?.close();

    logger.info('Browser closed successfully');

    this.context = undefined;
    this.browser = undefined;
  }
}


/**
const page = await BrowserManager.init(
  'chrome',
  { headless: false }
);
 */
