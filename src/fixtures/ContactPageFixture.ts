import { test as base, Page } from "@playwright/test";
import { ContactPage } from "../pages/ContactPage";
import { ContactFormDataGenerator } from "../test-data/ContactFormData";

/**
 * Fixture for ContactPage that provides page object instance to tests
 * This fixture extends the base test with ContactPage functionality
 */
export interface ContactPageFixture {
  contactPage: ContactPage;
  testData: ReturnType<typeof ContactFormDataGenerator.generateRandomValidData>;
}

export const test = base.extend<ContactPageFixture>({
  /**
   * ContactPage fixture that provides a page object instance
   */
  contactPage: async ({ page }, use) => {
    const contactPage = new ContactPage(page);
    await use(contactPage);
  },

  /**
   * Test data fixture that provides randomized test data
   */
  testData: async ({}, use) => {
    const testData = ContactFormDataGenerator.generateRandomValidData();
    await use(testData);
  },
});

export { expect } from "@playwright/test";
