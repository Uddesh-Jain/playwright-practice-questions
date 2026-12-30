import { expect,test} from "@playwright/test";
// âœ… Q7: Loop Through Sidebar Menus
// Scenario:
// Click each sidebar menu one by one
// Assert that page heading changes for each
// Key Concepts: nth(), locator.allTextContents(), loop navigation
test('Sidebar Menus',async({page}) => {
    await page.goto('https://practice.expandtesting.com/')
    const alltabs = page.locator('[class="nav-item col-6 col-md-auto"]')
    const count = await alltabs.count()
    for(let i = 0; i < count; i++){
        await alltabs.nth(i).click()
        
       const heading = await page.locator('h1').textContent()
       console.log(`Menu${i+1} Heading ${heading}`)

       expect(heading?.trim().length).toBeGreaterThan(0)

    }
})
