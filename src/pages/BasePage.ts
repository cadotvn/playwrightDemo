import { Page, Locator, expect } from "@playwright/test";

/**
 * Base page class that provides common functionality for all page objects
 * Contains shared methods and properties that can be inherited by specific page classes
 */
export abstract class BasePage {
  protected readonly page: Page;
  protected readonly baseUrl: string;

  constructor(page: Page, baseUrl: string = "") {
    this.page = page;
    this.baseUrl = baseUrl;
  }

  /**
   * Navigate to a specific URL
   * @param url - The URL to navigate to
   */
  async navigateTo(url: string): Promise<void> {
    const fullUrl = url.startsWith("http") ? url : `${this.baseUrl}${url}`;
    await this.page.goto(fullUrl);
  }

  /**
   * Wait for page to be fully loaded
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Get page title
   * @returns Promise<string> - The page title
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Take a screenshot of the current page
   * @param name - Name for the screenshot file
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `reports/screenshots/${name}.png` });
  }

  /**
   * Wait for an element to be visible
   * @param locator - The locator for the element
   * @param timeout - Timeout in milliseconds
   */
  async waitForElement(
    locator: Locator,
    timeout: number = 30000
  ): Promise<void> {
    await locator.waitFor({ state: "visible", timeout });
  }

  /**
   * Click on an element and wait for it to be clickable
   * @param locator - The locator for the element to click
   */
  async clickElement(locator: Locator): Promise<void> {
    await locator.waitFor({ state: "visible" });
    await locator.click();
  }

  /**
   * Fill input field with text
   * @param locator - The locator for the input field
   * @param text - The text to fill
   */
  async fillInput(locator: Locator, text: string): Promise<void> {
    await locator.waitFor({ state: "visible" });
    await locator.clear();
    await locator.fill(text);
  }

  /**
   * Get text content from an element
   * @param locator - The locator for the element
   * @returns Promise<string> - The text content
   */
  async getElementText(locator: Locator): Promise<string> {
    await this.waitForElement(locator);
    return (await locator.textContent()) || "";
  }

  /**
   * Verify element is visible
   * @param locator - The locator for the element
   * @param errorMessage - Custom error message for assertion
   */
  async verifyElementVisible(
    locator: Locator,
    errorMessage: string
  ): Promise<void> {
    await expect(locator, errorMessage).toBeVisible();
  }

  /**
   * Verify element contains text
   * @param locator - The locator for the element
   * @param expectedText - The expected text content
   * @param errorMessage - Custom error message for assertion
   */
  async verifyElementText(
    locator: Locator,
    expectedText: string,
    errorMessage: string
  ): Promise<void> {
    await expect(locator, errorMessage).toContainText(expectedText);
  }
}
