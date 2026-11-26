const { BasePage } = require('./BasePage');

class CartCheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    // User-facing semantic and role-based locators with fallback
    this.cartButton = page.getByRole('button', { name: /cart/i }).or(page.locator('[data-testid="nav-cart"]')).first();
    this.proceedCheckoutBtn = page.getByRole('button', { name: /proceed to checkout/i }).or(page.locator('[data-testid="cart-checkout-button"]')).first();
    this.presetAddressBtn = page.getByRole('button', { name: /Gachibowli/i }).or(page.getByText(/Gachibowli/i)).or(page.locator('[data-testid="checkout-preset-gachibowli"]')).first();
    this.addressNextBtn = page.getByRole('button', { name: /continue to shipping method/i }).or(page.locator('[data-testid="checkout-address-next-button"]')).first();
    this.shippingNextBtn = page.getByRole('button', { name: /continue to payment/i }).or(page.locator('[data-testid="checkout-shipping-next-button"]')).first();
    this.paymentCodBtn = page.getByRole('button', { name: /cash on delivery/i }).or(page.getByText(/cash on delivery/i)).or(page.locator('[data-testid="checkout-payment-method-cod"]')).first();
    this.paymentNextBtn = page.getByRole('button', { name: /proceed to otp gate/i }).or(page.locator('[data-testid="checkout-payment-next-button"]')).first();
    this.otpInput = page.getByPlaceholder(/••••••/i).or(page.locator('input[inputmode="numeric"]')).or(page.locator('[data-testid="checkout-otp-input"]')).first();
    this.placeOrderBtn = page.getByRole('button', { name: /verify otp & authorize/i }).or(page.locator('[data-testid="checkout-place-order-button"]')).first();
    this.orderConfirmationHeading = page.getByRole('heading', { name: /Order Placed Successfully!/i });

    // Shipping form inputs
    this.streetInput = page.getByPlaceholder(/street name/i).or(page.locator('[data-testid="checkout-street"]')).first();
    this.cityInput = page.getByPlaceholder(/city/i).or(page.locator('[data-testid="checkout-city"]')).first();
    this.postalInput = page.getByPlaceholder(/pin|zip/i).or(page.locator('[data-testid="checkout-postalcode"]')).first();
    this.phoneInput = page.getByPlaceholder(/phone|mobile|\+91/i).or(page.locator('[data-testid="checkout-phone"]')).first();
  }

  async gotoCart() {
    await this.cartButton.click();
    await this.proceedCheckoutBtn.waitFor({ state: 'visible', timeout: 8000 });
  }

  async proceedToCheckout() {
    await this.proceedCheckoutBtn.click();
  }

  async completeCheckoutFlowWithPreset() {
    // Step 1: Address preset
    await this.presetAddressBtn.waitFor({ state: 'visible', timeout: 6000 });
    await this.presetAddressBtn.click();
    await this.addressNextBtn.click();

    // Step 2: Shipping
    await this.shippingNextBtn.waitFor({ state: 'visible', timeout: 6000 });
    await this.shippingNextBtn.click();

    // Step 3: Payment (COD)
    await this.paymentCodBtn.waitFor({ state: 'visible', timeout: 6000 });
    await this.paymentCodBtn.click();
    await this.paymentNextBtn.click();

    // Step 4: OTP Gate
    await this.otpInput.waitFor({ state: 'visible', timeout: 6000 });
    await this.otpInput.fill('123456');
    await this.placeOrderBtn.click();
  }
}

module.exports = { CartCheckoutPage };
