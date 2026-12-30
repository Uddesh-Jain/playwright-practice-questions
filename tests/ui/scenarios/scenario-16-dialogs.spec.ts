/*
 Alerts and Modals
Scenario 6: Delete Confirmation

Click on "Delete" button.

Handle a confirmation alert (accept or dismiss).

Assert if item is deleted or not based on action.
*/
import { test, expect } from "@playwright/test"

test('Handling Alert', async ({ page }) => {
    page.goto('')
    const item = page.locator('item')


    page.on("dialog", async alert => {

        const text = alert.message()
        console.log(text)
        await alert.accept()
        //or
        await alert.dismiss()
    })
    await page.locator('Delete').click()

    expect(item).not.toBeVisible()
})

//from interview questions site 
test('Handling Dialog', async ({ page }) => {
page.on('dialog', async dialog => {
console.log('Dialog message:', dialog.message());
if (dialog.type() === 'beforeunload') {
await dialog.accept(); // Accept beforeunload confirmation
} else {
await dialog.dismiss(); // Dismiss other dialog types
}
});
})
//chatgpt code

test.describe('Delete confirmation handling', () => {

  test('Accepts confirmation and deletes item', async ({ page }) => {
    // Navigate to your test page (update URL accordingly)
    await page.goto('http://localhost:3000');

    // Locate the target item (e.g., by text or ID)
    const item = page.locator('text=Item Name');
    const deleteButton = page.locator('text=Delete');

    // Ensure the item is visible before deletion
    await expect(item).toBeVisible();

    // Handle the confirm dialog by accepting it
    page.once('dialog', async dialog => {
      expect(dialog.message()).toContain('Are you sure');
      await dialog.accept();
    });

    // Click the delete button
    await deleteButton.click();

    // Assert the item has been deleted (no longer visible)
    await expect(item).toHaveCount(0);
  });

  test('Dismisses confirmation and does NOT delete item', async ({ page }) => {
    await page.goto('http://localhost:3000');

    const item = page.locator('text=Item Name');
    const deleteButton = page.locator('text=Delete');

    await expect(item).toBeVisible();

    // Handle the confirm dialog by dismissing it
    page.on('dialog', async dialog => {
      expect(dialog.message()).toContain('Are you sure');
      await dialog.dismiss();
    });

    await deleteButton.click();

    // Assert the item still exists
    await expect(item).toBeVisible();
  });

});

