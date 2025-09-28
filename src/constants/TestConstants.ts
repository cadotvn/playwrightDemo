/**
 * Test constants and configuration values
 * Contains timeouts, URLs, and other static values used across tests
 */

export const TestConstants = {
  // Timeouts (in milliseconds)
  TIMEOUTS: {
    DEFAULT: 30000,
    SHORT: 5000,
    LONG: 60000,
    ELEMENT_VISIBLE: 10000,
    PAGE_LOAD: 30000,
    NETWORK_IDLE: 5000,
  },

  // URLs
  URLS: {
    BASE_URL: "https://vnexpress.net",
    CONTACT_PAGE: "/lien-he-toa-soan",
    HOME_PAGE: "/",
  },

  // Test data limits
  LIMITS: {
    MAX_NAME_LENGTH: 100,
    MAX_EMAIL_LENGTH: 255,
    MAX_PHONE_LENGTH: 15,
    MAX_SUBJECT_LENGTH: 200,
    MAX_CONTENT_LENGTH: 1000,
  },

  // Retry configuration
  RETRY: {
    MAX_RETRIES: 3,
    RETRY_DELAY: 1000,
  },

  // Browser configuration
  BROWSER: {
    HEADLESS: process.env.CI === "true",
    SLOW_MO: 0,
    VIEWPORT: {
      WIDTH: 1280,
      HEIGHT: 720,
    },
  },

  // Test environment
  ENVIRONMENT: {
    IS_CI: process.env.CI === "true",
    IS_DEBUG: process.env.DEBUG === "true",
    IS_HEADLESS: process.env.HEADLESS === "true",
  },
} as const;

/**
 * Error messages for assertions
 */
export const ErrorMessages = {
  ELEMENT_NOT_VISIBLE: "Expected element to be visible",
  ELEMENT_NOT_CLICKABLE: "Expected element to be clickable",
  FORM_NOT_SUBMITTED: "Expected form to be submitted successfully",
  VALIDATION_ERROR_NOT_DISPLAYED: "Expected validation error to be displayed",
  PAGE_NOT_LOADED: "Expected page to be loaded",
  URL_NOT_MATCH: "Expected URL to match the expected pattern",
  TITLE_NOT_MATCH: "Expected page title to match the expected pattern",
} as const;

/**
 * Test data patterns
 */
export const TestDataPatterns = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^0\d{9}$/,
  VIETNAMESE_NAME:
    /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂÂÊÔƠưăâêôơ\s]+$/,
} as const;
