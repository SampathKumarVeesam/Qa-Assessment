/**
 * Reusable helper utilities for ShopSphere E2E automation.
 * Avoids static sleeps in favor of deterministic state/network checks.
 */
async function waitForApiReady(request, apiBaseUrl) {
  const response = await request.get(`${apiBaseUrl}/products`, { timeout: 40000 });
  return response.ok();
}

function generateUniqueEmail(prefix = 'qa.user') {
  const timestamp = Date.now();
  return `${prefix}.${timestamp}@example.com`;
}

module.exports = {
  waitForApiReady,
  generateUniqueEmail,
};
