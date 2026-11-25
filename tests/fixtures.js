require('dotenv').config();

const { test: base, expect } = require('@playwright/test');

const test = base.extend({

    // Student login fixture
    loggedInPage: async ({ page }, use) => {

        await page.goto('https://dev-frontend.elevatia.ai/login');

        await page.getByRole('textbox', {
            name: 'Email or Username'
        }).fill(process.env.STUDENT_EMAIL);

        await page.getByRole('textbox', {
            name: 'Password'
        }).fill(process.env.STUDENT_PASSWORD);

        await page.getByRole('button', {
            name: 'Sign In'
        }).click();

        // Verify Student dashboard
        await expect(page).toHaveURL(/\/student\/dashboard/);

        await use(page);
    },

    // Tutor login fixture
    tutorLoggedInPage: async ({ page }, use) => {

        await page.goto('https://dev-frontend.elevatia.ai/login');

        await page.getByRole('textbox', {
            name: 'Email or Username'
        }).fill(process.env.TUTOR_EMAIL);

        await page.getByRole('textbox', {
            name: 'Password'
        }).fill(process.env.TUTOR_PASSWORD);

        await page.getByRole('button', {
            name: 'Sign In'
        }).click();

        // Verify Tutor dashboard
        await expect(page).toHaveURL(/\/tutor\/dashboard/);

        await use(page);
    }

});

module.exports = { test, expect };