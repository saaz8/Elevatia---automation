
// const { test, expect } = require('./fixtures');

// test('Elevatia signup page', async ({ loggedInPage }) => {

//   // 1. Open Elevatia login page
//   await loggedInPage.goto('https://dev-frontend.elevatia.ai/login');

//   // 2. Verify login page heading
//   await expect(
//     loggedInPage.getByRole('heading', { name: 'Welcome Back' })
//   ).toBeVisible();

//   // 3. Verify signup text
//   await expect(
//     loggedInPage.getByText("Don't have an account?")
//   ).toBeVisible();

//   // 4. Locate Sign Up link
//   const signupLink = loggedInPage.getByText('Sign Up');

//   // 5. Verify Sign Up link is visible
//   await expect(signupLink).toBeVisible();

//   // 6. Click Sign Up link
//   await signupLink.click();
//   // 7. Verify navigation to registration page
//   await expect(loggedInPage).toHaveURL(/register/);

//   // 8. Pause browser to inspect registration page
//   await loggedInPage.pause();

// });

require('dotenv').config();

const { test, expect } = require('@playwright/test');
test('Student and Admin separate sessions', async ({ browser }) => {

    const studentContext = await browser.newContext();
    const adminContext = await browser.newContext();

    const studentPage = await studentContext.newPage();
    const adminPage = await adminContext.newPage();

    // Student login
    await studentPage.goto('https://dev-frontend.elevatia.ai/login');

    await studentPage.getByRole('textbox', {
        name: 'Email or Username'
    }).fill(process.env.STUDENT_EMAIL);

    await studentPage.getByRole('textbox', {
        name: 'Password'
    }).fill(process.env.STUDENT_PASSWORD);

    await studentPage.getByRole('button', {
        name: 'Sign In'
    }).click();

    await adminPage.goto('https://dev-frontend.elevatia.ai/login');

    await adminPage.getByRole('textbox', {
        name: 'Email or Username'
    }).fill(process.env.ADMIN_EMAIL);

    await adminPage.getByRole('textbox', {
        name: 'Password'
    }).fill(process.env.ADMIN_PASSWORD);

    await adminPage.getByRole('button', {
        name: 'Sign In'
    }).click();

    await expect(studentPage).toHaveURL(/student\/dashboard/);
    await expect(adminPage).toHaveURL(/admin\/dashboard/);

    await studentContext.close();
    await adminContext.close();
    await studentPage.pause(5000);
});