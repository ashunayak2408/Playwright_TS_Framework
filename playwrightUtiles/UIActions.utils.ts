import { Page, Locator } from "@playwright/test";
import { logger } from "../logger/applicationLogger";
import { BrowserManager } from "./BrowserManager";

export class UIActions {

    protected constructor(private readonly page: Page) {
         
        if (!page) {
            throw new Error("Valid Page instance required.");
        }
    }

    // =================================================
    // Wait Utilities
    // =================================================

    async waitVisible(locator: Locator, timeout = 5000) {
        await locator.waitFor({ state: "visible", timeout });
    }

    async waitAttached(locator: Locator, timeout = 5000) {
        await locator.waitFor({ state: "attached", timeout });
    }

    async waitHidden(locator: Locator, timeout = 5000) {
        await locator.waitFor({ state: "hidden", timeout });
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState("networkidle");
    }

    // =================================================
    // Element Utilities
    // =================================================

    find(selector: string, frame?: string): Locator {

        if (!selector) {
            logger.error("Selector missing in find()");
            throw new Error("Selector required.");
        }

        logger.debug("Finding element", { selector, frame });

        return frame
            ? this.page.frameLocator(frame).locator(selector)
            : this.page.locator(selector);
    }

    async click(locator: Locator) {

        logger.info("Click action started");

        await this.waitVisible(locator);
        await locator.click();

        logger.info("Click action completed");
    }

    async type(locator: Locator, text: string) {

        logger.info("Typing into element", {
            textLength: text.length
        });

        await this.waitVisible(locator);
        await locator.fill(text);

        logger.info("Typing completed");
    }

    async hover(locator: Locator) {

        logger.debug("Hover action");

        await this.waitVisible(locator);
        await locator.hover();
    }

    async getText(locator: Locator): Promise<string> {

        logger.debug("Getting element text");

        await this.waitVisible(locator);

        const text = (await locator.textContent()) || "";

        logger.debug("Text retrieved", { text });

        return text;
    }

    async select(locator: Locator, value: string) {

        logger.info("Selecting dropdown value", { value });

        await this.waitVisible(locator);
        await locator.selectOption(value);
    }

    async scroll(locator: Locator) {

        logger.debug("Scrolling to element");

        await locator.scrollIntoViewIfNeeded();
    }

    async screenshot(name: string) {

        const path = `screenshots/${name}.png`;

        await this.page.screenshot({ path });

        logger.info("Screenshot captured", { path });
    }

    // =================================================
    // Navigation Utilities
    // =================================================

    async open(url: string) {

        if (!url) {
            logger.error("Navigation failed - URL missing");
            throw new Error("URL required.");
        }

        logger.info("Navigating to URL", { url });

        await this.page.goto(url);

        logger.info("Navigation completed", {
            currentUrl: this.page.url()
        });
    }

    async refresh() {

        logger.debug("Refreshing page");
        await this.page.reload();
    }

    async back() {

        logger.debug("Navigating back");
        await this.page.goBack();
    }

    async forward() {

        logger.debug("Navigating forward");
        await this.page.goForward();
    }

    getPage(): Page {
        return this.page;
    }
}