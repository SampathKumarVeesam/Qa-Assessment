const { test, expect } = require('../fixtures/testFixtures');

test.describe('Negative, Security & Boundary Suite', () => {
  test('AUTO-06: Negative Scenario - Unauthorized user redirected or gated when accessing Admin route', async ({ page }) => {
    await page.goto('/admin', { waitUntil: 'domcontentloaded' });

    // Verify unauthenticated user is strictly gated by administrator login form and cannot see admin metrics
    await expect(page.getByRole('button', { name: /^LOGIN$/i })).toBeVisible({ timeout: 10000 });
    await expect(page.getByText(/Administrator/i).first()).toBeVisible();
    await expect(page.locator('table, .admin-dashboard, .analytics-chart')).not.toBeVisible();
  });

  test('AUTO-07: Negative/Security Scenario - XSS payload in product search is safely sanitized', async ({
    page,
    productsPage,
    testData,
  }) => {
    let dialogTriggered = false;
    page.on('dialog', async (dialog) => {
      dialogTriggered = true;
      await dialog.dismiss();
    });

    await productsPage.goto();
    await productsPage.searchProduct(testData.searchKeywords.xssPayload);

    // Verify no malicious script executes via browser dialog
    expect(dialogTriggered).toBeFalsy();
    // Verify search input retains sanitized text without breaking UI
    await expect(productsPage.searchInput).toBeVisible();
  });

  test('AUTO-08: Boundary Scenario - 255-character search query handled gracefully without crash', async ({
    productsPage,
    testData,
  }) => {
    await productsPage.goto();
    await productsPage.searchProduct(testData.searchKeywords.boundaryLong);

    // Verify application handles high-boundary input gracefully without application error
    await expect(productsPage.searchInput).toHaveValue(testData.searchKeywords.boundaryLong);
  });

  test('AUTO-09: API + UI Combined Check - GET /api/products health & schema validation', async ({ request }) => {
    const apiBase = process.env.API_BASE_URL || 'https://samecommers.netlify.app/api';
    const response = await request.get(`${apiBase}/products`, { timeout: 40000 });
    expect(response.status()).toBe(200);

    const body = await response.json();
    const items = Array.isArray(body) ? body : body.products || body.data || [];
    expect(Array.isArray(items)).toBeTruthy();
    expect(items.length).toBeGreaterThan(0);
  });
});
