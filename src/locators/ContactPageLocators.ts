/**
 * Centralized locators for the Contact Page
 * This file contains all selectors used in the contact page tests
 * Following the principle of externalizing locators from test functions
 */
export const ContactPageLocators = {
  // Form field selectors
  fullNameInput: 'input[name="fullname"]',
  emailInput: 'input[name="email"]',
  phoneInput: 'input[name="phone"]',
  subjectInput: 'input[name="subject"]',
  contentTextarea: 'textarea[name="content"]',

  // Button selectors
  submitButton: 'button[type="submit"]',
  resetButton: 'button[type="reset"]',

  // Message selectors
  successMessage: ".success-message",
  errorMessage: ".error-message",
  validationError: ".validation-error",

  // Form container
  contactForm: "form.contact-form",

  // Header elements
  pageTitle: "h1.page-title",
  pageDescription: ".page-description",

  // Navigation elements
  breadcrumb: ".breadcrumb",
  backToHomeLink: 'a[href="/"]',

  // Additional form elements
  captchaContainer: ".captcha-container",
  privacyPolicyCheckbox: 'input[name="privacy_policy"]',
  termsAndConditionsCheckbox: 'input[name="terms_conditions"]',

  // Loading states
  loadingSpinner: ".loading-spinner",
  submitButtonLoading: 'button[type="submit"]:disabled',
} as const;

/**
 * CSS selectors for form validation states
 */
export const FormValidationSelectors = {
  requiredField: "[required]",
  invalidField: '[aria-invalid="true"]',
  validField: '[aria-invalid="false"]',
  errorMessage: ".field-error",
  successIcon: ".field-success",
} as const;

/**
 * Data attributes for test identification
 */
export const TestDataAttributes = {
  formContainer: '[data-testid="contact-form"]',
  fullNameField: '[data-testid="fullname-field"]',
  emailField: '[data-testid="email-field"]',
  phoneField: '[data-testid="phone-field"]',
  subjectField: '[data-testid="subject-field"]',
  contentField: '[data-testid="content-field"]',
  submitButton: '[data-testid="submit-button"]',
} as const;
