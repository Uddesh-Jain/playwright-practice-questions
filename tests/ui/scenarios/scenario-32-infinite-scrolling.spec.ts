    import { expect,test} from "@playwright/test";
// âœ… Q15: Infinite Scroll Validation
// Scenario:
// Keep scrolling until 100+ items are loaded on the page
// Assert the number of visible items equals the expected count
// Key Concepts: while loop, scrollIntoViewIfNeeded
test('Infinite Scroll Validation', async({page})=>{
    await page.goto('https://practice.expandtesting.com/infinite-scroll')
    const scroll = page.locator('[data-testid="ts-ts-1756093986662"]')
   await page.mouse.wheel(0, 1000);
    
    await expect(scroll).toHaveText('ts-1756093986662 ')
})
//claude code
// Basic Infinite Scroll Validation Test

test('infinite scroll - load 100+ items', async ({ page }) => {
  // Go to page with infinite scroll
  await page.goto('https://example.com/infinite-scroll');
  
  const itemSelector = '.item'; // Update this selector for your items
  let itemCount = 0;
  
  // Keep scrolling until we have 100+ items
  while (itemCount < 100) {
    // Get current count
    itemCount = await page.locator(itemSelector).count();
    console.log(`Current items: ${itemCount}`);
    
    // If we have enough items, break
    if (itemCount >= 100) break;
    
    // Scroll the last item into view to load more
    const lastItem = page.locator(itemSelector).last();
    await lastItem.scrollIntoViewIfNeeded();
    
    // Wait a bit for new items to load
    await page.waitForTimeout(1000);
  }
  
  // Final count check
  const finalCount = await page.locator(itemSelector).count();
  console.log(`Final count: ${finalCount}`);
  
  // Assert we have at least 100 items
  expect(finalCount).toBeGreaterThanOrEqual(100);
});
