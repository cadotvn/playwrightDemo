module.exports = {
    root: true,
    env: {
        node: true,
        es2020: true,
    },
    extends: [
        'eslint:recommended',
        '@typescript-eslint/recommended',
        'plugin:playwright/recommended',
    ],
    parser: '@typescript-eslint/parser',
    parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        project: './tsconfig.json',
    },
    plugins: [
        '@typescript-eslint',
        'playwright',
    ],
    rules: {
        // TypeScript specific rules
        '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
        '@typescript-eslint/explicit-function-return-type': 'warn',
        '@typescript-eslint/no-explicit-any': 'warn',
        '@typescript-eslint/prefer-const': 'error',
        '@typescript-eslint/no-var-requires': 'error',

        // General rules
        'no-console': 'warn',
        'no-debugger': 'error',
        'prefer-const': 'error',
        'no-var': 'error',

        // Playwright specific rules
        'playwright/expect-expect': 'error',
        'playwright/no-conditional-in-test': 'error',
        'playwright/no-element-handle': 'error',
        'playwright/no-eval': 'error',
        'playwright/no-focused-test': 'error',
        'playwright/no-force-option': 'error',
        'playwright/no-page-pause': 'error',
        'playwright/no-restricted-matchers': 'error',
        'playwright/no-skipped-test': 'warn',
        'playwright/no-useless-await': 'error',
        'playwright/no-useless-not': 'error',
        'playwright/prefer-lowercase-title': 'error',
        'playwright/prefer-strict-equal': 'error',
        'playwright/prefer-to-be': 'error',
        'playwright/prefer-to-contain': 'error',
        'playwright/prefer-to-have-count': 'error',
        'playwright/require-top-level-describe': 'error',
        'playwright/valid-expect': 'error',
        'playwright/valid-title': 'error',
    },
    overrides: [
        {
            files: ['tests/**/*.spec.ts', 'tests/**/*.test.ts'],
            rules: {
                // Allow console.log in test files for debugging
                'no-console': 'off',
            },
        },
    ],
    ignorePatterns: [
        'node_modules/',
        'dist/',
        'reports/',
        'test-results/',
        'playwright-report/',
        '*.js',
    ],
};
