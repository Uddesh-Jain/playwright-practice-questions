import { test, expect } from "@playwright/test"
/*
Modal Dialog Interaction
Scenario: A "Contact Us" button opens a modal with a form.

Tasks:

Click "Contact Us" â†’ assert modal appears.

Fill in the form fields.

Close the modal and assert itâ€™s no longer visible.
*/
test('Modal dialog interaction - Contact Us form', async ({ page }) => {
    // Step 1: Navigate to the page
    await page.goto('https://yourwebsite.com'); // <-- Replace with actual URL

    // Step 2: Click the "Contact Us" button
    await page.getByRole('button', { name: 'Contact Us' }).click();

    // Step 3: Assert that the modal appears
    const modal = page.locator('#contact-modal');
    await expect(modal).toBeVisible();

    // Step 4: Fill in the form fields
    await modal.getByLabel('Name').fill('John Doe')
    await modal.getByLabel('Email').fill('john@example.com');
    await modal.getByLabel('Message').fill('Hello, this is a test message.');

    // Optional: Submit or just close (depends on task)
    await modal.getByRole('button', { name: 'Close' }).click();

    // Step 5: Assert the modal is no longer visible
    await expect(modal).toBeHidden();

})

