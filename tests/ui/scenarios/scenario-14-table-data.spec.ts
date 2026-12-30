/*
Verify Table Data

Navigate to a page with a data table.

Filter/search for a specific record.

Validate specific values in a row/column.

Count number of rows after filtering.

Skills Tested: Table locators, conditional logic, loops.
*/

import {expect, test} from "@playwright/test"
test('Verify Table Data',async({page}) =>{

    page.goto('https://demoqa.com/webtables')
    await page.locator('[id="searchBox"]').fill('Cierra')
    await page.locator('[id="searchBox"]').press('Enter')

    const row = page.locator('.rt-tr-group').nth(0);
    await expect(row).toBeVisible(); 
   
      // Step 5: Validate cell values in the row
    const firstName = await row.locator('.rt-td').nth(0).textContent();

    expect(firstName?.trim()).toBe('Cierra');

    // Step 6: Count number of visible rows (excluding padding rows)
  const visibleRows = await page.locator('.rt-tr-group')
    .filter({ hasText: 'Cierra' }) // can customize for more general match
    .count();

  expect(visibleRows).toBe(1); // Only 1 match for "Cierra"

})

//chatgpt code

test('Verify table data: filter, validate, and count rows', async ({ page }) => {
  // Step 1: Navigate to the page
  await page.goto('https://your-web-tables-url.com'); // Replace with actual URL

  // Step 2: Filter/Search for a record (e.g., "Cierra")
  await page.locator('#searchBox').fill('Cierra');

  // Step 3: Wait for the table to update
  await page.waitForTimeout(500); // Better: use locator-based wait if available

  // Step 4: Locate the filtered row
  const row = page.locator('.rt-tr-group').nth(0);
  await expect(row).toBeVisible();

  // Step 5: Validate cell values in the row
  const firstName = await row.locator('.rt-td').nth(0).textContent();
  const lastName = await row.locator('.rt-td').nth(1).textContent();
  const age = await row.locator('.rt-td').nth(2).textContent();
  const email = await row.locator('.rt-td').nth(3).textContent();
  const salary = await row.locator('.rt-td').nth(4).textContent();
  const department = await row.locator('.rt-td').nth(5).textContent();

  expect(firstName?.trim()).toBe('Cierra');
  expect(lastName?.trim()).toBe('Vega');
  expect(age?.trim()).toBe('39');
  expect(email?.trim()).toBe('cierra@example.com');
  expect(salary?.trim()).toBe('10000');
  expect(department?.trim()).toBe('Insurance');

  // Step 6: Count number of visible rows (excluding padding rows)
  const visibleRows = await page.locator('.rt-tr-group')
    .filter({ hasText: 'Cierra' }) // can customize for more general match
    .count();

  expect(visibleRows).toBe(1); // Only 1 match for "Cierra"
});
