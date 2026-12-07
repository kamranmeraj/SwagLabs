# Playwright TypeScript Automation Framework

Starter framework for practicing UI automation on https://www.saucedemo.com.

## Prerequisites
- Node.js 20 or later (LTS recommended)
- Visual Studio Code
- Git (optional)

## Import into VS Code
1. Extract the ZIP file.
2. Open VS Code.
3. Select **File → Open Folder**.
4. Select the extracted `playwright-typescript-framework` folder.
5. Open **Terminal → New Terminal**.

## Install and run

```bash
npm install
npx playwright install
```

Copy `.env.example` to `.env` if you want to override the base URL.

Run all tests:

```bash
npx playwright test
```

Run with a visible browser:

```bash
npx playwright test --headed
```

Run only smoke tests:

```bash
npx playwright test --grep "@smoke"
```

Run only regression tests:

```bash
npx playwright test --grep "@regression"
```

Open the HTML report:

```bash
npx playwright show-report
```

Type-check the project:

```bash
npm run typecheck
```

## Demo credentials

- Username: `standard_user`
- Password: `secret_sauce`

Other test accounts are listed in `test-data/loginData.json`.

## Project structure

```text
playwright-typescript-framework/
├── .github/workflows/playwright.yml
├── fixtures/testFixtures.ts
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── LoginPage.ts
│   └── ProductsPage.ts
├── test-data/loginData.json
├── tests/
│   ├── cart-checkout.spec.ts
│   └── login.spec.ts
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── tsconfig.json
```

## Notes
- The framework uses Page Object Model (POM).
- Each Playwright test gets an isolated browser context/page by default.
- `fullyParallel` is enabled; keep tests independent.
- Do not commit `.env`, credentials, `node_modules`, test results or reports.
- This is a learning starter project. Extend it with API tests, stronger test-data management,
  environment handling, logging, accessibility checks and additional browser projects as you learn.
