import { test, expect } from '@playwright/test'
/*
 Pagination Test
Scenario: A table with 10 items per page and pagination at the bottom.

Tasks:

Assert 10 items are shown on the first page.

Click "Next" â†’ assert new items load.

Assert page indicator shows "Page 2".
*/
test('pagination', async ({ page }) => {
    await page.goto('.url')
    const baseballcard = page.locator('.get_row.content')
    expect(baseballcard).toHaveCount(10);

    await page.locator('.pagination_2').click()
    await page.waitForLoadState('domcontentloaded')

    await expect(baseballcard.nth(0)).not.toHaveText('/text of first item on page 1/');

    
  const pageIndicator = page.locator('.pagination .current-page'); // Adjust to your structure
  await expect(pageIndicator).toHaveText('2');

})

//chatgpt code



test('pagination displays 10 items per page and navigates to next page', async ({ page }) => {
  await page.goto('https://yourwebsite.com/table'); // Replace with actual URL

  // Step 1: Assert 10 items are shown on the first page
  const rows = page.locator('.table-row'); // Replace with the correct selector for table rows
  await expect(rows).toHaveCount(10);

  // Step 2: Click "Next" button to go to page 2
  await page.getByRole('button', { name: 'Next' }).click();

  // Step 3: Assert that new items are loaded
  // Optionally wait for content to change â€” only needed if there's a spinner or delay
  await expect(rows.nth(0)).not.toHaveText(/text of first item on page 1/); // optional

  // Step 4: Assert the page indicator shows "Page 2"
  const pageIndicator = page.locator('.pagination .current-page'); // Adjust to your structure
  await expect(pageIndicator).toHaveText('2');
});
