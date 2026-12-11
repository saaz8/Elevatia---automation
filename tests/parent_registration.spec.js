const { test, expect } = require('@playwright/test');
test.setTimeout(60000);
const { faker } = require('@faker-js/faker');

test('Parent Registration', async ({ browser }) => {

    // Create parent browser session
    const parentContext = await browser.newContext();
    const parentPage = await parentContext.newPage();

    console.log('Opening registration page...');

    // Generate dynamic registration data

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const username = faker.internet.username({
    firstName,
    lastName
}).slice(0, 8).toLowerCase() + Math.floor(Math.random() * 100);
    const email = `parent${Date.now()}@mailinator.com`;
console.log('Registration email:', email);
    const dob = '2005-05-15';
    const password = 'Test@12345';

    // Open registration page
    await parentPage.goto('https://dev-frontend.elevatia.ai/register/parent');

    // Verify Join As Parent button
    await expect(
    parentPage.getByRole('heading', {
        name: 'Parent Registration'
    })
).toBeVisible();


    await parentPage.getByRole('textbox', {
        name: 'First Name'
    }).fill(firstName);

await parentPage.getByRole('textbox', {
    name: 'Last Name'
}).fill(lastName);

await parentPage.getByRole('textbox', {
    name: 'Username'
}).fill(username);

await parentPage.getByRole('textbox', {
            name: 'Address',
            exact: true
        }).fill('Rawalpindi, Pakistan');

await parentPage.getByRole('textbox', {
            name: 'Phone Number'
        }).fill('03001234567');


await parentPage.getByRole('textbox', {
    name: 'Email Address'
}).fill(email);


const passwordFields = parentPage.locator('input[type="password"]');
await passwordFields.nth(0).fill(password);
await passwordFields.nth(1).fill(password);
const submitButton = parentPage.getByRole('button', { name: 'submit' });
await submitButton.click();

await expect(
            parentPage.getByRole('heading', {
                name: 'Verify your email'
            })
        ).toBeVisible();

        console.log('Registration submitted.');

        // 4. Open Mailinator
        const mailinatorPage = await parentContext.newPage();

        await mailinatorPage.goto('https://www.mailinator.com/');

        const inboxName = email.split('@')[0];

        await mailinatorPage.getByRole('textbox', {
            name: 'Enter public inbox'
        }).fill(inboxName);

        await mailinatorPage.getByRole('button', {
            name: 'GO',
            exact: true
        }).click();

        console.log('Opened Mailinator inbox:', inboxName);

        // 5. Wait for verification email
        const emailRow = mailinatorPage.getByRole('cell', {
            name: 'support@kidsoftomorrow.academy'
        });

        await expect(emailRow).toBeVisible({
            timeout: 60000
        });

        await emailRow.click();

        // 6. Access email iframe
        const emailFrame = mailinatorPage
            .locator('iframe[name="html_msg_body"]')
            .contentFrame();

        const verifyLink = emailFrame.getByRole('link', {
            name: 'Verify Email Address →'
        });

        await expect(verifyLink).toBeVisible({
            timeout: 30000
        });

        const verificationUrl = await verifyLink.getAttribute('href');

        if (!verificationUrl) {
            throw new Error('Verification URL not found.');
        }

        // 7. Open verification link
        const verificationPage = await parentContext.newPage();

        await verificationPage.goto(verificationUrl);
        await verificationPage.waitForLoadState('domcontentloaded');

        await expect(
            verificationPage.getByText('Account Verified!')
        ).toBeVisible();

        console.log('Email verification successful.');


await parentPage.pause();
});
