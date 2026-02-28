import { test, expect } from '@playwright/test';
import { logger }  from '../logger/applicationLogger';

test.describe('Logger Demo Suite', () => {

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
  test('should pass - green log', async ({ page }) => {
    await page.goto('https://example.com');
    expect(await page.title()).toContain('Example');
    logger.info({ message: 'This is an info log - green', executionId: executionId });
    logger.info({message: 'This is an info log - blue',executionId: executionId});
  });

  test('should pass - Orange log', async ({ page }) => {
    await page.goto('https://example.com');
    expect(await page.title()).toContain('Example');
    logger.info({ message: 'This is an info log - orange', executionId: executionId });
    logger.info({message: 'This is an info log - saffron',executionId: executionId});
  });

  test.skip('should fail - red log', async ({ page }) => {

    logger.error('This is an error log - red');
    await page.goto('https://nonexistent-site.com');
    expect(await page.title()).toContain('Real Site'); // ❌ Will fail
    
  });

  test.skip('should be skipped - yellow log', async ({ page }) => {
    await page.goto('https://example.com');
    logger.warn('This is a warning log - yellow');
  });
});
