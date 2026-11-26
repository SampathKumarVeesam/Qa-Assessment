const { test, expect } = require('../fixtures/testFixtures');

test.describe('Form Validation Suite', () => {
  test('AUTO-03: Required field validation blocks empty login submission', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.submitButton.click();

    // Verify required field validation error is triggered and user is not authenticated
    await expect(page.getByText(/Required field/i).first()).toBeVisible({ timeout: 5000 });
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.userMenuButton).not.toBeVisible();
  });

  test('AUTO-04: Invalid email format validation prevents form submission', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid-email-format-without-domain', 'Test@1234');

    // Verify error notification or inline error appears and login is rejected
    await expect(page.getByText(/Invalid email|Required field/i).first()).toBeVisible({ timeout: 5000 });
    await expect(loginPage.userMenuButton).not.toBeVisible();
  });
});
