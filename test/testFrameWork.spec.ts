import { test, expect } from '@playwright/test';
import { BrowserActions } from "../playwrightUtilesTest/BrowserActionsTest";
import { NavigationUtils } from '../playwrightUtilesTest/NavigationUtilsTest';
import { logger }  from '../logger/applicationLogger';

test.describe('Testing Framework Suite', () => {

let executionId: string;

  test.beforeAll(async ({ }, testInfo) => {


    const suiteNames = testInfo.titlePath.slice(1, -1);
    const suiteName = suiteNames.join(' > ')
    logger.info({
      message: `Starting execution Test Suite : ${suiteName}`,
    });
  })

  test.beforeEach(async ({ }, testInfo) => {

    executionId = crypto.randomUUID();
    logger.info({
      message: `Starting execution Test Case : ${testInfo.titlePath.join(" › ")}`,
    });

  });

  async function executeSearch(page:any) {

    const navigationUtils = new NavigationUtils(page);
    const actions = new BrowserActions(page);

    await navigationUtils.open('https://www.google.com');

    const searchBox = actions.find('textarea[name="q"]');

    await actions.type(searchBox, 'Playwright Framework');
  }

  test('Browser Actions Testing', async ({ page }, testInfo) => {

    const logger = (testInfo as any).logger;

    await executeSearch(page);

    expect(page).toBeDefined();
  });

  test('Browser Actions Testing Hello', async ({ page }, testInfo) => {

    const logger = (testInfo as any).logger;

    await executeSearch(page);

    expect(page).toBeDefined();
  });

});