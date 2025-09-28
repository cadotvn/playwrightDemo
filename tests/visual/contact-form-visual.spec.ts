import { test, expect } from "../../src/fixtures/ContactPageFixture";
import { TestConstants } from "../../src/constants/TestConstants";

/**
 * Visual regression tests for the contact form
 * Tests UI appearance and layout consistency across different states
 */
test.describe("Contact Form Visual Tests", () => {
  test.beforeEach(async ({ contactPage }) => {
    await contactPage.navigateToContactPage();
  });

  test("should match visual snapshot of empty contact form", async ({
    contactPage,
    page,
  }) => {
    // Wait for page to be fully loaded
    await contactPage.waitForPageLoad();

    // Take full page screenshot
    await expect(page).toHaveScreenshot("contact-form-empty.png", {
      fullPage: true,
      animations: "disabled",
    });
  });

  test("should match visual snapshot of filled contact form", async ({
    contactPage,
    testData,
    page,
  }) => {
    // Fill the form with test data
    await contactPage.fillContactForm(testData);

    // Wait for form to be fully rendered
    await contactPage.waitForPageLoad();

    // Take full page screenshot
    await expect(page).toHaveScreenshot("contact-form-filled.png", {
      fullPage: true,
      animations: "disabled",
    });
  });

  test("should match visual snapshot of form with validation errors", async ({
    contactPage,
    page,
  }) => {
    // Submit empty form to trigger validation errors
    await contactPage.submitForm();

    // Wait for validation errors to appear
    await page.waitForTimeout(1000);

    // Take full page screenshot
    await expect(page).toHaveScreenshot("contact-form-validation-errors.png", {
      fullPage: true,
      animations: "disabled",
    });
  });

  test("should match visual snapshot of form submission success state", async ({
    contactPage,
    testData,
    page,
  }) => {
    // Fill and submit form
    await contactPage.fillContactForm(testData);
    await contactPage.submitForm();

    // Wait for success message to appear
    await contactPage.verifyFormSubmissionSuccess();

    // Take full page screenshot
    await expect(page).toHaveScreenshot("contact-form-success.png", {
      fullPage: true,
      animations: "disabled",
    });
  });

  test("should match visual snapshot of form on mobile viewport", async ({
    contactPage,
    page,
  }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Wait for page to be fully loaded
    await contactPage.waitForPageLoad();

    // Take mobile screenshot
    await expect(page).toHaveScreenshot("contact-form-mobile.png", {
      fullPage: true,
      animations: "disabled",
    });
  });

  test("should match visual snapshot of form on tablet viewport", async ({
    contactPage,
    page,
  }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });

    // Wait for page to be fully loaded
    await contactPage.waitForPageLoad();

    // Take tablet screenshot
    await expect(page).toHaveScreenshot("contact-form-tablet.png", {
      fullPage: true,
      animations: "disabled",
    });
  });

  test("should match visual snapshot of form header section", async ({
    contactPage,
    page,
  }) => {
    // Wait for page to be fully loaded
    await contactPage.waitForPageLoad();

    // Take screenshot of header section only
    const headerElement = page.locator("header, .page-header, .contact-header");
    await expect(headerElement).toHaveScreenshot("contact-form-header.png");
  });

  test("should match visual snapshot of form fields section", async ({
    contactPage,
    page,
  }) => {
    // Wait for page to be fully loaded
    await contactPage.waitForPageLoad();

    // Take screenshot of form fields section only
    const formElement = page.locator(
      "form.contact-form, .contact-form-container"
    );
    await expect(formElement).toHaveScreenshot("contact-form-fields.png");
  });

  test("should match visual snapshot of form with focus states", async ({
    contactPage,
    testData,
    page,
  }) => {
    // Fill form and focus on different fields
    await contactPage.fillContactForm(testData);

    // Focus on email field
    await page.locator('input[name="email"]').focus();
    await expect(page).toHaveScreenshot("contact-form-email-focused.png", {
      fullPage: true,
      animations: "disabled",
    });

    // Focus on content field
    await page.locator('textarea[name="content"]').focus();
    await expect(page).toHaveScreenshot("contact-form-content-focused.png", {
      fullPage: true,
      animations: "disabled",
    });
  });

  test("should match visual snapshot of form loading state", async ({
    contactPage,
    testData,
    page,
  }) => {
    // Fill form with test data
    await contactPage.fillContactForm(testData);

    // Intercept form submission to simulate loading state
    await page.route("**/api/contact/submit", (route) => {
      // Delay response to capture loading state
      setTimeout(() => route.continue(), 2000);
    });

    // Submit form and capture loading state
    await contactPage.submitForm();

    // Take screenshot during loading state
    await expect(page).toHaveScreenshot("contact-form-loading.png", {
      fullPage: true,
      animations: "disabled",
    });
  });
});
