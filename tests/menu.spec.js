
const { test, expect } = require('./fixtures');

// HOOK: Runs before every test
test.beforeEach(async ({ loggedInPage  }) => {

  // 1. Open Elevatia login page
  await loggedInPage.goto('https://dev-frontend.elevatia.ai/login');

  // 2. Enter email
  await loggedInPage.getByRole('textbox', {
    name: 'Email or Username'
  }).fill('student05@yopmail.com');

  // 3. Enter password
  await loggedInPage.getByRole('textbox', {
    name: 'Password'
  }).fill('SecurePass123!');

  // 4. Click Sign In
  await loggedInPage.getByRole('button', {
    name: 'Sign In'
  }).click();

  // 5. Verify successful login
  await expect(loggedInPage).toHaveURL(/dashboard/i);

});

// TEST 1: Verify dashboard
test('Student dashboard is displayed', async ({ loggedInPage }) => {

//   await expect(
//     loggedInPage.getByText('Student Portal')
//   ).toBeVisible();

//   await expect(
//     loggedInPage.getByText('Upcoming Assignments')
//   ).toBeVisible();
//   await expect(
//     loggedInPage.getByText('Upcoming Sessions')
//   ).toBeVisible();

 });

// TEST 2: Verify navigation menu
test('Student can collapse navigation menu', async ({ loggedInPage }) => {

  // 1. Locate navigation menu button
  const menuButton = loggedInPage.getByRole('button', {
    name: 'Collapse navigation menu'
  });

  // 2. Verify button is visible
  await expect(menuButton).toBeVisible();

  // 3. Click collapse button
  await menuButton.click();

  // 4. Inspect collapsed navigation
  await loggedInPage.pause();

});

// HOOK: Runs after every test
test.afterEach(async ({ loggedInPage }, testInfo) => {

  console.log(`Test completed: ${testInfo.title}`);
  console.log(`Test status: ${testInfo.status}`);

});
