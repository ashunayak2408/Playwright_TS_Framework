import { test, expect, chromium, Page } from "@playwright/test";
import { faker } from "@faker-js/faker";

test.describe("UI Actions Test", () => {
  let page: Page;
  const user = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    username: faker.internet.username(),
    password: faker.internet.password(),
    phone: faker.phone.number(),
    city: faker.location.city(),
    currentAddress: faker.location.streetAddress(),
    permanentAddress: faker.location.streetAddress(),
  };
  test.beforeAll("", async () => {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    page = await context.newPage();
  });
  test.afterAll("", async () => {
    await page.close();
  });

  test("Verify TextBoxs and Labels", async () => {
    await page.goto("https://demoqa.com/text-box");
    await page.waitForLoadState("networkidle");

    // Verify the presence of User Text boxes
    await expect(page.locator("#userName")).toBeVisible();
    let userName = `${user.firstName} ${user.lastName}`;
    // Fill the text boxes with sample data
    await page.locator("#userName").fill(userName);

    // Verify the presence of email text boxes
    await expect(page.locator("#userName")).toBeEditable();
    // Fill the text boxes with sample data
    let userEmail = user.email;
    await page.locator("#userEmail").fill(userEmail);

    // Verify the presence of current address text boxes
    await expect(page.locator("#currentAddress")).toBeVisible();
    let userCurrentAddress = user.currentAddress;
    // Fill the text boxes with sample data
    await page.locator("#currentAddress").fill(userCurrentAddress);

    // Verify the presence of permanent address text boxes
    await expect(page.locator("#permanentAddress")).toBeVisible();
    let userPermanentAddress = user.permanentAddress;
    // Fill the text boxes with sample data
    await page.locator("#permanentAddress").fill(userPermanentAddress);

    // Click the submit button
    await page.locator("#submit").click();

    // Captured Output Data Element
    const outputData = page.locator("#output");

    // Extracting Entered Data
    const nameValue = await outputData.locator("#name").textContent();
    const emailValue = await outputData.locator("#email").textContent();
    const currentAddressValue = await outputData
      .locator("#currentAddress")
      .textContent();
    const permanentAddressValue = await outputData
      .locator("#permanentAddress")
      .textContent();

    // Validating the Entered Data

    let fullNameAct = nameValue?.split(":")[1].trim();
    expect(fullNameAct).toBe(userName);
    let emailAct = emailValue?.split(":")[1].trim();
    expect(emailAct).toBe(userEmail);
    let currentAddressAct = currentAddressValue?.split(":")[1].trim();
    expect(currentAddressAct).toBe(userCurrentAddress);
    let permanentAddressAct = permanentAddressValue?.split(":")[1].trim();
    expect(permanentAddressAct).toBe(userPermanentAddress);

    // Validating the Entered Data toHaveText Assertion
    await expect(outputData.locator("#name")).toHaveText(`Name:${userName}`);
    await expect(outputData.locator("#email")).toHaveText(`Email:${userEmail}`);
    await expect(outputData.locator("#currentAddress")).toHaveText(
      `Current Address :${userCurrentAddress}`,
    );
    await expect(outputData.locator("#permanentAddress")).toHaveText(
      `Permananet Address :${userPermanentAddress}`,
    );

    // Verify the labels
    await expect(page.locator("#userName-label")).toHaveText("Full Name");
    await expect(page.locator("#userEmail-label")).toHaveText("Email");
    await expect(page.locator("#currentAddress-label")).toHaveText(
      "Current Address",
    );
    await expect(page.locator("#permanentAddress-label")).toHaveText(
      "Permanent Address",
    );
  });

  test("Verify Radio Buttons", async () => {
    await page.goto("https://demoqa.com/radio-button");
    await page.waitForLoadState("networkidle");
    // Verify the presence of radio buttons
    const radioButtons = page.locator("input[type='radio']");
    await expect(radioButtons).toHaveCount(3);
    // Click on the "Yes" radio button
    await expect(radioButtons.nth(0)).not.toBeChecked();
    await radioButtons.nth(0).check();
    await expect(radioButtons.nth(0)).toBeChecked();

    // Click on the "Impressive" radio button
    await expect(radioButtons.nth(1)).not.toBeChecked();
    await radioButtons.nth(1).check();
    await expect(radioButtons.nth(1)).toBeChecked();

    // Click on the "No" radio button
    await expect(radioButtons.nth(2)).toBeVisible();
    await expect(radioButtons.nth(2)).not.toBeEnabled();
    await expect(radioButtons.nth(2)).not.toBeChecked();

    // Using foreach loop to click on each radio button and verify

    for (let index = 0; index < (await radioButtons.count()); index++) {
      const radio = radioButtons.nth(index);
      const id = await radio.getAttribute("id");

      if (id != "noRadio") {
        await expect(radio).not.toBeChecked();
        await radio.check();
          await expect(radio).toBeChecked();
          await radio.uncheck();
      } else {
        await expect(radio).not.toBeChecked();
        await expect(radio).not.toBeEnabled();
      }
    }
  });

  test.skip("Checkbox Actions", async () => {
    await page.goto("https://demoqa.com/checkbox");
      await page.waitForLoadState("networkidle");
      
      // Verify Checkbox should be visible
  });
});
