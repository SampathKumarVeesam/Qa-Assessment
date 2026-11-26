class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    // Standard user-facing role & text locators with fallback
    this.cartButton = page.getByRole('button', { name: /cart/i }).or(page.locator('[data-testid="nav-cart"]')).first();
    this.navSignIn = page.getByRole('button', { name: /sign in/i }).or(page.locator('[data-testid="nav-signin"]')).first();
    this.userMenuButton = page.getByRole('button', { name: /^Jane$|^Jane Customer/i }).or(page.locator('[data-testid="user-menu-button"]')).first();
    this.logoutButton = page.getByRole('button', { name: /logout|sign out/i });
  }

  async navigate(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }
}

module.exports = { BasePage };
