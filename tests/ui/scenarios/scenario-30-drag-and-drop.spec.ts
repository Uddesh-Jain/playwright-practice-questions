import { expect,test} from "@playwright/test";
// âœ… Q12: Drag and Drop Feature
// Scenario:
// Drag an item from one list to another
// Assert it is now visible in the second list
// Key Concepts: dragTo, mouse actions
test('Testing drag and drop',async({page})=>{
    const source = page.locator('my-element')
    const target = page.locator('target-element')

    await source.dragTo(target)
    expect(target.locator('my-element')).toBeVisible()
})
