# Playwright Automation

End-to-end tests written in TypeScript with [Playwright Test](https://playwright.dev/docs/intro), run against Google Chrome locally and in GitHub Actions.

## Prerequisites

- Node.js 22 or newer
- [pnpm](https://pnpm.io/installation) (version pinned in `package.json`)
- Google Chrome installed (`pnpm exec playwright install chrome` if it is missing)

## Setup

```bash
pnpm install
cp .env.example .env
```

Edit `.env` to point the tests at the site under test:

| Variable   | Default                 | Purpose                          |
| ---------- | ----------------------- | -------------------------------- |
| `BASE_URL` | `https://playwright.dev` | Base URL used by `page.goto('/')` |

## Running tests

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `pnpm test`         | Run all tests headless in Chrome               |
| `pnpm test:headed`  | Run with a visible browser window              |
| `pnpm test:ui`      | Open Playwright's interactive UI mode          |
| `pnpm report`       | Open the HTML report from the last run         |
| `pnpm typecheck`    | Type-check the project without running tests   |
| `pnpm lint`         | Check code against the ESLint rules            |
| `pnpm lint:fix`     | Lint and auto-fix what can be fixed            |

Run a single file or test:

```bash
pnpm test tests/docs.spec.ts
pnpm test -g "search returns results"
```

Debug a failing test step by step:

```bash
pnpm exec playwright test --debug
```

## Project structure

```
.
├── .github/workflows/playwright.yml   CI pipeline
├── pages/                             Page Objects (locators and actions per page)
│   ├── home.page.ts
│   └── docs.page.ts
├── tests/                             Test specs (*.spec.ts)
│   ├── home.spec.ts
│   └── docs.spec.ts
├── playwright.config.ts               Runner, browser and reporter config
├── tsconfig.json
└── .env.example                       Environment variable template
```

Generated output (`playwright-report/`, `test-results/`) is git-ignored.

## Writing a new test

1. Create a Page Object in `pages/` holding the locators and actions for one page:

   ```ts
   import type { Locator, Page } from '@playwright/test';

   export class LoginPage {
     readonly email: Locator;
     readonly submit: Locator;

     constructor(private readonly page: Page) {
       this.email = page.getByLabel('Email');
       this.submit = page.getByRole('button', { name: 'Sign in' });
     }

     async goto(): Promise<void> {
       await this.page.goto('/login');
     }
   }
   ```

2. Create a spec in `tests/` that uses it:

   ```ts
   import { test, expect } from '@playwright/test';
   import { LoginPage } from '../pages/login.page';

   test('shows the sign in button', async ({ page }) => {
     const login = new LoginPage(page);
     await login.goto();
     await expect(login.submit).toBeVisible();
   });
   ```

Guidelines:

- Prefer user-facing locators (`getByRole`, `getByLabel`, `getByText`) over CSS selectors.
- Keep assertions in the spec files and locators in the Page Objects.
- Use web-first assertions (`await expect(locator).toBeVisible()`); avoid fixed `waitForTimeout` sleeps.
- Keep tests independent so they can run in parallel.

## Continuous integration

[`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) runs on every push and pull request to `main`, and can be started manually from the **Actions** tab (**Run workflow**). It installs dependencies, type-checks, installs Chrome, runs the tests, and uploads:

- `playwright-report` — the HTML report, on every run
- `test-results` — traces and videos, on failure only

To test a different site in CI, add a repository variable named `BASE_URL` under **Settings → Secrets and variables → Actions → Variables**. If it is unset, the default in `playwright.config.ts` is used.

On CI, failed tests are retried twice and a trace is recorded on the first retry. Download the `playwright-report` artifact and run `pnpm exec playwright show-trace <trace.zip>` to inspect a failure.

## Troubleshooting

- **`Executable doesn't exist` for Chrome** — run `pnpm exec playwright install chrome`.
- **Tests hit the wrong site** — check `BASE_URL` in `.env`; an empty value falls back to the default.
- **Timeouts on slow networks** — re-run with `pnpm test --timeout=60000`, or raise `timeout` in `playwright.config.ts`.
