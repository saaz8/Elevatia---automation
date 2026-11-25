const { test, expect } = require('./fixtures');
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


    // ==========================================
    // 10. CHECK SCHEDULING CONFLICT
    // ==========================================

    const conflictMessage = tutorLoggedInPage.getByText(
        /conflict|overlap|already booked|already scheduled/i
    );
     
    let hasConflict = false;

    try {
        await conflictMessage.waitFor({
            state: 'visible',
            timeout: 5000
        });

        hasConflict = true;

    } catch (error) {

        if (error.name === 'TimeoutError') {
            hasConflict = false;
        } else {
            throw error;
        }
    }


    // ==========================================
    // 11. IF CONFLICT, CREATE ASSIGNMENT
    // ==========================================

    if (hasConflict) {

        console.log('Scheduling conflict detected. Opening Assignments.');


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
    tutorLoggedInPage.getByRole('status')
).toContainText('Assignment created', {
    timeout: 15000
});

console.log('Assignment created successfully.');

// ==========================================
// 23. SAVE ASSIGNMENT TITLE TO JSON
// ==========================================

const assignmentDataPath = path.join(
    process.cwd(),
    'test-results',
    'created-assignment.json'
);

fs.mkdirSync(path.dirname(assignmentDataPath), {
    recursive: true
});

fs.writeFileSync(
    assignmentDataPath,
    JSON.stringify({
        title: assignmentTitle
    }, null, 2)
);

console.log('Saved assignment title:', assignmentTitle);
    }
    });
