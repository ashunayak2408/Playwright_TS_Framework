import { test, expect, firefox } from '@playwright/test';

test.describe('Browser Launching Actions', () => {

test('Launching Browser in Chromium', async () => {

// Launching the browser without using the "page" fixture
  const { chromium } = require('playwright');
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://playwright.dev/');
    await page.waitForTimeout(5000); // Wait for 5 seconds to see the browser
    await page.close();
    await context.close();
    await browser.close();
});
  
  test('Launching Browser in Chrome', async () => {

// Launching the browser without using the "page" fixture
  const { chromium } = require('playwright');
    const browser = await chromium.launch({channel: 'chrome'});
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://playwright.dev/');
    await page.waitForTimeout(5000); // Wait for 5 seconds to see the browser
    await page.close();
    await context.close();
    await browser.close();
  });
  
    test('Launching Browser in Edge', async () => {

// Launching the browser without using the "page" fixture
  const { chromium } = require('playwright');
    const browser = await chromium.launch({channel: 'msedge'});
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://playwright.dev/');
    await page.waitForTimeout(5000); // Wait for 5 seconds to see the browser
    await page.close();
    await context.close();
    await browser.close();
 });

 });

