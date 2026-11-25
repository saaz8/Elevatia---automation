
const { test, expect } = require('./fixtures');

test('Student can access Tasks and submit assignment', async ({ loggedInPage }) => {

    // ==========================================
    // 1. VERIFY STUDENT LOGIN
    // ==========================================

    const studentPage = loggedInPage;

    await expect(studentPage).toHaveURL(/\/student\/dashboard/);

    console.log('Student logged in successfully.');


    // ==========================================
    // 2. NAVIGATE TO TASKS
    // ==========================================

    const tasksLink = studentPage.getByRole('link', {
        name: 'Tasks',
        exact: true
    });

    await expect(tasksLink).toBeVisible();

    await tasksLink.click();

    // Verify Tasks page
    await expect(studentPage).toHaveURL(/tasks/i);

    await expect(
        studentPage.getByRole('heading', {
            name:'Assignments & Quiz'
        })
    ).toBeVisible();

    console.log('Student Tasks page opened.');


    // ==========================================
    // 3. INSPECT ASSIGNED TASKS
    // ==========================================

    // Print visible page content
    const taskContent = await studentPage.locator('body').innerText();

    console.log('Student Tasks:', taskContent);
// Locate the View Details button of the latest assignment
const viewDetailsButton = studentPage.getByRole('button', {
    name: 'View Details'
}).last();

// Verify and click
await expect(viewDetailsButton).toBeVisible();
await viewDetailsButton.click();

console.log('Assignment details opened.');

const answerOptions = studentPage.getByRole('radio');

// Select the third option
const thirdOption = answerOptions.nth(2);

await expect(thirdOption).toBeVisible();

await thirdOption.check();

// Verify selection
await expect(thirdOption).toBeChecked();

console.log('Third answer option selected.');
const submitAssignmentButton = studentPage.getByRole('button', { name: 'Submit Assignment' });
await expect(submitAssignmentButton).toBeVisible();
await submitAssignmentButton.click();

console.log('Assignment submitted successfully.');

    // Pause temporarily to inspect assignment
    if (!process.env.CI) {
        await studentPage.pause();
    }
});

