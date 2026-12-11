const { faker } = require('@faker-js/faker');
const { test, expect } = require('./fixtures');
faker
test('Student can submit work for an existing weekly goal', async ({ loggedInPage }) => {

    // 1. Open login page
    await loggedInPage.goto('https://dev-frontend.elevatia.ai/login');

    // 2. Login
    await loggedInPage.getByRole('textbox', {
        name: 'Email or Username'
    }).fill('student05@yopmail.com');

    await loggedInPage.getByRole('textbox', {
        name: 'Password'
    }).fill('SecurePass123!');

    await loggedInPage.getByRole('button', {
        name: 'Sign In'
    }).click();

    // 3. Verify dashboard
    await expect(loggedInPage).toHaveURL(/dashboard/i);

    // 4. Navigate to Goals
    const goalsLink = loggedInPage.getByRole('link', {
        name: 'Goals'
    });

    await expect(goalsLink).toBeVisible();
    await goalsLink.click();

    await expect(loggedInPage).toHaveURL(/\/student\/goals/);

    // 5. Check for existing weekly goal
    const existingGoal = loggedInPage.getByText(
        'what are number systems',
        { exact: true }
    );

    if (await existingGoal.count() === 0) {

        console.log('Weekly goal not found. Opening creation dialog.');

        // 6. Open goal creation dialog
        await loggedInPage.getByRole('button', {
            name: 'Set New Weekly Goal'
        }).click();

        // 7. Select subject dynamically
        // Select Physics from subject dropdown
const subjectDropdown = loggedInPage.getByRole('combobox', {
    name: 'Select a subject'
});

await expect(subjectDropdown).toBeVisible();
await subjectDropdown.click();

// Select Physics
await loggedInPage.getByRole('option', {
    name: 'Physics',
    exact: true
}).click();

console.log('Physics selected successfully.');

// Generate dynamic goal title

// Enter goal title
// Generate dynamic Physics goal title using Faker
const goalTitle = `Physics ${faker.lorem.words(4)}`;

// Enter goal title
await loggedInPage.getByRole('textbox', {
    name: 'e.g. Master Calculus Integration'
}).fill(goalTitle);

console.log('Generated Goal Title:', goalTitle);
await loggedInPage.getByRole('button', { name: 'Create Goal' }).click();
        // Pause to inspect the next step
        await loggedInPage.pause();

    } else {
        // 9. Verify existing goal
        await expect(existingGoal).toBeVisible();

        console.log('Existing weekly goal found.');
    }
});