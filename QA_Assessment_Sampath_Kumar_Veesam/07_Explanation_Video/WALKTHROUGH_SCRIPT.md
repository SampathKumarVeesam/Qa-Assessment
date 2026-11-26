# ShopSphere — QA Assessment Video Walkthrough Script (5–10 Minutes)

**Presenter:** Sampath Kumar Veesam  
**Target Audience:** QA Lead / Engineering Hiring Manager  
**Application:** ShopSphere (`https://samecommers.netlify.app`)  
**Duration:** ~7 to 8 Minutes

---

## Quick Timestamp & Flow Overview

| Section | Timestamp | Focus Area | Key Visuals On Screen |
| :--- | :--- | :--- | :--- |
| **1. Introduction & Strategy** | 0:00 – 1:00 | Self-intro, AUT overview, scope & approach | Assessment folder structure & `QA_Assessment_Report.md` |
| **2. Manual Testing & Coverage** | 1:00 – 2:30 | 30 test cases, RBAC, Cart & Checkout | `02_Manual_Testing/Test_Cases.xlsx` & Live Storefront |
| **3. Defect Analysis & Bugs** | 2:30 – 4:15 | Deep dive into 5 real defects found | `04_Bug_Reports/Bug_Report.xlsx` & Evidence screenshots |
| **4. Playwright Framework Demo** | 4:15 – 6:15 | Architecture, POM, Fixtures & live test run | VS Code / IDE terminal executing `npx playwright test` |
| **5. Test Reports & Artifacts** | 6:15 – 7:15 | HTML Report (18/18 passed), JSON, traces | `06_Test_Reports/Automation_Report/index.html` |
| **6. Summary & Recommendations** | 7:15 – 8:00 | Risk assessment, Release Go/No-Go decision | Risk table in Assessment Report |

---

## Detailed Spoken Script

### [0:00 – 1:00] Section 1: Introduction & Testing Strategy
> *"Hello everyone! My name is Sampath Kumar Veesam, and today I’m presenting my comprehensive QA Assessment for **ShopSphere** — a modern full-stack e-commerce web platform built with React, TypeScript, and a PostgreSQL backend.*
>
> *My goal for this assessment was not just surface-level checking, but delivering production-grade QA coverage. I broke my strategy into three pillars:*
> 1. *Thorough **Manual & Exploratory testing** across critical customer and administrative user journeys.*
> 2. *Disciplined **Bug Reporting** with severity, priority, and clear reproduction steps for every real issue discovered.*
> 3. *A robust, maintainable **Playwright Automation Framework** utilizing the Page Object Model, custom fixtures, multi-viewport execution, and 100% test pass rate across both Desktop and Mobile browsers.*
>
> *Let’s dive into each phase."*

---

### [1:00 – 2:30] Section 2: Manual Testing Execution & Coverage
*(Screen share: Open `02_Manual_Testing/Test_Cases.xlsx`)*

> *"In the manual testing phase, I designed and executed **30 detailed functional test cases** (`TC-001` to `TC-030`), alongside **6 exploratory charters**, **9 responsive UI/UX checks**, and **12 core API validations**.*
>
> *Key functional areas covered include:*
> - *Customer authentication and session management.*
> - *Role-Based Access Control (RBAC) ensuring unauthorized customers cannot access the `/admin` portal or delivery routes.*
> - *Dynamic product catalog search, category filtering, and price boundary sliders.*
> - *Shopping cart state, real-time recalculations, coupon discount applications (`SPHERE20`), and inventory boundaries.*
> - *Multi-step end-to-end checkout incorporating address presets, shipping tier calculation, and 2-Factor OTP verification.*
>
> *Out of the 30 manual scenarios, **25 passed cleanly** and **5 failed**, exposing real defects in the application which I systematically logged in the bug tracker."*

---

### [2:30 – 4:15] Section 3: Defect Analysis & Bug Reports
*(Screen share: Open `04_Bug_Reports/Bug_Report.xlsx` and `05_Test_Evidence/Screenshots/`)*

> *"I identified **5 genuine, reproducible defects**, prioritized by business impact:*
>
> 1. ***BUG-001 (High Severity / High Priority): Cart Allows Quantity to Exceed Available Stock.***  
>    *When an item has a finite stock count (e.g., 5 units), the cart UI '+' button continues incrementing indefinitely without boundary validation. This poses an immediate business risk of inventory overselling and customer fulfillment failures.*
> 2. ***BUG-002 (Medium Severity): Price Slider / Range Filter Inverted Boundaries.***  
>    *The filter allows inverted ranges where minimum price exceeds maximum price, resulting in a silent empty catalog without proper user guidance.*
> 3. ***BUG-003 (Low/Medium Severity): Mobile Viewport Search Query Chip Overflow.***  
>    *On a 375px mobile screen (like iPhone SE), long search terms cause filter chips to overflow the horizontal boundary instead of wrapping.*
> 4. ***BUG-004 (Low Severity): Uncapped Password Input Length.***  
>    *The customer login and registration password inputs lack client-side max-length restrictions, accepting strings of 140+ characters.*
> 5. ***BUG-005 (Medium Severity): Empty Cart Route Direct Checkout Access.***  
>    *Directly typing `/checkout` when the cart has 0 items renders the checkout form instead of redirecting the user back to `/cart` or the products catalog.*
>
> *All 5 defects have been documented with full preconditions, steps to reproduce, expected vs. actual results, and visual screenshot evidence in `05_Test_Evidence`."*

---

### [4:15 – 6:15] Section 4: Playwright Automation Framework Architecture
*(Screen share: Open `03_Automation/Automation_Project/` in VS Code / Terminal)*

> *"Now let's examine the automation suite. I chose **Playwright** with JavaScript for its native speed, auto-waiting reliability, and first-class multi-device emulation.*
>
> *Here is the architecture:*
> - ***Page Object Model (POM):*** *Located under `/pages`. We have `BasePage.js` for shared navigation and header elements, `LoginPage.js` handling authentication modal interactions, `ProductsPage.js` for catalog search, and `CartCheckoutPage.js` encapsulating the entire 4-step checkout journey.*
> - ***Fixtures:*** *In `/fixtures/testFixtures.js`, I extended Playwright’s base test with custom page fixtures so tests remain clean, decoupled, and free of boilerplate setup.*
> - ***Externalized Data:*** *In `/test-data/users.json`, keeping test inputs, boundary strings, and XSS payloads separate from test logic.*
> - ***Test Scenarios:***
>   - *`AUTO-01` & `AUTO-02`: Valid & invalid customer login verification.*
>   - *`AUTO-03` & `AUTO-04`: Mandatory field and invalid format form validation.*
>   - *`AUTO-05`: Complete End-to-End purchase flow: Login -> Search -> Add to Cart -> 4-Step Checkout -> OTP Verification -> Order Confirmation.*
>   - *`AUTO-06` to `AUTO-09`: Negative RBAC access gating, XSS payload sanitization in search, 255-character boundary testing, and direct REST API schema validation.*
>
> *Let's run the full suite across both Desktop Chromium and Mobile Chrome emulation live right now.*
>
> *(Run: `npx playwright test`)*
>
> *As you can see, all 18 tests execute across both projects and **18/18 pass in just 16 seconds** with zero flakiness."*

---

### [6:15 – 7:15] Section 5: Test Execution Reporting
*(Screen share: Open `06_Test_Reports/Automation_Report/index.html` in browser)*

> *"Here is the generated Playwright HTML Execution Report, also copied to `06_Test_Reports/Automation_Report/`.*
>
> *Every single test displays green passes with step-by-step action logs, DOM snapshots, network payloads, and execution timing. In the event of CI failures, trace viewer zip files and failure video captures are automatically retained for rapid debugging."*

---

### [7:15 – 8:00] Section 6: QA Risk Assessment & Final Recommendation
*(Screen share: Open Section 14 & 15 of `QA_Assessment_Report.md`)*

> *"To wrap up, based on my testing:*
> - *The core architecture, customer authentication, catalog presentation, and checkout payment gateway flow are functionally stable.*
> - *My final release recommendation is **Conditional Go with a Hotfix Hold**: we must resolve **BUG-001** (cart stock overflow cap) before opening to live customer traffic, to safeguard order fulfillment.*
>
> *All deliverables — manual test cases, bug sheets, screenshot evidence, automated suite, and execution reports — are fully packaged in this repository.*
>
> *Thank you very much for your time and consideration!"*
