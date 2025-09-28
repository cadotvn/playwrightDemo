import { Page, expect } from "@playwright/test";

/**
 * Utility functions for test automation
 * Contains reusable helper methods for common test operations
 */
export class TestHelpers {
  /**
   * Generate a random string of specified length
   * @param length - Length of the random string
   * @returns string - Random string
   */
  static generateRandomString(length: number): string {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return result;
  }

  /**
   * Generate a random email address
   * @returns string - Random email address
   */
  static generateRandomEmail(): string {
    const randomString = this.generateRandomString(8);
    return `test${randomString}@example.com`;
  }

  /**
   * Generate a random phone number
   * @returns string - Random phone number
   */
  static generateRandomPhone(): string {
    return `0${Math.floor(Math.random() * 900000000) + 100000000}`;
  }

  /**
   * Wait for a specific amount of time
   * @param milliseconds - Time to wait in milliseconds
   */
  static async wait(milliseconds: number): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, milliseconds));
  }

  /**
   * Take a screenshot with timestamp
   * @param page - Playwright page object
   * @param name - Base name for the screenshot
   */
  static async takeTimestampedScreenshot(
    page: Page,
    name: string
  ): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    await page.screenshot({
      path: `reports/screenshots/${name}-${timestamp}.png`,
      fullPage: true,
    });
  }

  /**
   * Verify page URL contains expected text
   * @param page - Playwright page object
   * @param expectedUrl - Expected URL text
   * @param errorMessage - Custom error message
   */
  static async verifyPageUrl(
    page: Page,
    expectedUrl: string,
    errorMessage: string
  ): Promise<void> {
    await expect(page, errorMessage).toHaveURL(new RegExp(expectedUrl));
  }

  /**
   * Verify page title contains expected text
   * @param page - Playwright page object
   * @param expectedTitle - Expected title text
   * @param errorMessage - Custom error message
   */
  static async verifyPageTitle(
    page: Page,
    expectedTitle: string,
    errorMessage: string
  ): Promise<void> {
    await expect(page, errorMessage).toHaveTitle(new RegExp(expectedTitle));
  }

  /**
   * Scroll element into view
   * @param page - Playwright page object
   * @param selector - CSS selector for the element
   */
  static async scrollIntoView(page: Page, selector: string): Promise<void> {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Wait for element to be visible and enabled
   * @param page - Playwright page object
   * @param selector - CSS selector for the element
   * @param timeout - Timeout in milliseconds
   */
  static async waitForElementToBeReady(
    page: Page,
    selector: string,
    timeout: number = 30000
  ): Promise<void> {
    await page.locator(selector).waitFor({ state: "visible", timeout });
    await page.locator(selector).waitFor({ state: "attached", timeout });
  }

  /**
   * Clear all form fields on a page
   * @param page - Playwright page object
   * @param formSelector - CSS selector for the form
   */
  static async clearAllFormFields(
    page: Page,
    formSelector: string
  ): Promise<void> {
    const inputs = page.locator(
      `${formSelector} input, ${formSelector} textarea`
    );
    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      await inputs.nth(i).clear();
    }
  }

  /**
   * Verify form validation error is displayed
   * @param page - Playwright page object
   * @param fieldSelector - CSS selector for the field
   * @param errorMessage - Expected error message
   */
  static async verifyFormValidationError(
    page: Page,
    fieldSelector: string,
    errorMessage: string
  ): Promise<void> {
    const field = page.locator(fieldSelector);
    await expect(
      field,
      `Expected validation error for field ${fieldSelector}`
    ).toHaveAttribute("aria-invalid", "true");

    const errorElement = page.locator(
      `${fieldSelector} + .error-message, ${fieldSelector} ~ .error-message`
    );
    if ((await errorElement.count()) > 0) {
      await expect(
        errorElement,
        `Expected error message "${errorMessage}" to be displayed`
      ).toContainText(errorMessage);
    }
  }

  /**
   * Generate test data with randomization
   * @param baseData - Base data object
   * @returns Object with randomized values
   */
  static randomizeTestData<T extends Record<string, any>>(baseData: T): T {
    const randomized = { ...baseData };

    Object.keys(randomized).forEach((key) => {
      if (
        typeof randomized[key] === "string" &&
        randomized[key].includes("{{RANDOM}}")
      ) {
        randomized[key] = randomized[key].replace(
          "{{RANDOM}}",
          this.generateRandomString(8)
        );
      }
    });

    return randomized;
  }
}
