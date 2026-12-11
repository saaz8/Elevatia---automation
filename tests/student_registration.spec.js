
const { test, expect } = require('@playwright/test');
test.setTimeout(60000);
const { faker } = require('@faker-js/faker');

test('Student Registration', async ({ browser }) => {

    // Create student browser session
    const studentContext = await browser.newContext();
    const studentPage = await studentContext.newPage();

    console.log('Opening registration page...');

    // Generate dynamic registration data

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const username = faker.internet.username({
    firstName,
    lastName
}).slice(0, 8).toLowerCase() + Math.floor(Math.random() * 100);
    const email = `student${Date.now()}@mailinator.com`;
console.log('Registration email:', email);
    const dob = '2005-05-15';
    const password = 'Test@12345';

    // Open registration page
    await studentPage.goto('https://dev-frontend.elevatia.ai/register/student');

    // Verify Join As Student button
    await expect(
    studentPage.getByRole('heading', {
        name: 'Student Registration'
    })
).toBeVisible();


    await studentPage.getByRole('textbox', {
        name: 'First Name'
    }).fill(firstName);

await studentPage.getByRole('textbox', {
    name: 'Last Name'
}).fill(lastName);

await studentPage.getByRole('textbox', {
    name: 'Username'
}).fill(username);

await studentPage.getByRole('textbox', {
    name: 'Email Address'
}).fill(email);

await studentPage.locator('input[type="date"]').fill(dob);

const passwordFields = studentPage.locator('input[type="password"]');
await passwordFields.nth(0).fill(password);
await passwordFields.nth(1).fill(password);
const nextButton = studentPage.getByRole('button', { name: 'Next' });
await nextButton.click();

const mailinatorPage = await studentContext.newPage();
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
        const verificationPage = await studentContext.newPage();

await verificationPage.goto(verificationUrl);
await verificationPage.waitForLoadState('domcontentloaded');

// Verify email
await expect(
    verificationPage.getByText('Account Verified!')
).toBeVisible({ timeout: 15000 });

console.log('Email verification successful.');

// Click Continue Registration only once
const continueButton = verificationPage.getByRole('button', {
    name: 'Continue Registration'
});

await expect(continueButton).toBeVisible();
await continueButton.click();

console.log('Continue Registration clicked.');

// Wait for Grade & Subjects step
const gradeDropdown = verificationPage.getByRole('combobox', {
    name: 'Select Grade'
});

await expect(gradeDropdown).toBeVisible();

// Open dropdown
await gradeDropdown.click();

console.log('Grade dropdown opened.');

// Select Grade 2
const gradeOption = verificationPage
    .getByRole('listbox')
    .getByRole('option', {
        name: 'Grade 2',
        exact: true
    });

await expect(gradeOption).toBeVisible({
    timeout: 10000
});

await gradeOption.click();

console.log('Grade 2 option clicked.');

// Verify selected value using its updated accessible name
await expect(
    verificationPage.getByRole('combobox', {
        name: 'Grade 2'
    })
).toBeVisible();
await verificationPage.getByRole('textbox', { name: 'Your School name' }).fill('Test School');
await verificationPage.getByRole('checkbox', {
    name: 'Mathematics',
    exact: true
}).check();

const sessionDropdown = verificationPage.getByRole('combobox', {
    name: 'Select Session Type'
});

// Open dropdown
await sessionDropdown.click();

console.log('Session Type dropdown opened.');

// Select Online
const onlineOption = verificationPage.getByRole('option', {
    name: 'Online',
    exact: true
});

await expect(onlineOption).toBeVisible({
    timeout: 10000
});

await onlineOption.click();

console.log('Online session type selected.');

// Verify selection
await expect(
    verificationPage.getByRole('combobox', {
        name: 'Online'
    })
).toBeVisible();

console.log('Online selection verified.');

const studentRegistrationButton = verificationPage.getByRole('button', {
    name: 'Next',
    exact: true
});
await studentRegistrationButton.click();
const studentcontinue = verificationPage.getByRole('button', {
    name: 'Continue to payment'
});

await expect(studentcontinue).toBeVisible();
await expect(studentcontinue).toBeEnabled();

// Click only once
await studentcontinue.click();

console.log('Continue to payment clicked.');

// Wait for Stripe Checkout
await expect.poll(
    () => studentContext.pages().some(page =>
        page.url().includes('checkout.stripe.com')
    ),
    { timeout: 30000 }
).toBe(true);

// Get Stripe page
const stripePages = studentContext.pages().find(page =>
    page.url().includes('checkout.stripe.com')
);

if (!stripePages) {
    throw new Error('Stripe Checkout page not found.');
}

await stripePages.waitForLoadState('domcontentloaded');

console.log('Stripe Checkout opened:', stripePages.url());

console.log('Continue to payment clicked.');

// 2. Wait for Stripe Checkout
await expect.poll(
    () => studentContext.pages().some(page =>
        page.url().includes('checkout.stripe.com')
    ),
    { timeout: 30000 }
).toBe(true);

// 3. Get Stripe page
const stripePage = studentContext.pages().find(page =>
    page.url().includes('checkout.stripe.com')
);

if (!stripePage) {
    throw new Error('Stripe Checkout page not found.');
}

await stripePage.waitForLoadState('domcontentloaded');

console.log('Stripe Checkout opened:', stripePage.url());

// 4. Inspect Stripe frames
console.log('Inspecting Stripe frames...');

for (const [index, frame] of stripePage.frames().entries()) {
    console.log(`Frame ${index}`);
    console.log('Name:', frame.name());
    console.log('URL:', frame.url());

    console.log(
        'Card number visible:',
        await frame.getByRole('textbox', {
            name: 'Card number'
        }).isVisible().catch(() => false)
    );
}

// 5. Wait for the card number field
await expect.poll(
    async () => {
        for (const frame of stripePage.frames()) {
            const cardField = frame.getByRole('textbox', {
                name: 'Card number'
            });

            if (await cardField.isVisible().catch(() => false)) {
                return true;
            }
        }

        return false;
    },
    { timeout: 30000 }
).toBe(true);

// 6. Identify the card number frame
let cardFrame;

for (const frame of stripePage.frames()) {
    const cardField = frame.getByRole('textbox', {
        name: 'Card number'
    });

    if (await cardField.isVisible().catch(() => false)) {
        cardFrame = frame;
        break;
    }
}

if (!cardFrame) {
    throw new Error('Stripe card number field not found.');
}

// 7. Enter test card number
await cardFrame.getByRole('textbox', {
    name: 'Card number'
}).fill('4242424242424242');

await cardFrame.getByRole('textbox', {
    name: 'Expiration (MM/YY)'
}).fill('12/30');

await cardFrame.getByRole('textbox', {
    name: 'Security code'
}).fill('123');
 
await cardFrame.getByRole('textbox', {
    name: 'Name on card'
}).fill('Test User');
 
const submitButton = cardFrame.getByTestId(
    'payment-form-submit-button'
);

await expect(submitButton).toBeVisible();
await expect(submitButton).toBeEnabled();

await submitButton.click();

console.log('Stripe payment submitted.');

await stripePages.pause();
console.log('Test card number entered.');
});


