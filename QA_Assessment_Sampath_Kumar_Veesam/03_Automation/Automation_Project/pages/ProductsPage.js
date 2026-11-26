const { BasePage } = require('./BasePage');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    // User-facing and semantic locators (works across desktop & mobile)
    this.searchInput = page.locator('input[placeholder*="Search"]:visible').first();
    this.productCards = page.locator('article, .product-card, .group:has(button)');
    this.emptyStateMessage = page.getByText(/no products found|no items match|0 items/i);
    this.addToCartButtons = page.getByRole('button', { name: /add to cart/i }).or(page.locator('button[title*="Add to cart"], button:has-text("Add to cart")'));
  }

  async goto() {
    await this.navigate('/');
    await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
  }

  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchInput.press('Enter');
  }

  async addFirstProductToCart() {
    const addBtn = this.page.getByRole('button', { name: /add to cart/i }).or(this.page.locator('button[title*="Add to cart"], button:has-text("Add to cart")')).or(this.page.locator('[data-testid^="product-add-to-cart-"]')).first();
    await addBtn.click();
  }
}

module.exports = { ProductsPage };
