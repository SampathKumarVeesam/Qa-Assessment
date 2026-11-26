const { test, expect } = require('../fixtures/testFixtures');

test.describe('Authentication Suite', () => {
  test('AUTO-01: Valid customer login redirects to storefront and establishes session', async ({ page, loginPage, testData }) => {
    const email = testData.validCustomer.email;
    const password = testData.validCustomer.password;

    await loginPage.goto();
    await loginPage.login(email, password);

    // Verify session established via User profile button in navigation
    await expect(loginPage.userMenuButton).toBeVisible({ timeout: 15000 });
  });

  test('AUTO-02: Invalid login credentials display clear authentication error', async ({ loginPage, testData }) => {
    await loginPage.goto();
    await loginPage.login(testData.invalidCredentials.email, testData.invalidCredentials.password);

    await expect(loginPage.errorAlert.first()).toBeVisible({ timeout: 10000 });
  });
});
