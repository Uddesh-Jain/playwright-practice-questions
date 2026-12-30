import { expect,test} from "@playwright/test";
// âœ… Q8: Capture Screenshot Only on Failure
// Scenario:
// Use Playwright test hooks to capture screenshot only if the test fails
// Key Concepts: test.afterEach, test.info(), screenshot strategy
test.afterEach(async({page}, testInfo)=>{
    if(testInfo.status !== testInfo.expectedStatus){
    await page.screenshot({
      path: `screenshots/${testInfo.title.replace(/\s+/g, '_')}.png`,
      fullPage: true
    })
}
})
test('Test Failure',async({page})=>{
    await page.goto('https://url')
    await expect(page).toHaveTitle('Home')
})
