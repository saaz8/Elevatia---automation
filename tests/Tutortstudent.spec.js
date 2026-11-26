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

const studentCheckboxes = tutorLoggedInPage.getByRole('checkbox');

const studentCount = await studentCheckboxes.count();

if (studentCount === 0) {
    throw new Error('No students available to select');
}

const studentIndex = Math.floor(Math.random() * studentCount);

const selectedStudent = studentCheckboxes.nth(studentIndex);

await expect(selectedStudent).toBeVisible();

await selectedStudent.check();

await expect(selectedStudent).toBeChecked();

console.log('Selected student number:', studentIndex + 1);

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
    'Newton Laws of Motion',
    'Force and Motion',
    'Work and Energy',
    'Ohms Law',
    'Electricity and Magnetism'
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

console.log('ELVA question added to assignment.');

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



const tasksLink = tutorLoggedInPage.getByRole('link', { name: 'Tasks' });

    await expect(tasksLink).toBeVisible();
    await tasksLink.click();
await tutorLoggedInPage.pause();
console.log('Student logged in successfully.');



// ==========================================
// 23. SAVE ASSIGNMENT TITLE TO JSON
// ==========================================
console.log('Saved assignment title:', assignmentTitle);
    }
    );
