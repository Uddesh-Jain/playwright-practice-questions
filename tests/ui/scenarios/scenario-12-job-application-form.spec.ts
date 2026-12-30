/*
1. Multi-Step Form Navigation
Scenario: A job application form is split into 3 steps:

Step 1: Personal Info

Step 2: Education

Step 3: Work Experience

Your task:

Fill and navigate through each step using "Next" buttons.

Assert validation messages appear if any step is submitted incomplete.

On final step, click â€œSubmitâ€ and confirm a success modal appears.
*/

import { test, expect } from "@playwright/test"

test('job application form', async ({ page }) => {

    await page.goto('https://practice.expandtesting.com/form-validation')
    //Filling personal info
   // await page.locator("#firstName").fill("Applicant name")
 //   await page.locator('#name-input').fill('Applicant number')
   // await page.locator('[type="radio"][id=gender-radio-1]+ label').check()
    //await page.locator('#userNumber').fill('0123456789')
    
    await page.click('//button[normalize-space()="Register"]')
    await page.waitForTimeout(5000)
    
    expect(page.locator('[name="contactnumber"] + div')).toHaveText('Please provide your Contact number')
  //  expect(page.locator('.error_message')).toHaveText('')
    //Assert if any steps not filled
    
})

//Chatgpt code

test('Multi-Step Form Navigation - Job Application', async ({ page }) => {
  // Navigate to the job application form
  await page.goto('https://example.com/job-application');

  // ----------- Step 1: Personal Info -----------
  // Try clicking Next without filling anything
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.locator('.error-message')).toHaveText(/required/i);

  // Fill required fields
  await page.getByLabel('First Name').fill('John');
  await page.getByLabel('Last Name').fill('Doe');
  await page.getByLabel('Email').fill('john.doe@example.com');

  // Click Next
  await page.getByRole('button', { name: 'Next' }).click();

  // ----------- Step 2: Education -----------
  // Try clicking Next without filling
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.locator('.error-message')).toHaveText(/required/i);

  // Fill required fields
  await page.getByLabel('Highest Qualification').selectOption('Bachelor');
  await page.getByLabel('University Name').fill('ABC University');

  // Click Next
  await page.getByRole('button', { name: 'Next' }).click();

  // ----------- Step 3: Work Experience -----------
  // Try clicking Submit without filling
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('.error-message')).toHaveText(/required/i);

  // Fill required fields
  await page.getByLabel('Company Name').fill('XYZ Corp');
  await page.getByLabel('Years of Experience').fill('5');

  // Click Submit
  await page.getByRole('button', { name: 'Submit' }).click();

  // ----------- Success Modal -----------
  await expect(page.locator('[data-testid="success-modal"]')).toBeVisible();
  await expect(page.locator('[data-testid="success-modal"]')).toContainText('Application Submitted Successfully');
});
