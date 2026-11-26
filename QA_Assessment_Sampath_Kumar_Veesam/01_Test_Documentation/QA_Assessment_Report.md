ShopSphere QA Assessment Report
Prepared by: Sampath Kumar Veesam

Role: QA Engineer (Manual + Automation)

Target App: ShopSphere ([https://samecommers.netlify.app](https://samecommers.netlify.app) | API: [https://myecommers-for-qaautomation.onrender.com/api](https://myecommers-for-qaautomation.onrender.com/api))

Date: November 26, 2026

1. Application Overview & Test Accounts
ShopSphere is a full-stack e-commerce web app built with React, TypeScript, and Tailwind CSS on the frontend (hosted on Netlify) and Node.js, Express, and PostgreSQL 18 on the backend (hosted on Render).

Key features tested include account sign-up/login, a 3-step email OTP password reset, catalog search and filtering, cart management, multi-step checkout with order tracking, admin product CRUD, and delivery agent status updates.

Accounts Used:

- Customer (Primary): customer@practicesoftwaretesting.com / User01 (Jane Customer)
- Customer (Secondary): customer2@practicesoftwaretesting.com / User02 (Alex Rivera)
- Admin: admin@practicesoftwaretesting.com / Sampath@123 (System Administrator)
- (Environment variables and credentials are stored in .env and 03_Automation/Automation_Project/test-data/users.json.)
2. Environment & Tooling
- OS: Windows 10 (64-bit)
- Browsers & Viewports: Chrome 131 at Desktop (1440x900), plus DevTools emulation for Tablet (768x1024) and Mobile (375x812). Automated tests ran against Playwright Chromium and Pixel 5 emulation.
- Tools: Playwright v1.65.1 (JavaScript on Node.js v22.19.0), Postman, and Chrome DevTools.
3. Scope & Test Strategy
What Was Tested:

- Auth flows, role-based access control (RBAC), and OTP password resets
- Product search, category/price filters, and stock boundaries
- Cart math, coupon codes, and end-to-end checkout
- Admin product management and delivery status updates
- Core REST endpoints (/api/auth/login, /api/products, /api/cart, /api/orders)
Out of Scope:

- Real payment gateway settlement (tested using COD/sandbox flow)
- High-concurrency load/stress testing (e.g., JMeter)
- Database migration scripts
Priority Breakdown:

- Critical: Login/auth, RBAC isolation, cart totals, and order placement.
- High: Stock limits, API authorization, and admin product CRUD.
- Medium: Price range filter validation, empty-cart checkout guards, and order status updates.
- Low: Mobile UI wrapping on 255-character search strings and password max-length limits.
How I Tested:

- Functional & Regression: Walked through core user journeys manually, then built an automated Playwright suite to cover critical paths.
- Boundary & Negative Cases: Tested invalid logins, SQL/XSS strings, blank required fields, min/max password lengths, cart quantities above available stock (stock + 1), and inverted price filters (Min > Max).
- Exploratory Testing: Ran a 45-minute unscripted session focused on edge cases, logging 6 observations (EXP-01 to EXP-06).
- Responsive & API Checks: Verified layouts across desktop, tablet, and mobile breakpoints, and ran 12 API checks covering response schemas, status codes, missing parameters, and cross-user authorization.
4. Manual Test Cases & Execution Proof
All 30 manual test cases (TC-001 to TC-030), 6 exploratory charters (EXP-01 to EXP-06), 9 UI checks (UI-01 to UI-09), and 12 API tests (API-01 to API-12) are logged in .

Key Execution Screenshots
TC-001: Customer Login & Session Setup (Pass)
Signed in with valid customer credentials; confirmed profile header loaded and auth token saved to local storage.

TC-002: Invalid Login Error Handling (Pass)
Entered wrong credentials and confirmed a clear error banner appears without exposing internal details.


TC-011: Catalog Keyword Search (Pass)
Searched for "Wireless" and verified the catalog updates dynamically with matching items.


TC-016: Cart Drawer & Coupon Application (Pass)
Added items to the cart, applied promo code SPHERE20, and verified the subtotal and discount math.


TC-021: Checkout Step 1 — Shipping Address (Pass)
Selected a preset address, verified form field binding, and confirmed step validation works before advancing.


TC-022: Checkout Step 4 — 2FA OTP Gate (Pass)
Verified that placing an order requires passing the 6-digit OTP verification prompt.


TC-024: Order Confirmation & Persistence (Pass)
Completed checkout and confirmed an ORD-... reference ID and tracking code were generated and saved.


TC-028: Admin Route Protection (Pass)
Navigated directly to /admin while logged out and confirmed the app blocks access behind the login screen.



5. Defects Found
I logged 5 reproducible bugs in . Details and screenshots are below:

BUG-001: Cart Allows Quantity Above Available Stock
- Severity / Priority: High / High
- Related Cases: TC-017, API-09
- What Happens: Clicking the + button in the cart lets you keep increasing an item's quantity past its available inventory count. No out-of-stock warning or cap triggers.
- Why It Matters: Customers can check out with items that aren't actually in stock, causing fulfillment issues.
- Screenshot: Avalilable in 05_Test_Evidence Folder

BUG-002: Price Filter Accepts Min Price Greater Than Max Price
- Severity / Priority: Medium / Medium
- Related Case: TC-014
- What Happens: You can set the minimum price filter higher than the maximum price. Instead of showing a validation warning or adjusting the slider, the page quietly shows zero products.
- Screenshot: Avalilable in 05_Test_Evidence Folder

BUG-003: Search Filter Chip Overflows on Mobile Widths
- Severity / Priority: Low / Medium
- Related Cases: TC-012, UI-08
- What Happens: On a 375px mobile viewport, searching with a long text string causes the active filter chip to break out of its container and scroll horizontally.
- Screenshot: Avalilable in 05_Test_Evidence Folder

BUG-004: No Max-Length Cap on Password Fields
- Severity / Priority: Low / Low
- Related Case: TC-009
- What Happens: The login and registration password inputs don't have a maxlength attribute, letting users paste 140+ character strings that could put unnecessary load on backend password hashing.
- Screenshot: Avalilable in 05_Test_Evidence Folder

BUG-005: Direct Access to /checkout Allowed With an Empty Cart
- Severity / Priority: Medium / Medium
- Related Case: TC-023
- What Happens: Typing /checkout directly into the URL bar with 0 items in the cart still loads the shipping address form instead of redirecting back to /cart or the shop page.
- Screenshot: Avalilable in 05_Test_Evidence Folder

6. Automation Framework & Coverage
The automated suite lives in `03_Automation/Automation_Project/` and uses Playwright with JavaScript following a Page Object Model (`BasePage`, `LoginPage`, `ProductsPage`, `CartCheckoutPage`). It includes custom fixtures (`fixtures/testFixtures.js`), external test data (`test-data/users.json`), and shared helpers (`utils/testHelpers.js`).

| ID | Spec File | What It Tests | Viewports | Result |
| --- | --- | --- | --- | --- |
| AUTO-01 | 01_auth.spec.js | Valid customer login and session persistence | Desktop + Mobile | Passed |
| AUTO-02 | 01_auth.spec.js | Error alert on invalid login credentials | Desktop + Mobile | Passed |
| AUTO-03 | 02_form_validation.spec.js | Required field validation blocks empty login submit | Desktop + Mobile | Passed |
| AUTO-04 | 02_form_validation.spec.js | Invalid email format blocks form submission | Desktop + Mobile | Passed |
| AUTO-05 | 03_e2e_checkout_flow.spec.js | Full purchase flow (Login ➔ Cart ➔ Checkout ➔ OTP ➔ Confirm) | Desktop + Mobile | Passed |
| AUTO-06 | 04_negative_and_boundary.spec.js | Non-admin user blocked from /admin console | Desktop + Mobile | Passed |
| AUTO-07 | 04_negative_and_boundary.spec.js | XSS string in search bar is safely sanitized | Desktop + Mobile | Passed |
| AUTO-08 | 04_negative_and_boundary.spec.js | 255-character search input handled without crashing | Desktop + Mobile | Passed |
| AUTO-09 | 04_negative_and_boundary.spec.js | GET /api/products returns valid status and schema | Desktop + Mobile | Passed |

7. Execution Summary

| Test Suite | Executed | Passed | Failed | Pass Rate |
| --- | --- | --- | --- | --- |
| Manual Test Cases | 30 | 25 | 5 | 83.3% |
| Playwright — Desktop Chromium | 9 | 9 | 0 | 100% |
| Playwright — Mobile Chrome (Pixel 5) | 9 | 9 | 0 | 100% |
| Total Automated Runs | 18 | 18 | 0 | 100% |
| Bugs Logged | 5 (1 High, 2 Medium, 2 Low) | — | — | — |

- HTML Report: `06_Test_Reports/Automation_Report/index.html`
- JSON Output: `06_Test_Reports/Automation_Report/test-results.json`

8. Key Risks & Release Recommendation
| Risk | Impact | Priority | Severity | Suggested Fix |
| --- | --- | --- | --- | --- |
| Cart lets users exceed available stock (BUG-001) | High | High | High | Enforce stock limits in POST /api/cart and disable + at max stock in UI |
| Render free-tier cold start delay (25–38s) | Medium | High | Medium | Show a wake-up loading skeleton or move backend to always-on hosting |
| Empty cart allows direct /checkout access (BUG-005) | Medium | Medium | Medium | Redirect /checkout to /cart when cart item count is 0 |
| Inverted price filter shows empty list silently (BUG-002) | Medium | Medium | Medium | Validate minPrice <= maxPrice and block negative values in filter inputs |

- Regression Focus: Auth/RBAC, cart stock boundaries, full E2E checkout, and admin product CRUD.
- Automation vs. Manual Split: Keep auth, RBAC guards, search/XSS validation, and happy-path E2E checkout in Playwright; keep exploratory UX testing, mobile layout checks, and backend cold-start monitoring manual.
9. Video Recordings & Walkthroughs
All recordings are saved in .mp4 formats:
1. End-to-End Checkout Walkthrough:
  Covers landing page browsing, customer login, product search, cart drawer/coupon check, 4-step COD checkout, 2FA OTP verification, and order confirmation.

2. Bug Reproduction Walkthrough:
  Demonstrates BUG-001 (cart stock overflow), BUG-002 (inverted price slider), BUG-004 (140+ char password input), and BUG-005 (empty cart /checkout access).
 