import { test, expect } from "../../src/fixtures/ContactPageFixture";
import {
  ContactFormDataGenerator,
  invalidEmailData,
  invalidPhoneData,
} from "../../src/test-data/ContactFormData";
import {
  TestConstants,
  ErrorMessages,
} from "../../src/constants/TestConstants";

/**
 * End-to-end tests for the VNExpress contact form
 * Tests various scenarios including valid submission, validation errors, and edge cases
 */
test.describe("Contact Form E2E Tests", () => {
  test.beforeEach(async ({ contactPage }) => {
    await contactPage.navigateToContactPage();
  });

  test("should successfully submit contact form with valid data", async ({
    contactPage,
    testData,
  }) => {
    // Fill the form with valid test data
    await contactPage.fillContactForm(testData);

    // Submit the form
    await contactPage.submitForm();

    // Verify successful submission
    await contactPage.verifyFormSubmissionSuccess();
  });

  test("should display validation error for empty required fields", async ({
    contactPage,
  }) => {
    // Submit form without filling any fields
    await contactPage.submitForm();

    // Verify validation errors for required fields
    await contactPage.verifyRequiredFieldValidation("fullName");
    await contactPage.verifyRequiredFieldValidation("email");
    await contactPage.verifyRequiredFieldValidation("subject");
    await contactPage.verifyRequiredFieldValidation("content");
  });

  test("should display validation error for invalid email format", async ({
    contactPage,
    testData,
  }) => {
    const invalidEmailData =
      ContactFormDataGenerator.generateRandomInvalidEmail();

    // Fill form with invalid email
    await contactPage.fillContactForm({
      ...testData,
      email: invalidEmailData,
    });

    // Submit the form
    await contactPage.submitForm();

    // Verify email validation error
    await contactPage.verifyFormValidationError("Invalid email format");
  });

  test("should display validation error for invalid phone format", async ({
    contactPage,
    testData,
  }) => {
    const invalidPhoneData =
      ContactFormDataGenerator.generateRandomInvalidPhone();

    // Fill form with invalid phone
    await contactPage.fillContactForm({
      ...testData,
      phone: invalidPhoneData,
    });

    // Submit the form
    await contactPage.submitForm();

    // Verify phone validation error
    await contactPage.verifyFormValidationError("Invalid phone format");
  });

  test("should handle form submission with special characters", async ({
    contactPage,
  }) => {
    const specialData = {
      fullName: "Nguyễn Văn A-Đỗ Thị B",
      email: "test+tag@example.com",
      phone: "+84-123-456-789",
      subject: "Test Subject with Special Characters: !@#$%^&*()",
      content:
        "This message contains special characters: àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ",
    };

    // Fill form with special characters
    await contactPage.fillContactForm(specialData);

    // Submit the form
    await contactPage.submitForm();

    // Verify successful submission
    await contactPage.verifyFormSubmissionSuccess();
  });

  test("should clear form when reset button is clicked", async ({
    contactPage,
    testData,
  }) => {
    // Fill the form with test data
    await contactPage.fillContactForm(testData);

    // Clear the form
    await contactPage.clearForm();

    // Verify all fields are empty
    const fullNameValue = await contactPage.getElementText(
      contactPage.fullNameInput
    );
    const emailValue = await contactPage.getElementText(contactPage.emailInput);

    expect(
      fullNameValue,
      "Expected full name field to be empty after form clear"
    ).toBe("");
    expect(
      emailValue,
      "Expected email field to be empty after form clear"
    ).toBe("");
  });

  test("should handle multiple rapid form submissions", async ({
    contactPage,
    testData,
  }) => {
    // Fill the form with valid data
    await contactPage.fillContactForm(testData);

    // Submit form multiple times rapidly
    await Promise.all([
      contactPage.submitForm(),
      contactPage.submitForm(),
      contactPage.submitForm(),
    ]);

    // Verify form handles multiple submissions gracefully
    await contactPage.verifyFormSubmissionSuccess();
  });
});

test.describe("Contact Form Validation Tests", () => {
  test.beforeEach(async ({ contactPage }) => {
    await contactPage.navigateToContactPage();
  });

  for (const invalidEmail of invalidEmailData) {
    test(`should reject invalid email: ${invalidEmail}`, async ({
      contactPage,
      testData,
    }) => {
      await contactPage.fillContactForm({
        ...testData,
        email: invalidEmail,
      });

      await contactPage.submitForm();
      await contactPage.verifyFormValidationError("Invalid email format");
    });
  }

  for (const invalidPhone of invalidPhoneData) {
    test(`should reject invalid phone: ${invalidPhone}`, async ({
      contactPage,
      testData,
    }) => {
      await contactPage.fillContactForm({
        ...testData,
        phone: invalidPhone,
      });

      await contactPage.submitForm();
      await contactPage.verifyFormValidationError("Invalid phone format");
    });
  }
});
