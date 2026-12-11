
require('dotenv').config();
const { test, expect } = require('@playwright/test');
test.setTimeout(60000);
const { faker } = require('@faker-js/faker');

test('Tutor Registration', async ({ browser }) => {
    const tutorContext = await browser.newContext();
    const tutorPage = await tutorContext.newPage();

    try {
        console.log('Opening tutor registration page...');

        // Generate unique registration data
        const firstName = faker.person.firstName();
        const lastName = faker.person.lastName();

        const username =
            faker.string.alphanumeric(8).toLowerCase() +
            Date.now().toString().slice(-4);

        const email = `tutor${Date.now()}@mailinator.com`;
        const password = 'Test@12345';

        console.log('Registration email:', email);

        // 1. Open tutor registration
        await tutorPage.goto(
            'https://dev-frontend.elevatia.ai/register/tutor'
        );

        // 2. Fill basic information
        await tutorPage.getByRole('textbox', {
            name: 'First Name'
        }).fill(firstName);

        await tutorPage.getByRole('textbox', {
            name: 'Last Name'
        }).fill(lastName);

        await tutorPage.getByRole('textbox', {
            name: 'Username'
        }).fill(username);

        await tutorPage.getByRole('textbox', {
            name: 'Email Address'
        }).fill(email);

        await tutorPage.getByRole('textbox', {
            name: 'Address',
            exact: true
        }).fill('Rawalpindi, Pakistan');

        await tutorPage.getByRole('textbox', {
            name: 'Phone Number'
        }).fill('03001234567');

        const passwordFields = tutorPage.locator(
            'input[type="password"]'
        );

        await passwordFields.nth(0).fill(password);
        await passwordFields.nth(1).fill(password);

        // 3. Submit basic information
        await tutorPage.getByRole('button', {
            name: 'Next',
            exact: true
        }).click();

        await expect(
            tutorPage.getByRole('heading', {
                name: 'Verify your email'
            })
        ).toBeVisible();

        console.log('Registration submitted.');

        // 4. Open Mailinator
        const mailinatorPage = await tutorContext.newPage();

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
        const verificationPage = await tutorContext.newPage();

        await verificationPage.goto(verificationUrl);
        await verificationPage.waitForLoadState('domcontentloaded');

        await expect(
            verificationPage.getByText('Account Verified!')
        ).toBeVisible();

        console.log('Email verification successful.');

        // 8. Continue registration
        await verificationPage.getByRole('button', {
            name: 'Continue Registration'
        }).click();

        await expect(
            verificationPage.getByRole('heading', {
                name: 'Educational Background'
            })
        ).toBeVisible({ timeout: 15000 });

        console.log('Education step opened.');

        // 9. Select Highest Degree
        const degreeDropdown = verificationPage.getByRole(
            'combobox',
            { name: 'Highest Degree *' }
        );

        await degreeDropdown.click();

        console.log('Highest Degree dropdown opened.');

        const bachelorOption = verificationPage
            .getByRole('listbox')
            .getByRole('option', {
                name: 'bachelor',
                exact: true
            });

        await expect(bachelorOption).toBeVisible({
            timeout: 10000
        });

        await bachelorOption.click();

        console.log('Bachelor option clicked.');

        // Verify degree selection
        await expect(degreeDropdown).toContainText(/bachelor/i);

        // 10. Fill Education details
        console.log('Filling Education details...');

        await verificationPage.getByRole('textbox', {
            name: 'Field of Study *'
        }).fill('Computer Science');

        await verificationPage.getByRole('textbox', {
            name: 'Institution *'
        }).fill('Fauji Foundation University');

        await verificationPage.getByRole('textbox', {
            name: 'Graduation Year *'
        }).fill('2023');

        console.log('Education fields filled.');

        // 11. Select a random subject
        const selectedSubject = faker.helpers.arrayElement([
            'Physics',
            'Mathematics',
            'Computer Science',
            'Chemistry'
        ]);

        await verificationPage.getByRole('checkbox', {
            name: selectedSubject,
            exact: true
        }).check();

        await expect(
            verificationPage.getByRole('checkbox', {
                name: selectedSubject,
                exact: true
            })
        ).toBeChecked();

        console.log(`Subject selected: ${selectedSubject}`);
2
        // 12. Click Education Next
        const nextButton = verificationPage.getByRole('button', {
    name: 'Next',
    exact: true
});

await nextButton.click();
await verificationPage.getByRole('textbox', {
    name: 'Years of Teaching Experience *'
}).fill('2');


await verificationPage.getByRole('textbox', {
    name: 'Previous Teaching Roles *'
}).fill('Mathematics and Science Teacher');

// Teaching Methodology
await verificationPage.getByRole('textbox', {
    name: 'Teaching Methodology *'
}).fill(
    'I use interactive lessons, practical examples, regular assessments, and personalized learning activities.'
);

// Verify Session Types section
await expect(
    verificationPage.getByRole('heading', {
        name: 'Session Types You Offer * ('
    })
).toBeVisible();

// Select Online
await verificationPage.getByRole('checkbox', {
    name: 'Online',
    exact: true
}).check();

// Hourly Rate
await verificationPage.getByRole('textbox', {
    name: 'Hourly Rate (€) *' 
}).fill('20');

// Weekly Availability
await verificationPage.getByRole('textbox', {
    name: 'Weekly Availability (hours) *'
}).fill('20');
 const educationNextButton = verificationPage.getByRole('button', {
    name: 'Next',
    exact: true
});

await educationNextButton.click();
console.log('Experience details filled successfully.');
        // Keep browser open for visual inspection
        await verificationPage.pause();
    } finally {
        await tutorContext.close();
    }
});
