# Playwright Test Automation Project

This project contains comprehensive test automation for the VNExpress contact form using Playwright and TypeScript.

## Project Structure

```
playwrightDemo/
├── src/                          # Source code
│   ├── pages/                    # Page Object Models
│   │   ├── BasePage.ts          # Base page class
│   │   └── ContactPage.ts       # Contact page specific methods
│   ├── locators/                 # Centralized locators
│   │   └── ContactPageLocators.ts
│   ├── test-data/               # Test data and generators
│   │   └── ContactFormData.ts
│   ├── utils/                   # Utility functions
│   │   └── TestHelpers.ts
│   ├── fixtures/                # Test fixtures
│   │   └── ContactPageFixture.ts
│   ├── constants/               # Test constants
│   │   └── TestConstants.ts
│   └── types/                   # TypeScript type definitions
│       └── TestTypes.ts
├── tests/                       # Test files
│   ├── e2e/                     # End-to-end tests
│   │   └── contact-form.spec.ts
│   ├── api/                     # API tests
│   │   └── contact-api.spec.ts
│   ├── visual/                  # Visual regression tests
│   │   └── contact-form-visual.spec.ts
│   └── accessibility/           # Accessibility tests
│       └── contact-form-a11y.spec.ts
├── config/                      # Configuration files
├── environments/                # Environment-specific configs
├── reports/                     # Test reports and artifacts
│   ├── screenshots/
│   ├── videos/
│   ├── traces/
│   └── html-reports/
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json               # TypeScript configuration
├── .eslintrc.js                # ESLint configuration
└── package.json                # Project dependencies and scripts
```

## Features

- **Page Object Model**: Organized page objects with reusable methods
- **TypeScript Support**: Full type safety and IntelliSense
- **Multiple Test Types**: E2E, API, Visual, and Accessibility tests
- **Comprehensive Test Data**: Valid, invalid, and boundary test data
- **Randomization**: Dynamic test data generation
- **Parallel Execution**: Optimized test execution
- **Cross-browser Testing**: Chrome, Firefox, and Safari support
- **Mobile Testing**: Responsive design validation
- **Accessibility Testing**: WCAG compliance checks
- **Visual Regression**: UI consistency validation
- **Detailed Reporting**: HTML reports with screenshots and traces

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playwrightDemo
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run test:install
```

### Running Tests

#### All Tests
```bash
npm test
```

#### Specific Test Types
```bash
# End-to-end tests
npm run test:e2e

# API tests
npm run test:api

# Visual regression tests
npm run test:visual

# Accessibility tests
npm run test:accessibility
```

#### Browser-specific Tests
```bash
# Chrome only
npm run test:chrome

# Firefox only
npm run test:firefox

# Safari only
npm run test:webkit

# Mobile Chrome
npm run test:mobile
```

#### Test Execution Options
```bash
# Run tests in headed mode (visible browser)
npm run test:headed

# Debug mode
npm run test:debug

# Interactive UI mode
npm run test:ui

# Parallel execution
npm run test:parallel

# Serial execution
npm run test:serial

# With retries
npm run test:retry
```

#### Test Reports
```bash
# Generate HTML report
npm run test:reporter

# View latest report
npm run test:show-report
```

### Development

#### Code Generation
```bash
# Generate test code for the contact form
npm run test:codegen
```

#### Linting and Type Checking
```bash
# Run ESLint
npm run lint

# Fix linting issues
npm run lint:fix

# Type checking
npm run type-check

# Pre-commit checks
npm run precommit
```

#### Cleanup
```bash
# Clean test artifacts
npm run clean
```

## Test Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
BASE_URL=https://vnexpress.net
TEST_TIMEOUT=30000
HEADLESS=true
DEBUG=false
CI=false
```

### Playwright Configuration

The `playwright.config.ts` file contains:
- Browser configurations
- Test execution settings
- Reporter configurations
- Timeout settings
- Screenshot and video options

## Test Data

Test data is organized in `src/test-data/ContactFormData.ts`:
- Valid form data
- Invalid data sets
- Boundary values
- Special characters
- Random data generators

## Page Objects

Page objects are located in `src/pages/`:
- `BasePage.ts`: Common functionality
- `ContactPage.ts`: Contact form specific methods

## Best Practices

This project follows Playwright best practices:

1. **Page Object Model**: Separates test logic from page interactions
2. **Externalized Locators**: Centralized selector management
3. **Descriptive Test Names**: Clear and meaningful test descriptions
4. **Proper Error Messages**: Detailed assertion messages
5. **Randomization**: Dynamic test data generation
6. **Parallel Execution**: Optimized test performance
7. **Type Safety**: Full TypeScript support
8. **Code Reusability**: Shared utilities and helpers
9. **Comprehensive Coverage**: Multiple test types
10. **Maintainable Structure**: Organized and scalable codebase

## Contributing

1. Follow the established code style
2. Write descriptive test names
3. Include proper error messages
4. Add type annotations
5. Update documentation as needed
6. Run linting and type checking before committing

## Troubleshooting

### Common Issues

1. **Browser Installation**: Run `npm run test:install` if browsers are missing
2. **Type Errors**: Run `npm run type-check` to identify TypeScript issues
3. **Linting Errors**: Run `npm run lint:fix` to auto-fix issues
4. **Test Failures**: Check the HTML report for detailed failure information

### Debug Mode

Use debug mode to step through tests:
```bash
npm run test:debug
```

### Screenshots and Videos

Test artifacts are saved in the `reports/` directory:
- Screenshots: `reports/screenshots/`
- Videos: `reports/videos/`
- Traces: `reports/traces/`
- HTML Reports: `reports/html-reports/`
