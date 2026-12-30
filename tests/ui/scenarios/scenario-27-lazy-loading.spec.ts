import { expect,test} from "@playwright/test";
// âœ… Q9: Scroll to Lazy-loaded Element
// Scenario:
// Scroll down to a card (.product-card) which appears only after scroll
// Assert it is visible and clickable
// Key Concepts: scrollIntoViewIfNeeded, lazy loading
test('Checking lazy loaded element', async({page})=>{
    await page.locator('.product-card').scrollIntoViewIfNeeded()
    await page.locator('.product-card').waitFor({state:"visible"})
    expect(page.locator('.product-card')).toBeVisible()
})
