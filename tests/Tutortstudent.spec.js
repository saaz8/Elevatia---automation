const { test, expect } = require('./fixtures');
 test.setTimeout(120000);
const fs = require('node:fs');
const path = require('node:path');


test('Tutor can schedule session or create assignment on conflict', async ({ tutorLoggedInPage , browser }) => {

    // ==========================================
    // 1. VERIFY TUTOR DASHBOARD
    // ==========================================

    await expect(tutorLoggedInPage).toHaveURL(/\/tutor\/dashboard/);

    await expect(
        tutorLoggedInPage.getByRole('heading', {
            name: 'Upcoming Sessions'
        })
    ).toBeVisible();
  await tutorLoggedInPage.waitForTimeout(2000);
    // ==========================================
    // 2. OPEN STUDENTS SECTION
    // ==========================================

    const studentsLink = tutorLoggedInPage.getByRole('link', {
        name: 'Students',
        exact: true
    });
     
    await expect(studentsLink).toBeVisible();
    await studentsLink.click();
      
    await expect(tutorLoggedInPage).toHaveURL(/\/tutor\/students/);

    await expect(
        tutorLoggedInPage.getByRole('heading', {
            name: 'Students'
        })
    ).toBeVisible();
  await tutorLoggedInPage.waitForTimeout(2000);

    // ==========================================
    // 3. OPEN SCHEDULE SESSION
    // ==========================================
    
    const scheduleSessionButton = tutorLoggedInPage.getByRole('button', {
        name: 'Schedule Session'
    }).first();

    await expect(scheduleSessionButton).toBeVisible();
    await scheduleSessionButton.click();


    // ==========================================
    // 4. SELECT SESSION DURATION
    // ==========================================

    const minutesCombobox = tutorLoggedInPage.getByRole('combobox', {
        name: 'minutes'
    });

    await minutesCombobox.click();

    const minutesOption = tutorLoggedInPage.getByRole('option', {
        name: '60 minutes'
    });
     
    await expect(minutesOption).toBeVisible();
    await minutesOption.click();


    // ==========================================
    // 5. SELECT SESSION SUBJECT
    // ==========================================

    const subjectCombobox = tutorLoggedInPage.getByRole('combobox', {
        name: 'subject'
    });

    await subjectCombobox.click();

    const subjectOption = tutorLoggedInPage.getByRole('option', {
        name: 'Physics'
    });

    await expect(subjectOption).toBeVisible();
    await subjectOption.click();


    // ==========================================
    // 6. GENERATE DYNAMIC DATE
    // ==========================================

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');

    const dynamicDate = `${year}-${month}-${day}`;

    const dateField = tutorLoggedInPage.locator('input[type="date"]');

    await dateField.fill(dynamicDate);

    console.log('Selected session date:', dynamicDate);


    // ==========================================
    // 7. GENERATE DYNAMIC TIME
    // ==========================================

    const sessionTime = new Date();
    sessionTime.setHours(sessionTime.getHours() + 1);

    const hours = String(sessionTime.getHours()).padStart(2, '0');
    const timeMinutes = String(sessionTime.getMinutes()).padStart(2, '0');

    const dynamicTime = `${hours}:${timeMinutes}`;

    const timeField = tutorLoggedInPage.locator('input[type="time"]');

    await timeField.fill(dynamicTime);

    console.log('Selected session time:', dynamicTime);
     
     
    // ==========================================
    // 8. SELECT RANDOM SESSION TYPE
    // ==========================================

    const sessionTypes = ['Online', 'In-person', 'Hybrid'];

    const sessionTypeIndex = Math.floor(Math.random() * sessionTypes.length);

    const selectedSessionType = sessionTypes[sessionTypeIndex];
    
    const sessionTypeField = tutorLoggedInPage.getByRole('combobox').nth(2);

    await sessionTypeField.click();

    const sessionTypeOption = tutorLoggedInPage.getByRole('option', {
        name: selectedSessionType,
        exact: true
    });

    await expect(sessionTypeOption).toBeVisible();
    await sessionTypeOption.click();

    console.log('Selected session type:', selectedSessionType);


    // ==========================================
    // 9. SUBMIT SCHEDULE SESSION
    // ==========================================

    const scheduleSessionSubmitButton = tutorLoggedInPage.getByRole('button', {
        name: 'Schedule Session'
    });
await scheduleSessionSubmitButton.click();
    const conflictMessage = tutorLoggedInPage.getByText(
    /conflict|already booked|unavailable/i
);

const hasConflict = await conflictMessage
    .isVisible({ timeout: 5000 })
    .catch(() => false);

if (hasConflict) {
    console.log('Scheduling conflict detected.');
} else {
    console.log('Session scheduled successfully.');
}

// Both scenarios continue here
console.log('Proceeding to assignment creation...');

// Your existing assignment creation code
await tutorLoggedInPage.getByRole('link', {
    name: 'Assignments'
}).click();



        // Navigate to Assignments
const assignmentsLink = tutorLoggedInPage.getByRole('link', {
    name: 'Assignments',
    exact: true
});

await assignmentsLink.click();

await expect(tutorLoggedInPage).toHaveURL(/\/tutor\/assignments/);

console.log('Assignments page opened.');

// ==========================================
// 11. OPEN CREATE ASSIGNMENT
// ==========================================

const createAssignmentButton = tutorLoggedInPage.getByRole('button', {
    name: /create assignment/i
});

await expect(createAssignmentButton).toBeVisible();
await createAssignmentButton.click();

// ==========================================
// 12. ENTER ASSIGNMENT TITLE
// ==========================================

const assignmentTitle = `Physics Assignment ${Date.now()}`;

const titleField = tutorLoggedInPage.getByRole('textbox', {
    name: 'Title'
});

await titleField.fill(assignmentTitle);

console.log('Assignment title:', assignmentTitle);

// ==========================================
// 13. SELECT ASSIGNMENT SUBJECT
// ==========================================

const assignmentSubjectCombobox = tutorLoggedInPage.getByRole('combobox', {
    name: 'subject'
});

await assignmentSubjectCombobox.click();

const assignmentSubjectOption = tutorLoggedInPage.getByRole('option', {
    name: 'Physics'
});

await expect(assignmentSubjectOption).toBeVisible();
await assignmentSubjectOption.click();

// ==========================================
// 14. ENTER ASSIGNMENT DUE DATE
// ==========================================

const assignmentDateField = tutorLoggedInPage.locator('input[type="date"]');

// Reuse the date generated earlier
await assignmentDateField.fill(dynamicDate);

console.log('Assignment due date:', dynamicDate);

// ==========================================
// 15. GENERATE DYNAMIC XP
// ==========================================

const xpReward = Math.floor(Math.random() * 91) + 10;

const xpField = tutorLoggedInPage.getByRole('spinbutton', {
    name: 'e.g.'
});

await xpField.fill(String(xpReward));

await expect(xpField).toHaveValue(String(xpReward));

console.log('XP Reward:', xpReward);

// ==========================================
// 16. SELECT RANDOM STUDENT
// ==========================================

const studentCheckboxes = tutorLoggedInPage.getByRole('checkbox', {
    name: 'Test Test'
});
await studentCheckboxes.check();
await expect(studentCheckboxes).toBeChecked();

console.log('Selected student: Test Test');

// ==========================================
// 17. SELECT MCQ QUESTION TYPE
// ==========================================

const questionTypeField = tutorLoggedInPage.getByRole('combobox', {
    name: 'Multiple Choice (MCQ)'
});

await questionTypeField.click();

const questionTypeOption = tutorLoggedInPage.getByRole('option', {
    name: 'Multiple Choice (MCQ)',
    exact: true
});

await expect(questionTypeOption).toBeVisible();
await questionTypeOption.click();

console.log('Assignment question type: Multiple Choice (MCQ)');

// ==========================================
// 18. OPEN ELVA AI QUESTION GENERATOR
// ==========================================

const generateWithElvaButton = tutorLoggedInPage.getByRole('button', {
    name: 'Generate Questions With ELVA'
});

await expect(generateWithElvaButton).toBeVisible();
await generateWithElvaButton.click();

// ==========================================
// 19. GENERATE DYNAMIC PHYSICS PROMPT
// ==========================================

const topics = [
    'Newton Laws of Motion'
    // 'Force and Motion',
    // 'Work and Energy',
    //'Ohms Law'
    // 'Electricity and Magnetism'
];

// Generate random index
const randomIndex = Math.floor(Math.random() * topics.length);

// Select random topic
const selectedTopic = topics[randomIndex];

// Request one question
const dynamicQuestion =
    `Create 1 multiple choice question about ${selectedTopic}.
    Include 4 options and one correct answer.`;

const promptField = tutorLoggedInPage.getByPlaceholder(
    /Create a calculus question about derivatives/
);

await expect(promptField).toBeVisible();

await promptField.fill(dynamicQuestion);

console.log('Selected Physics topic:', selectedTopic);
console.log('ELVA prompt:', dynamicQuestion);

// ==========================================
// 20. GENERATE MCQ USING ELVA
// ==========================================

const generateQuestionsButton = tutorLoggedInPage.getByRole('button', {
    name: 'Generate Questions',
    exact: true
});

await expect(generateQuestionsButton).toBeVisible();
await expect(generateQuestionsButton).toBeEnabled();

await generateQuestionsButton.click();

// Wait for generated question
const useQuestionButton = tutorLoggedInPage.getByRole('button', {
    name: 'Use 1 Question'
});

await expect(useQuestionButton).toBeVisible({
    timeout: 60000
});

await useQuestionButton.click();

const options = [];

for (let i = 0; i < 4; i++) {
    const optionField = tutorLoggedInPage.locator(
        `[name="questions.1.options.${i}"]`
    );

    options.push(await optionField.inputValue());
}

// Identify the option marked as correct by ELVA
let correctAnswer = null;

for (let i = 1; i <= 4; i++) {

    const correctRadio = tutorLoggedInPage.getByRole('radio', {
        name: `Option ${i} is correct`,
        exact: true
    }).nth(1);

    if (await correctRadio.isChecked()) {
        correctAnswer = options[i - 1];
        break;
    }
}

if (!correctAnswer) {
    throw new Error('ELVA did not mark a correct answer!');
}

console.log('Correct answer:', correctAnswer);


console.log('ELVA question added to assignment.');


const tutorOptions = [];

for (let i = 0; i < 4; i++) {
    const field = tutorLoggedInPage.locator(
        `[name="questions.1.options.${i}"]`
    );

    tutorOptions.push(await field.inputValue());
}

// Find ELVA's correct option
let correctIndex = -1;

for (let i = 1; i <= 4; i++) {
    const correctRadio = tutorLoggedInPage.getByRole('radio', {
        name: `Option ${i} is correct`,
        exact: true
    }).nth(1);

    if (await correctRadio.isChecked()) {
        correctIndex = i - 1;
        break;
    }
}

if (correctIndex === -1) {
    throw new Error('ELVA did not mark a correct answer.');
}

const correctAnswers = tutorOptions[correctIndex];

console.log('ELVA correct answer:', correctAnswers);


// ==========================================
// REMOVE EMPTY DEFAULT QUESTION
// ==========================================

const removeQuestionButtons = tutorLoggedInPage.getByRole('button', {
    name: 'Remove question'
});

// Verify that two questions exist
await expect(removeQuestionButtons).toHaveCount(2);

// Remove the first empty question
await removeQuestionButtons.first().click();

console.log('Removed the empty default question.');

// Verify only one question remains
const remainingQuestionField = tutorLoggedInPage.getByPlaceholder(
    'Enter your question here...'
);

await expect(remainingQuestionField).toHaveCount(1);

await expect(remainingQuestionField).not.toBeEmpty();

console.log('Only the ELVA-generated question remains.');
// ==========================================
// 21. CREATE ASSIGNMENT
// ==========================================

const submitAssignmentButton = tutorLoggedInPage.getByRole('button', {
    name: 'Create Assignment',
    exact: true
});

await expect(submitAssignmentButton).toBeVisible();
await expect(submitAssignmentButton).toBeEnabled();

await submitAssignmentButton.click();

console.log('Assignment submission clicked.');

// ==========================================
// 22. VERIFY ASSIGNMENT CREATION
// ==========================================

await expect(
    tutorLoggedInPage.getByText('Assignment created', {
        exact: true
    })
).toBeVisible({ timeout: 15000 });

console.log('Assignment created successfully.');
console.log('Assignment created successfully.');




await tutorLoggedInPage.getByRole('button', {
    name: 'Account'
}).click();

// Inspect the dropdown if your logout locator is different
await tutorLoggedInPage.getByText('Logout', {
    exact: true
}).click();

await tutorLoggedInPage.waitForURL('**/login');

console.log('Tutor logged out successfully.');

// 3. Student Login
console.log('Logging in as Student...');

await tutorLoggedInPage.getByRole('textbox', {
    name: 'Email or Username'
}).fill(process.env.STUDENT_EMAIL);

await tutorLoggedInPage.getByRole('textbox', {
    name: 'Password'
}).fill(process.env.STUDENT_PASSWORD);

await tutorLoggedInPage.getByRole('button', {
    name: /sign in|login/i
}).click();

await tutorLoggedInPage.waitForURL('**/student/**');


const tasksLink = tutorLoggedInPage.getByRole('link', {
    name: 'Tasks'
});

await expect(tasksLink).toBeVisible();
await tasksLink.click();

// ==========================================
// OPEN ASSIGNMENT
// ==========================================

const viewDetailsButtons = tutorLoggedInPage.getByRole('button', {
    name: 'View Details',
    exact: true
});

await expect(viewDetailsButtons.last()).toBeVisible();
await viewDetailsButtons.last().click();

console.log('Assignment details opened.');

// ==========================================
// READ QUESTION AND OPTIONS
// ==========================================

const questionLocator = tutorLoggedInPage
    .locator('main')
    .locator('p')
    .filter({ hasText: /\?$/ })
    .last();

await expect(questionLocator).toBeVisible();

const questionTexts = await questionLocator.innerText();

console.log('Student question:', questionTexts);

await expect(questionLocator).toBeVisible();

const questionText = await questionLocator.innerText();

console.log('Student question:', questionText);

// Locate the four MCQ radio buttons
const radioButtons = tutorLoggedInPage.getByRole('radio');

await expect(radioButtons).toHaveCount(4);

// Read the text associated with each radio button
const option = [];

for (let i = 0; i < 4; i++) {
    const optionText = await radioButtons.nth(i)
        .locator('..')
        .innerText();

    option.push(optionText.trim());
}

console.log('Student options:', option);

// ==========================================
// DETERMINE ANSWER
// ==========================================

const normalize = text =>
    text.toLowerCase().replace(/[^a-z0-9]/g, '');

const answerIndex = options.findIndex(option =>
    normalize(option) === normalize(correctAnswer)
);

if (answerIndex === -1) {
    throw new Error(
        `Correct answer not found. ELVA answer: ${correctAnswer}. Student options: ${options.join(' | ')}`
    );
}

const correctOptions = radioButtons.nth(answerIndex);

await correctOptions.check();
await expect(correctOptions).toBeChecked();

console.log('Student selected:', options[answerIndex]);

if (answerIndex === -1) {
    throw new Error('Could not determine the correct answer.');
}

// SELECT ANSWER
const correctOption = radioButtons.nth(answerIndex);

await correctOption.check();
await expect(correctOption).toBeChecked();

console.log('Student selected:', options[answerIndex]);

// ==========================================
// SUBMIT ASSIGNMENT
// ==========================================

const submitAssignmentButtons = tutorLoggedInPage.getByRole('button', {
    name: 'Submit Assignment',
    exact: true
});

await expect(submitAssignmentButtons).toBeEnabled();
await submitAssignmentButtons.click();





await tutorLoggedInPage.getByRole('button', {
    name: 'Account'
}).click();

// Inspect the dropdown if your logout locator is different
await tutorLoggedInPage.getByText('Logout', {
    exact: true
}).click();

await tutorLoggedInPage.waitForURL('**/login');

console.log('student logged out successfully.');

// 3. Student Login
console.log('Logging in as tutor...');

await tutorLoggedInPage.getByRole('textbox', {
    name: 'Email or Username'
}).fill(process.env.TUTOR_EMAIL);

await tutorLoggedInPage.getByRole('textbox', {
    name: 'Password'
}).fill(process.env.TUTOR_PASSWORD);

await tutorLoggedInPage.getByRole('button', {
    name: /sign in|login/i
}).click();

await tutorLoggedInPage.waitForURL('**/tutor/**');

 const tutorassignmentsLink = tutorLoggedInPage.getByRole('link', {
    name: 'Assignments',
    exact: true
});

await tutorassignmentsLink.click();

await expect(tutorLoggedInPage).toHaveURL(/\/tutor\/assignments/);


await tutorLoggedInPage.getByRole('button', { name: 'Review (1)' }).nth(1).click();

console.log('Assignments page opened.');


const feedbackTextbox = tutorLoggedInPage.getByRole('textbox', {
    name: 'What went well, and what to'
});
await feedbackTextbox.fill('The student completed the assignment successfully.');

const numberInput = tutorLoggedInPage.getByRole('spinbutton');

await numberInput.fill('18');

const saveReviewButton = tutorLoggedInPage.getByRole('button', {
    name: 'Save Review & Award XP'
});

await expect(saveReviewButton).toBeVisible();
await expect(saveReviewButton).toBeEnabled();

await saveReviewButton.click();
console.log('Submit Assignment button clicked.');

await tutorLoggedInPage.pause();

console.log('Assignment title:', assignmentTitle);
    }
    );
