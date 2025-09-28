/**
 * TypeScript type definitions for test automation
 * Contains interfaces and types used across the test suite
 */

import { Page, Locator } from "@playwright/test";

/**
 * Contact form data interface
 */
export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  content: string;
}

/**
 * Test configuration interface
 */
export interface TestConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
  headless: boolean;
  slowMo: number;
  viewport: {
    width: number;
    height: number;
  };
}

/**
 * Test result interface
 */
export interface TestResult {
  testName: string;
  status: "passed" | "failed" | "skipped";
  duration: number;
  error?: string;
  screenshot?: string;
}

/**
 * Form validation error interface
 */
export interface FormValidationError {
  field: string;
  message: string;
  type: "required" | "format" | "length" | "custom";
}

/**
 * Test data generator interface
 */
export interface TestDataGenerator<T> {
  generateValid(): T;
  generateInvalid(): T;
  generateRandom(): T;
}

/**
 * Page object interface
 */
export interface IPageObject {
  readonly page: Page;
  navigateTo(url: string): Promise<void>;
  waitForPageLoad(): Promise<void>;
  takeScreenshot(name: string): Promise<void>;
}

/**
 * Locator strategy interface
 */
export interface LocatorStrategy {
  byId(id: string): Locator;
  byClass(className: string): Locator;
  byText(text: string): Locator;
  byAttribute(attribute: string, value: string): Locator;
  byXPath(xpath: string): Locator;
  byDataTestId(testId: string): Locator;
}

/**
 * Test step interface
 */
export interface TestStep {
  name: string;
  action: () => Promise<void>;
  verification?: () => Promise<void>;
  screenshot?: boolean;
}

/**
 * Test suite configuration
 */
export interface TestSuiteConfig {
  name: string;
  description: string;
  tags: string[];
  timeout: number;
  retries: number;
  parallel: boolean;
  browsers: string[];
}

/**
 * Environment variables interface
 */
export interface EnvironmentVariables {
  BASE_URL?: string;
  TEST_TIMEOUT?: string;
  HEADLESS?: string;
  DEBUG?: string;
  CI?: string;
  BROWSER?: string;
}

/**
 * Test data file interface
 */
export interface TestDataFile {
  valid: ContactFormData[];
  invalid: ContactFormData[];
  boundary: ContactFormData[];
  special: ContactFormData[];
}

/**
 * Screenshot configuration interface
 */
export interface ScreenshotConfig {
  path: string;
  fullPage: boolean;
  clip?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

/**
 * Wait condition interface
 */
export interface WaitCondition {
  locator: Locator;
  state: "visible" | "hidden" | "attached" | "detached";
  timeout?: number;
}
