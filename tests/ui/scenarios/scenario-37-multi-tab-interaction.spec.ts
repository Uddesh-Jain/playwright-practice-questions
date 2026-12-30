import { expect,test} from "@playwright/test";
// âœ… Q20: Multi-tab Interaction
// Scenario:
// Click a link that opens in a new tab
// Switch to the new tab
// Assert page title matches "Dashboard"
// Key Concepts: context.waitForEvent('page'), tab handling
test('Multi Tab Interaction',async({page})=>{
    await page.goto('https://practice.expandtesting.com/windows')
    const [newPage] = await Promise.all([    
        page.waitForEvent('popup'),
        page.click('[href="/windows/new"]')
    ])
    expect(newPage).toHaveTitle('Example of a new window')
})

