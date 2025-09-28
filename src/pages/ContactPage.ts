import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./BasePage";

/**
 * Page Object Model for the VNExpress contact page
 * Contains all locators and methods specific to the contact form
 */
export class ContactPage extends BasePage {
  // Form field locators
  private readonly fullNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly phoneInput: Locator;
  private readonly subjectInput: Locator;
  private readonly contentTextarea: Locator;
  private readonly submitButton: Locator;
  private readonly successMessage: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page, "https://vnexpress.net");

    // Initialize locators
    this.fullNameInput = page.locator('input[name="fullname"]');
    this.emailInput = page.locator('input[name="email"]');
    this.phoneInput = page.locator('input[name="phone"]');
    this.subjectInput = page.locator('input[name="subject"]');
    this.contentTextarea = page.locator('textarea[name="content"]');
    this.submitButton = page.locator('button[type="submit"]');
    this.successMessage = page.locator(".success-message");
    this.errorMessage = page.locator(".error-message");
  }

  /**
   * Navigate to the contact page
   */
  async navigateToContactPage(): Promise<void> {
    await this.navigateTo("/lien-he-toa-soan");
    await this.waitForPageLoad();
  }

  /**
   * Fill the contact form with provided data
   * @param formData - Object containing form field values
   */
  async fillContactForm(formData: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    content: string;
  }): Promise<void> {
    await this.fillInput(this.fullNameInput, formData.fullName);
    await this.fillInput(this.emailInput, formData.email);
    await this.fillInput(this.phoneInput, formData.phone);
    await this.fillInput(this.subjectInput, formData.subject);
    await this.fillInput(this.contentTextarea, formData.content);
  }

  /**
   * Submit the contact form
   */
  async submitForm(): Promise<void> {
    await this.clickElement(this.submitButton);
  }

  /**
   * Verify form submission success
   */
  async verifyFormSubmissionSuccess(): Promise<void> {
    await this.verifyElementVisible(
      this.successMessage,
      "Expected success message to be visible after form submission"
    );
  }

  /**
   * Verify form validation error
   * @param expectedError - The expected error message
   */
  async verifyFormValidationError(expectedError: string): Promise<void> {
    await this.verifyElementText(
      this.errorMessage,
      expectedError,
      `Expected error message "${expectedError}" to be displayed`
    );
  }

  /**
   * Verify required field validation
   * @param fieldName - Name of the field to check
   */
  async verifyRequiredFieldValidation(fieldName: string): Promise<void> {
    const fieldLocator = this.getFieldLocator(fieldName);
    await expect(
      fieldLocator,
      `Expected ${fieldName} field to show validation error`
    ).toHaveAttribute("aria-invalid", "true");
  }

  /**
   * Get locator for specific form field
   * @param fieldName - Name of the field
   * @returns Locator for the field
   */
  private getFieldLocator(fieldName: string): Locator {
    switch (fieldName) {
      case "fullName":
        return this.fullNameInput;
      case "email":
        return this.emailInput;
      case "phone":
        return this.phoneInput;
      case "subject":
        return this.subjectInput;
      case "content":
        return this.contentTextarea;
      default:
        throw new Error(`Unknown field name: ${fieldName}`);
    }
  }

  /**
   * Clear all form fields
   */
  async clearForm(): Promise<void> {
    await this.fullNameInput.clear();
    await this.emailInput.clear();
    await this.phoneInput.clear();
    await this.subjectInput.clear();
    await this.contentTextarea.clear();
  }
}
