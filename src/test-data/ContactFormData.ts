/**
 * Test data for contact form testing
 * Contains various data sets for different test scenarios
 */

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  content: string;
}

/**
 * Valid test data for successful form submission
 */
export const validContactFormData: ContactFormData = {
  fullName: "Nguyễn Văn A",
  email: "test@example.com",
  phone: "0123456789",
  subject: "Test Subject",
  content: "This is a test message for contact form submission.",
};

/**
 * Invalid email addresses for validation testing
 */
export const invalidEmailData: string[] = [
  "invalid-email",
  "@example.com",
  "test@",
  "test.example.com",
  "test@.com",
  "test@example.",
  "",
];

/**
 * Invalid phone numbers for validation testing
 */
export const invalidPhoneData: string[] = [
  "123",
  "abc123",
  "123-abc",
  "+84-123-abc",
  "",
];

/**
 * Empty field test data
 */
export const emptyFieldData: Partial<ContactFormData>[] = [
  { fullName: "" },
  { email: "" },
  { phone: "" },
  { subject: "" },
  { content: "" },
];

/**
 * Boundary value test data
 */
export const boundaryValueData = {
  maxLengthName: "A".repeat(100),
  maxLengthEmail: "a".repeat(50) + "@example.com",
  maxLengthPhone: "0".repeat(15),
  maxLengthSubject: "S".repeat(200),
  maxLengthContent: "C".repeat(1000),
};

/**
 * Special characters test data
 */
export const specialCharactersData: ContactFormData = {
  fullName: "Nguyễn Văn A-Đỗ Thị B",
  email: "test+tag@example.com",
  phone: "+84-123-456-789",
  subject: "Test Subject with Special Characters: !@#$%^&*()",
  content:
    "This message contains special characters: àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ",
};

/**
 * Random test data generator
 */
export class ContactFormDataGenerator {
  /**
   * Generate random valid contact form data
   * @returns ContactFormData object with random valid values
   */
  static generateRandomValidData(): ContactFormData {
    const randomId = Math.floor(Math.random() * 10000);
    return {
      fullName: `Test User ${randomId}`,
      email: `test${randomId}@example.com`,
      phone: `0${Math.floor(Math.random() * 900000000) + 100000000}`,
      subject: `Test Subject ${randomId}`,
      content: `This is a random test message ${randomId} for contact form submission.`,
    };
  }

  /**
   * Generate random invalid email
   * @returns string - Random invalid email
   */
  static generateRandomInvalidEmail(): string {
    const invalidEmails = [
      "invalid-email",
      "@example.com",
      "test@",
      "test.example.com",
      "test@.com",
      "test@example.",
    ];
    return invalidEmails[Math.floor(Math.random() * invalidEmails.length)];
  }

  /**
   * Generate random invalid phone
   * @returns string - Random invalid phone number
   */
  static generateRandomInvalidPhone(): string {
    const invalidPhones = ["123", "abc123", "123-abc", "+84-123-abc"];
    return invalidPhones[Math.floor(Math.random() * invalidPhones.length)];
  }
}
