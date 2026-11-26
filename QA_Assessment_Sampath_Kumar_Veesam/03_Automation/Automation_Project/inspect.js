const { chromium, devices } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ ...devices['Pixel 5'] });
  const page = await context.newPage();
  
  await page.goto('https://samecommers.netlify.app', { waitUntil: 'networkidle' });

  // Open sign in
  await page.locator('[data-testid="nav-signin"]').click();
  await page.waitForTimeout(500);

  // Fill credentials and click submit
  await page.locator('[data-testid="login-email-input"]').fill('customer@practicesoftwaretesting.com');
  await page.locator('[data-testid="login-password-input"]').fill('User01');
  await page.locator('[data-testid="login-submit-button"]').click();
  await page.waitForTimeout(2000);

  const btns = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button')).map(b => ({
      text: b.innerText.trim(),
      datatestid: b.getAttribute('data-testid'),
      visible: b.offsetWidth > 0 && b.offsetHeight > 0
    })).filter(b => b.visible && (b.text.includes('Sign') || b.text.includes('Jane') || b.datatestid?.includes('user') || b.datatestid?.includes('nav') || b.datatestid?.includes('profile')));
  });
  console.log('Mobile post-login visible buttons:', btns);

  const token = await page.evaluate(() => localStorage.getItem('shopsphere_auth_token'));
  console.log('Mobile token:', token ? 'Token exists' : 'No token');

  await browser.close();
})();
