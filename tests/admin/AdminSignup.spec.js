require('dotenv').config();
const { test, expect } = require('@playwright/test');

test('Admin can access login', async ({ page }) => {
  await page.goto('https://dev-frontend.elevatia.ai/login');

  await page.getByRole('textbox', {
    name: 'Email or Username'
  }).fill(process.env.ADMIN_EMAIL);

  await page.getByRole('textbox', {
    name: 'Password'
  }).fill(process.env.ADMIN_PASSWORD);

  // Click Sign In
  await page.getByRole('button', {
    name: 'Sign In'
  }).click();

  // Verify Admin dashboard
  await expect(page).toHaveURL(/\/admin\/dashboard/);
  await page.waitForTimeout(3000);
});
