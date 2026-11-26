const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    // User-facing placeholder and role locators with modal scoping
    this.modalDialog = page.locator('[role="dialog"], .fixed:has(input[type="password"])');
    this.emailInput = page.getByPlaceholder(/Username or Email/i).or(this.modalDialog.locator('input[type="text"]')).or(page.locator('[data-testid="login-email-input"]')).first();
    this.passwordInput = page.getByPlaceholder(/••••••••••••/i).or(page.locator('input[type="password"]')).or(page.locator('[data-testid="login-password-input"]')).first();
    this.submitButton = this.modalDialog.getByRole('button', { name: /^LOGIN$/i }).or(page.locator('[data-testid="login-submit-button"]')).first();
    this.quickDemoCustomer1 = page.getByRole('button', { name: /Demo: Jane Customer/i }).or(page.locator('[data-testid="quick-login-customer1"]')).first();
    this.errorAlert = page.getByText(/Invalid email|Required field/i).or(page.locator('.text-rose-500, .text-red-500'));
  }

  async goto() {
    await this.navigate('/');
    const isModalOpen = await this.passwordInput.isVisible().catch(() => false);
    if (!isModalOpen) {
      await this.navSignIn.waitFor({ state: 'visible', timeout: 10000 });
      await this.navSignIn.click();
      await this.passwordInput.waitFor({ state: 'visible', timeout: 8000 });
    }
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async quickLogin() {
    await this.goto();
    await this.quickDemoCustomer1.click();
  }
}

module.exports = { LoginPage };
