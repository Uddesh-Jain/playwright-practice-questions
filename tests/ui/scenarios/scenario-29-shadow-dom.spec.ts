import { expect,test} from "@playwright/test";
// âœ… Q11: Handle Shadow DOM Element
// Scenario:
// Visit a page with a shadow DOM component (e.g., custom web component)
// Click a button inside the shadow DOM
// Assert a toast notification appears
// Key Concepts: shadow selectors, :shadow CSS
test('Testing Shadow DOM element',async({page})=>{
    await page.goto('https://practice.expandtesting.com/shadowdom')
    const shadowbutton = page.locator('#shadow-host:shadow(button)')
    shadowbutton.click()

        // Verify CSS properties
    await expect(shadowbutton).toHaveCSS('background-color', 'rgb(24, 43, 69)'); // #182B45 in rgb
    await expect(shadowbutton).toHaveCSS('border', '4px solid rgb(0, 0, 255)'); // blue border
    await expect(shadowbutton).toHaveCSS('color', 'rgb(255, 255, 255)'); // white text
    
    const toast = page.locator('#toast')
    expect(toast).toBeVisible()
    expect(toast).toContainText('Action Successful')
})
