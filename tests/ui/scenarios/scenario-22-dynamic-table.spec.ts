import { expect,test,Page } from "@playwright/test";
// âœ… Q3: Dynamic Table Row Validation
// Scenario:
// After login, navigate to /orders page
// Count the number of rows in the orders table
// Assert it is greater than 5
// Key Concepts: table handling, element count
test('dynamic table row',async({page})=>{
    
page.goto('https://demoqa.com/webtables')
const count = page.locator('//div[@class="rt-tr-group"]').count()
expect(count).toBeGreaterThan(5)

})
