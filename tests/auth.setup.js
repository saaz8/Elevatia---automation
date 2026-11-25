
require('dotenv').config();

const { test: setup, expect } = require('@playwright/test');
const fs = require('fs');

const users = {
  student: {
    email: process.env.STUDENT_EMAIL,
    password: process.env.STUDENT_PASSWORD
  },
  tutor: {
    email: process.env.TUTOR_EMAIL,
    password: process.env.TUTOR_PASSWORD
  },
  parent: {
    email: process.env.PARENT_EMAIL,
    password: process.env.PARENT_PASSWORD
  },
  admin: {
    email: process.env.ADMIN_EMAIL,
    password: process.env.ADMIN_PASSWORD
  }
};

setup('Login all user roles', async ({ browser }) => {
  fs.mkdirSync('playwright/.auth', { recursive: true });

  for (const [role, user] of Object.entries(users)) {
    if (!user.email || !user.password) {
      throw new Error(`Missing credentials for ${role}`);
    }

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://dev-frontend.elevatia.ai/login');

    await page.getByRole('textbox', {
      name: 'Email or Username'
    }).fill(user.email);

    await page.getByRole('textbox', {
      name: 'Password'
    }).fill(user.password);

    await page.getByRole('button', {
      name: 'Sign In'
    }).click();

    await expect(page).toHaveURL(/dashboard/i);

    await context.storageState({
      path: `playwright/.auth/${role}.json`
    });

    await context.close();

    console.log(`${role} login successful`);
  }
});

