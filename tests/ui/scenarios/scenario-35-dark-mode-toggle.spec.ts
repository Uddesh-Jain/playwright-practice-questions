import{test,expect}from '@playwright/test'
// âœ… Q18: Test Dark Mode Toggle
// Scenario:
// Click dark mode toggle
// Assert that the body background color changes
// Key Concepts: CSS property validation, theme switch
test('Test Toggle button',async({page})=>{
    page.goto('https://demoapps.qspiders.com/ui/toggle?sublist=0')
    page.click('//input[@id="togg"]/preceding-sibling::span')
    expect(page.locator('//input[@id="togg"]/preceding::span/preceding::span[2]')).toHaveCSS('background-color','rgb(234 88 12 / 1')
})
