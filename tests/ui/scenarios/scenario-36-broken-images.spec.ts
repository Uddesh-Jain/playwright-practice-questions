import {expect,test} from "@playwright/test";
// âœ… Q19: Check Broken Images on Page
// Scenario:
// Get all <img> elements
// Assert each has naturalWidth > 0
// Key Concepts: evaluate, elementHandle
test('Checking Broken Images',async({page})=>{
    await page.goto('https://practice.expandtesting.com/broken-images')
    const images = page.locator('[class="col-md-1 mx-2"] img')
    const count = await images.count()
    for(let i = 0; i < count; i++ ){
        const img = images.nth(i)
        const width = await img.evaluate((el:HTMLImageElement) => el.naturalWidth)
        expect(width).toBeGreaterThan(0)
    }
})
