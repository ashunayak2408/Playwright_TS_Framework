import { Locator, expect } from "@playwright/test";

export class ValidationUtils {

    private constructor() {} // Prevent instantiation

    static async shouldBeVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    static async shouldHaveText(locator: Locator, text: string) {
        await expect(locator).toHaveText(text);
    }

    static async shouldContainText(locator: Locator, text: string) {
        await expect(locator).toContainText(text);
    }

    static async shouldBeEnabled(locator: Locator) {
        await expect(locator).toBeEnabled();
    }
}

/**
const validator = new ValidationUtils();
await validator.shouldBeVisible(button);
 */