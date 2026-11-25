require('dotenv').config();
const { test, expect } = require('./fixtures');

test('Student can answer and submit a Journey assignment', async ({ loggedInPage  }) => {

    // 1. Open login page
    // await loggedInPage.goto('https://dev-frontend.elevatia.ai/login');

    // // 2. Login
    // await loggedInPage.getByRole('textbox', {
    //     name: 'Email or Username'
    // }).fill('student05@yopmail.com');

    // await loggedInPage.getByRole('textbox', {
    //     name: 'Password'
    // }).fill('SecurePass123!');

    // await loggedInPage.getByRole('button', {
    //     name: 'Sign In'
    // }).click();

    // // 3. Verify dashboard
    // await expect(loggedInPage).toHaveURL(/dashboard/i);
const tasksLink = loggedInPage.getByRole('link', {
        name: 'Tasks'
    });
     
    await expect(tasksLink).toBeVisible();
    await tasksLink.click();

    const viewDetailsButton = loggedInPage.getByRole('button', {
        name: 'View Details'
    }).nth(1);
    
    await expect(viewDetailsButton).toBeVisible();
    await viewDetailsButton.click();
  
    const questionLocator = loggedInPage.getByText(
  'What is inheritance in the object oriented programming? Explain how it works',
  { exact: true }
);
await expect(questionLocator).toBeVisible();

const question = await questionLocator.innerText();

console.log('Assignment Question:', question);

const answers = {
  'What is inheritance in the context of programming?':
    'Inheritance is an OOP concept where one class acquires the properties and methods of another class.'
};

const answer = answers[question];

if (!answer) {
  throw new Error(`No answer found for: ${question}`);
}

const answerTextbox = loggedInPage.getByRole('textbox', {
  name: 'Type your answer here...'
});

await expect(answerTextbox).toBeVisible();
await answerTextbox.fill(answer);

await expect(answerTextbox).toHaveValue(answer);

const submitAssignmentButton = loggedInPage.getByRole('button', {
  name: 'Submit Assignment'
});

await expect(submitAssignmentButton).toBeVisible();
await submitAssignmentButton.click();
await loggedInPage.waitForTimeout(3000);
});