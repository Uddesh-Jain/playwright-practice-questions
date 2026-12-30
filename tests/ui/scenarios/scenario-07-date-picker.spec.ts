/*
Date Picker Interaction
Scenario: A booking page has a calendar input.

Tasks:

Click the date input.

Select a date 7 days from today.

Assert the date field shows the correct formatted value.
*/

import { test, expect } from "@playwright/test"

test('booking page has a calendar input', async ({ page }) => {
    await page.goto('https://demoqa.com/date-picker')

    // Step 1: Calculate the date 7 days from today
    const targetdate = new Date();
    targetdate.setDate(targetdate.getDate() + 7);

    const day = targetdate.getDay()
    const month = targetdate.getMonth()
    const year = targetdate.getFullYear()
    const formatteddate = `${day}/${month}/${year}`;

    // Step 2: Click the date input to open the date picker
    const dateInput = page.locator('[id="datePickerMonthYearInput"]'); // Replace with the actual input ID or selector
    await dateInput.click();

    // Step 3: Select the date (this depends on the calendar library used)
    // If the calendar has visible buttons or cells with the text of the day:
    const dayy = targetdate.getDate().toString();
    await page.locator('input', { hasText: dayy }).click();

    // Step 4: Assert the input field shows the selected date
    await expect(dateInput).toHaveValue(formatteddate);

})

//Chatgpt code

// import { test, expect } from '@playwright/test';
// import { format } from 'date-fns';

test('select a date 7 days from today in date picker', async ({ page }) => {
  await page.goto('https://yourwebsite.com/booking'); // Replace with actual URL

  // Step 1: Calculate the date 7 days from today
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 7);
//  const formattedDate = format(targetDate, 'MM/dd/yyyy'); // Or 'yyyy-MM-dd' based on your input's expected format

  // Step 2: Click the date input to open the date picker
  const dateInput = page.locator('#dateInput'); // Replace with the actual input ID or selector
  await dateInput.click();

  // Step 3: Select the date (this depends on the calendar library used)
  // If the calendar has visible buttons or cells with the text of the day:
  const day = targetDate.getDate().toString();
  await page.getByRole('button', { name: day }).click(); // or use a locator('.day', { hasText: day })

  // Step 4: Assert the input field shows the selected date
//  await expect(dateInput).toHaveValue(formattedDate);
});
