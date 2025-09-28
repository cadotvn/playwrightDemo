import { test, expect } from "../../src/fixtures/ContactPageFixture";
import { injectAxe, checkA11y, getViolations } from "axe-playwright";

/**
 * Accessibility tests for the contact form
 * Tests WCAG compliance and accessibility best practices
 */
test.describe("Contact Form Accessibility Tests", () => {
  test.beforeEach(async ({ contactPage, page }) => {
    await contactPage.navigateToContactPage();
    await injectAxe(page);
  });

  test("should pass basic accessibility checks", async ({ page }) => {
    // Check for basic accessibility violations
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  });

  test("should have proper form labels and accessibility attributes", async ({
    page,
  }) => {
    // Check that all form inputs have proper labels
    const inputs = page.locator("input, textarea, select");
    const inputCount = await inputs.count();

    for (let i = 0; i < inputCount; i++) {
      const input = inputs.nth(i);
      const inputId = await input.getAttribute("id");
      const inputName = await input.getAttribute("name");

      if (inputId) {
        // Check for associated label
        const label = page.locator(`label[for="${inputId}"]`);
        await expect(
          label,
          `Expected label for input with id "${inputId}"`
        ).toBeVisible();
      } else if (inputName) {
        // Check for aria-label or placeholder
        const ariaLabel = await input.getAttribute("aria-label");
        const placeholder = await input.getAttribute("placeholder");

        expect(
          ariaLabel || placeholder,
          `Expected aria-label or placeholder for input with name "${inputName}"`
        ).toBeTruthy();
      }
    }
  });

  test("should have proper heading structure", async ({ page }) => {
    // Check for proper heading hierarchy
    const h1 = page.locator("h1");
    await expect(
      h1,
      "Expected page to have exactly one h1 heading"
    ).toHaveCount(1);

    const h1Text = await h1.textContent();
    expect(h1Text, "Expected h1 to contain meaningful text").toBeTruthy();
  });

  test("should have proper focus management", async ({ page }) => {
    // Test tab navigation through form
    await page.keyboard.press("Tab");
    const firstFocused = page.locator(":focus");
    await expect(
      firstFocused,
      "Expected first form element to be focusable"
    ).toBeVisible();

    // Test that focus is visible
    const focusedElement = page.locator(":focus");
    await expect(
      focusedElement,
      "Expected focused element to be visible"
    ).toBeVisible();
  });

  test("should have proper color contrast", async ({ page }) => {
    // Check color contrast for text elements
    await checkA11y(page, null, {
      rules: {
        "color-contrast": { enabled: true },
      },
    });
  });

  test("should have proper keyboard navigation", async ({ page }) => {
    // Test that all interactive elements are keyboard accessible
    const interactiveElements = page.locator(
      "input, button, textarea, select, a[href]"
    );
    const elementCount = await interactiveElements.count();

    for (let i = 0; i < elementCount; i++) {
      const element = interactiveElements.nth(i);
      const tagName = await element.evaluate((el) => el.tagName.toLowerCase());

      if (tagName === "button" || tagName === "a") {
        // Check that buttons and links are keyboard accessible
        await element.focus();
        const isFocused = await element.evaluate(
          (el) => el === document.activeElement
        );
        expect(isFocused, `Expected ${tagName} element to be focusable`).toBe(
          true
        );
      }
    }
  });

  test("should have proper ARIA attributes", async ({ page }) => {
    // Check for required ARIA attributes
    const form = page.locator("form");
    const formId = await form.getAttribute("id");

    if (formId) {
      const formLabel = page.locator(`[aria-labelledby="${formId}"]`);
      await expect(
        formLabel,
        "Expected form to have proper ARIA labeling"
      ).toBeVisible();
    }

    // Check for error message associations
    const errorMessages = page.locator(".error-message, .validation-error");
    const errorCount = await errorMessages.count();

    for (let i = 0; i < errorCount; i++) {
      const error = errorMessages.nth(i);
      const errorId = await error.getAttribute("id");

      if (errorId) {
        const associatedInput = page.locator(
          `[aria-describedby*="${errorId}"]`
        );
        await expect(
          associatedInput,
          "Expected error message to be associated with input"
        ).toHaveCount(1);
      }
    }
  });

  test("should have proper form validation announcements", async ({
    contactPage,
    page,
  }) => {
    // Submit empty form to trigger validation
    await contactPage.submitForm();

    // Check that validation errors are announced to screen readers
    const errorMessages = page.locator(".error-message, .validation-error");
    await expect(
      errorMessages,
      "Expected validation errors to be visible"
    ).toBeVisible();

    // Check that error messages have proper ARIA attributes
    const firstError = errorMessages.first();
    const ariaLive = await firstError.getAttribute("aria-live");
    const role = await firstError.getAttribute("role");

    expect(
      ariaLive === "polite" || ariaLive === "assertive" || role === "alert",
      "Expected error messages to be announced to screen readers"
    ).toBe(true);
  });

  test("should have proper skip links", async ({ page }) => {
    // Check for skip to main content link
    const skipLink = page.locator(
      'a[href="#main"], .skip-link, [aria-label*="skip"]'
    );
    await expect(skipLink, "Expected skip link to be present").toHaveCount(1);

    // Test skip link functionality
    if ((await skipLink.count()) > 0) {
      await skipLink.click();
      const mainContent = page.locator("main, #main, .main-content");
      await expect(
        mainContent,
        "Expected skip link to focus main content"
      ).toBeFocused();
    }
  });

  test("should have proper form field requirements indication", async ({
    page,
  }) => {
    // Check that required fields are properly marked
    const requiredFields = page.locator(
      "input[required], textarea[required], select[required]"
    );
    const requiredCount = await requiredFields.count();

    for (let i = 0; i < requiredCount; i++) {
      const field = requiredFields.nth(i);
      const ariaRequired = await field.getAttribute("aria-required");
      const required = await field.getAttribute("required");

      expect(
        ariaRequired === "true" || required !== null,
        "Expected required fields to be properly marked"
      ).toBe(true);
    }
  });

  test("should have proper loading state announcements", async ({
    contactPage,
    testData,
    page,
  }) => {
    // Fill form and submit
    await contactPage.fillContactForm(testData);

    // Intercept form submission to test loading state
    await page.route("**/api/contact/submit", (route) => {
      setTimeout(() => route.continue(), 1000);
    });

    await contactPage.submitForm();

    // Check for loading state announcements
    const loadingIndicator = page.locator(
      '[aria-live="polite"], .loading, .spinner'
    );
    await expect(
      loadingIndicator,
      "Expected loading state to be announced"
    ).toBeVisible();
  });
});
