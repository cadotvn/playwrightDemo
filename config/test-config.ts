import { defineConfig } from "@playwright/test";

/**
 * Test configuration for different environments
 * This file provides environment-specific configurations
 */
export const testConfig = {
  development: {
    baseURL: "https://vnexpress.net",
    timeout: 30000,
    headless: false,
    workers: 1,
    retries: 0,
    reporter: [["html", { outputFolder: "reports/html-reports/dev" }]],
    use: {
      trace: "on-first-retry",
      screenshot: "only-on-failure",
      video: "retain-on-failure",
    },
  },

  ci: {
    baseURL: "https://vnexpress.net",
    timeout: 60000,
    headless: true,
    workers: 2,
    retries: 2,
    reporter: [
      ["html", { outputFolder: "reports/html-reports/ci" }],
      ["junit", { outputFile: "reports/junit-results.xml" }],
    ],
    use: {
      trace: "on-first-retry",
      screenshot: "only-on-failure",
      video: "retain-on-failure",
    },
  },

  production: {
    baseURL: "https://vnexpress.net",
    timeout: 45000,
    headless: true,
    workers: 4,
    retries: 1,
    reporter: [["html", { outputFolder: "reports/html-reports/prod" }]],
    use: {
      trace: "on-first-retry",
      screenshot: "only-on-failure",
      video: "retain-on-failure",
    },
  },
};

/**
 * Get configuration based on environment
 * @param environment - Environment name
 * @returns Test configuration object
 */
export function getTestConfig(
  environment: keyof typeof testConfig = "development"
) {
  return testConfig[environment];
}
