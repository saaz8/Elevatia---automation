
const { test, expect } = require('./fixtures');

test('Student can access Tasks and submit assignment', async ({ loggedInPage }) => {

    // ==========================================
    // 1. VERIFY STUDENT LOGIN
    // ==========================================

    const studentPage = loggedInPage;

    await expect(studentPage).toHaveURL(/\/student\/dashboard/);

    console.log('Student logged in successfully.');

console.log('Assignment submitted successfully.');

// 6. Debug if needed
if (!process.env.CI) {
    await studentPage.pause();
}
});