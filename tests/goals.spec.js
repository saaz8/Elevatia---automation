
const { test, expect } = require('./fixtures');

test('Student can submit work for an existing weekly goal', async ({ loggedInPage  }) => {

  // 1. Open login page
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

  // 5. Verify dashboard
  await expect(loggedInPage).toHaveURL(/dashboard/i);

  // 6. Navigate to Goals
  const goalsLink = loggedInPage.getByRole('link', {
    name: 'Goals'
  });

  await expect(goalsLink).toBeVisible();
  await goalsLink.click();

  // 7. Verify Goals page
  await expect(loggedInPage).toHaveURL(/goals/i);

  /// 8. Verify the existing weekly goal
const existingGoal = loggedInPage.getByRole('heading', {
  name: 'what are number systems'
});

await expect(existingGoal).toBeVisible();

  // 9. Locate Submit Work button
  // const submitWorkButton = loggedInPage.getByRole('button', {
  //   name: 'Submit Work'
  // });

  // await expect(submitWorkButton).toBeVisible();

  // 10. Click Submit Work
  // await submitWorkButton.click();
  // 11. Locate Upload file button
  // const uploadFileButton = loggedInPage.getByRole('button', { name: 'Upload file' });
  // await expect(uploadFileButton).toBeVisible();
  // // 12. Click Upload file
  // await uploadFileButton.click();
  // 13. Pause to inspect submission page
const journeyLink = loggedInPage.getByRole('link', {
  name: 'Journey'
});

await expect(journeyLink).toBeVisible();
await journeyLink.click();

// Verify navigation
await expect(loggedInPage).toHaveURL(/\/student\/journey/);
  await loggedInPage.pause();

});
