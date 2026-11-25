const { test, expect } = require('./fixtures');
test('Student can access Forgot Password page', async ({ loggedInPage  }) => {

  await loggedInPage.goto('https://dev-frontend.elevatia.ai/login');

  await expect(
    loggedInPage.getByRole('heading', { name: 'Welcome Back' })
  ).toBeVisible();

  const forgotPasswordLink = loggedInPage.getByText('Forgot Password?');

  await expect(forgotPasswordLink).toBeVisible();

  await loggedInPage.waitForTimeout(2000);

  await forgotPasswordLink.click();

  await loggedInPage.waitForTimeout(2000);

  await loggedInPage.pause();

});

