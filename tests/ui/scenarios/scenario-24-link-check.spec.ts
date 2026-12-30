import { expect,test} from "@playwright/test";
// âœ… Q5: Validate Links Open in New Tab
// Scenario:
// On a page, find all <a> tags with target="_blank"
// Assert each has a valid href starting with http
// Key Concepts: attribute checks, evaluate, link validation
test('Validating Link', async({page}) => {
await page.goto('https://practice.expandtesting.com/windows')
const alllinks =  page.locator('a')
const count = await alllinks.count()
for(let i = 0; i < count; i++ ){
const href = await alllinks.nth(i).getAttribute('href')
console.log(href)
expect.soft(href).toContain('http')
}
})
