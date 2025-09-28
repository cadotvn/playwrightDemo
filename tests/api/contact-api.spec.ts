import { test, expect } from "@playwright/test";
import { TestConstants } from "../../src/constants/TestConstants";

/**
 * API tests for contact form submission
 * Tests the backend API endpoints that handle contact form data
 */
test.describe("Contact Form API Tests", () => {
  const baseUrl = TestConstants.URLS.BASE_URL;
  const contactEndpoint = "/api/contact/submit";

  test("should successfully submit contact form via API", async ({
    request,
  }) => {
    const validFormData = {
      fullName: "Test User",
      email: "test@example.com",
      phone: "0123456789",
      subject: "API Test Subject",
      content: "This is a test message submitted via API",
    };

    const response = await request.post(`${baseUrl}${contactEndpoint}`, {
      data: validFormData,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    expect(response.status(), "Expected API to return success status").toBe(
      200
    );

    const responseBody = await response.json();
    expect(
      responseBody.success,
      "Expected API response to indicate success"
    ).toBe(true);
    expect(
      responseBody.message,
      "Expected success message in response"
    ).toContain("submitted");
  });

  test("should return validation error for invalid email via API", async ({
    request,
  }) => {
    const invalidFormData = {
      fullName: "Test User",
      email: "invalid-email",
      phone: "0123456789",
      subject: "API Test Subject",
      content: "This is a test message with invalid email",
    };

    const response = await request.post(`${baseUrl}${contactEndpoint}`, {
      data: invalidFormData,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    expect(
      response.status(),
      "Expected API to return validation error status"
    ).toBe(400);

    const responseBody = await response.json();
    expect(
      responseBody.success,
      "Expected API response to indicate failure"
    ).toBe(false);
    expect(
      responseBody.errors,
      "Expected validation errors in response"
    ).toHaveProperty("email");
  });

  test("should return validation error for missing required fields via API", async ({
    request,
  }) => {
    const incompleteFormData = {
      fullName: "",
      email: "",
      subject: "",
      content: "",
    };

    const response = await request.post(`${baseUrl}${contactEndpoint}`, {
      data: incompleteFormData,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    expect(
      response.status(),
      "Expected API to return validation error status"
    ).toBe(400);

    const responseBody = await response.json();
    expect(
      responseBody.success,
      "Expected API response to indicate failure"
    ).toBe(false);
    expect(
      responseBody.errors,
      "Expected validation errors for required fields"
    ).toHaveProperty("fullName");
    expect(
      responseBody.errors,
      "Expected validation errors for required fields"
    ).toHaveProperty("email");
  });

  test("should handle rate limiting for multiple API requests", async ({
    request,
  }) => {
    const validFormData = {
      fullName: "Test User",
      email: "test@example.com",
      phone: "0123456789",
      subject: "Rate Limit Test",
      content: "Testing rate limiting",
    };

    // Make multiple rapid requests
    const requests = Array(10)
      .fill(null)
      .map(() =>
        request.post(`${baseUrl}${contactEndpoint}`, {
          data: validFormData,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        })
      );

    const responses = await Promise.all(requests);

    // At least one request should succeed
    const successResponses = responses.filter(
      (response) => response.status() === 200
    );
    expect(
      successResponses.length,
      "Expected at least one request to succeed"
    ).toBeGreaterThan(0);
  });

  test("should validate request headers and content type", async ({
    request,
  }) => {
    const validFormData = {
      fullName: "Test User",
      email: "test@example.com",
      phone: "0123456789",
      subject: "Header Test",
      content: "Testing request headers",
    };

    const response = await request.post(`${baseUrl}${contactEndpoint}`, {
      data: validFormData,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": "Playwright Test",
      },
    });

    expect(response.status(), "Expected API to accept valid headers").toBe(200);

    const responseBody = await response.json();
    expect(
      responseBody.success,
      "Expected API response to indicate success"
    ).toBe(true);
  });

  test("should handle large content submission via API", async ({
    request,
  }) => {
    const largeContent = "A".repeat(1000); // Large content
    const largeFormData = {
      fullName: "Test User",
      email: "test@example.com",
      phone: "0123456789",
      subject: "Large Content Test",
      content: largeContent,
    };

    const response = await request.post(`${baseUrl}${contactEndpoint}`, {
      data: largeFormData,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    });

    // Should either succeed or return appropriate error for content length
    expect(
      [200, 400, 413].includes(response.status()),
      "Expected API to handle large content appropriately"
    ).toBe(true);
  });
});
