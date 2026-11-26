const { test, expect } = require('../fixtures/testFixtures');

test.describe('Core Business End-to-End Flow', () => {
  test('AUTO-05: Complete E2E flow - Login -> Search -> Add to Cart -> Checkout -> Order Confirmation', async ({
    loginPage,
    productsPage,
    cartCheckoutPage,
    testData,
  }) => {
    const email = testData.validCustomer.email;
    const password = testData.validCustomer.password;

    // 1. Authenticate customer
    await loginPage.goto();
    await loginPage.login(email, password);
    await expect(loginPage.userMenuButton).toBeVisible({ timeout: 15000 });

    // 2. Search catalog
    await productsPage.goto();
    await productsPage.searchProduct(testData.searchKeywords.valid);
    await expect(productsPage.productCards.first()).toBeVisible({ timeout: 10000 });

    // 3. Add item to cart
    await productsPage.addFirstProductToCart();

    // 4. Open cart drawer & proceed to checkout
    await cartCheckoutPage.gotoCart();
    await cartCheckoutPage.proceedToCheckout();

    // 5. Complete multi-step checkout (Address -> Shipping -> COD -> OTP)
    await cartCheckoutPage.completeCheckoutFlowWithPreset();

    // 6. Verify order confirmation
    await expect(cartCheckoutPage.orderConfirmationHeading).toBeVisible({ timeout: 15000 });
  });
});
