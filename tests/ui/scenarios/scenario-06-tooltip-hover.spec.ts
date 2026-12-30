import {test, expect} from "@playwright/test"

/*
Scenario: Hovering over an icon shows a tooltip.

Tasks:

Hover over the help (?) icon.

Assert the tooltip with text â€œNeed help?â€ becomes visible.
*/

test('Hovering over an icon shows a tooltip',async({page})=>{
    await page.goto('https://demoqa.com/tool-tips')
    const texthover = page.locator('button[id="toolTipButton"]')
    texthover.hover()
    const tooltip = page.locator('button[area-describedby="buttonToolTip"]')
    await expect(tooltip).toHaveText('You hovered over the Button')
})

