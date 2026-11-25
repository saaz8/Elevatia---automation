
const { test, expect } = require('./fixtures');

test('Student can log in to Elevatia', async ({ loggedInPage  }) => {

  await loggedInPage.goto('https://dev-frontend.elevatia.ai/login');

  await expect(
    loggedInPage.getByRole('heading', { name: 'Welcome Back' })
  ).toBeVisible();

  await loggedInPage.getByRole('textbox', {
    name: 'Email or Username'
  }).fill('student05@yopmail.com');

  const passwordField = loggedInPage.getByRole('textbox', {
    name: 'Password'
  });

  await passwordField.fill('SecurePass123!');

  await expect(passwordField).toHaveAttribute('type', 'password');
  await loggedInPage.waitForTimeout(2000);

  await loggedInPage.getByRole('button', {
    name: 'Show password'
  }).click();


  await expect(passwordField).toHaveAttribute('type', 'text');
  await loggedInPage.waitForTimeout(2000);

  await loggedInPage.getByRole('button', {
    name: 'Hide password'
  }).click();

  await expect(passwordField).toHaveAttribute('type', 'password');
  await loggedInPage.waitForTimeout(2000);

  await loggedInPage.getByRole('button', {
    name: 'Sign In'
  }).click();

  await expect(loggedInPage).toHaveURL(/dashboard/i);

  await loggedInPage.pause();

});



