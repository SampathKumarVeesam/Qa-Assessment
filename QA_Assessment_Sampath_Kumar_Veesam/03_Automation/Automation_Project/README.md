# ShopSphere — End-to-End QA Automation Framework

## Application Under Test
- **Frontend URL:** `https://samecommers.netlify.app`
- **Backend API URL:** `https://myecommers-for-qaautomation.onrender.com/api`
- **Architecture:** React + TypeScript storefront with Node.js/Express & PostgreSQL backend.

## Technology & Framework Stack
- **Automation Framework:** Playwright (`@playwright/test`)
- **Language:** JavaScript (Node.js v22+)
- **Design Pattern:** Page Object Model (POM) with Custom Fixtures & Externalized JSON Test Data
- **Reporting:** Playwright HTML Reporter, JSON Reporter, Screenshots, Videos & Traces on Failure

## Prerequisites
- Node.js v18 or higher (`node -v`)
- npm (`npm -v`)

## Installation Steps
1. Extract or open `Automation_Project/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browser binaries:
   ```bash
   npx playwright install chromium
   ```
4. Copy `.env.example` to `.env` and configure test credentials:
   ```bash
   cp .env.example .env
   ```

## Environment Variables
| Variable | Description |
| :--- | :--- |
| `BASE_URL` | Frontend application URL (`https://samecommers.netlify.app`) |
| `API_BASE_URL` | Backend REST API base URL |
| `TEST_USER_EMAIL` | Valid test customer email |
| `TEST_USER_PASSWORD` | Valid test customer password |

## How to Run Tests
- **Run full headless suite across projects:**
  ```bash
  npm test
  ```
- **Run in headed mode (watch browser execution):**
  ```bash
  npm run test:headed
  ```
- **Run a specific test file:**
  ```bash
  npx playwright test tests/03_e2e_checkout_flow.spec.js
  ```
- **Open HTML test execution report:**
  ```bash
  npm run test:report
  ```

## Folder Structure
```text
Automation_Project/
├── fixtures/
│   └── testFixtures.js          # Custom Playwright POM fixtures
├── pages/
│   ├── BasePage.js              # Shared navigation & header locators
│   ├── LoginPage.js             # Authentication page object
│   ├── ProductsPage.js          # Catalog, search & cart trigger page object
│   └── CartCheckoutPage.js      # Cart & multi-step checkout page object
├── test-data/
│   └── users.json               # Externalized test data & boundary inputs
├── tests/
│   ├── 01_auth.spec.js          # Valid & invalid login tests
│   ├── 02_form_validation.spec.js # Required & format validation tests
│   ├── 03_e2e_checkout_flow.spec.js # End-to-end purchase flow
│   └── 04_negative_and_boundary.spec.js # RBAC, XSS, boundary & API tests
├── utils/
│   └── testHelpers.js           # Deterministic API readiness & data helpers
├── reports/                     # Generated HTML & JSON execution reports
├── screenshots/                 # Failure screenshots & traces
├── playwright.config.js         # Multi-project config, retries & reporters
├── package.json
└── README.md
```

## Known Limitations
- **Render Cold Start Latency:** The backend API is hosted on a free Render instance which spins down after 15 minutes of inactivity. The initial API request may take 25-35 seconds; `navigationTimeout` and API timeouts are configured accordingly.
- **Test Data Isolation:** End-to-end checkout tests consume inventory stock; use dedicated QA test products when running repeatedly in CI.
