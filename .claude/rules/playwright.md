---
description: Coding standards and conventions for Playwright TypeScript test automation
paths:
  - "tests/**/*.ts"
  - "pages/**/*.ts"
  - "fixtures/**/*.ts"
---

# Playwright & TypeScript Test Automation Rules

## 1. Project Architecture & File Naming
- **Test Files:** Store in `/tests` and use the `.spec.ts` suffix (e.g., `login.spec.ts`).
- **Page Objects:** Store in `/pages` and name after the screen or component with the `.page.ts` suffix (e.g., `login.page.ts`).
- **Fixtures:** Store custom test extensions in `/fixtures` (e.g., `base-fixtures.ts`).
- **Utilities & Data:** Store API helpers, data factories, and constants in `/utils` and `/test-data`.

## 2. TypeScript Standards
- **Strict Typing:** Enable `"strict": true` in `tsconfig.json`. Never use `any`; define explicit `interface` or `type` models for all API payloads and test data.
- **Async/Await:** Always `await` Playwright promises (locators, assertions, page actions). Enable `@typescript-eslint/no-floating-promises` in ESLint.
- **Imports:** Always import `test` and `expect` from your custom `/fixtures` file rather than `@playwright/test` directly when shared setup or auth state is needed.

## 3. Locator Strategy (Priority Order)
Select elements in the following strict order to ensure resilience:
1. **User-Facing Roles:** `page.getByRole('button', { name: 'Submit' })`
2. **Form Labels & Placeholders:** `page.getByLabel('Email')` or `page.getByPlaceholder('Enter email')`
3. **Visible Text:** `page.getByText('Welcome back')`
4. **Test IDs:** `page.getByTestId('submit-order-btn')` (Use only when semantic roles are unavailable)
- **Forbidden:** Never use fragile XPath selectors, auto-generated CSS classes, or positional indexes (`.nth(3)`) unless testing a dynamic list.

## 4. Page Object Model (POM) Rules
- **Encapsulation:** Keep all locators and UI interaction methods inside Page Object classes. Spec files must never create locators directly (`page.locator()`, `page.getByRole()`, etc.).
- **Constructor Initialization:** Define locators as `readonly` properties initialized in the Page Object `constructor`.
- **Assertions Location:** Keep `expect()` assertions inside `.spec.ts` files rather than Page Object methods, so tests clearly document expected outcomes.

## 5. Assertions & Synchronization
- **Web-First Assertions:** Always use auto-retrying assertions like `await expect(locator).toBeVisible()` or `await expect(page).toHaveURL('/dashboard')`.
- **No Hard Waits:** Never use `await page.waitForTimeout(...)`. Wait for specific network responses, URLs, or element states instead.

## 6. Test Isolation & Data Management
- **Independence:** Every `test()` block must run independently and pass in any order or in parallel. Never rely on state left behind by a previous test.
- **Fast Setup:** Seed test data and authenticate via API calls (`request` fixture) or `storageState` rather than repeating UI login flows in every test.
- **Unique Data:** Generate unique identifiers (e.g., timestamps or UUIDs) for created records so parallel workers never collide.
