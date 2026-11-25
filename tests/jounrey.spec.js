
const { test, expect } = require('./fixtures');

test('Student can access Journey', async ({ loggedInPage }) => {


  const journeyLink = loggedInPage.getByRole('link', {
    name: 'Journey'
  });

  await expect(journeyLink).toBeVisible();
  await journeyLink.click();
  await expect(loggedInPage).toHaveURL(/\/student\/journey/);

  await expect(
    loggedInPage.getByRole('heading', {
      name: 'Subject Learning Journey'
    })
  ).toBeVisible();
await loggedInPage.waitForTimeout(3000);
});
