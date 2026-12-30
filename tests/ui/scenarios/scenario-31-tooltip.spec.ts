import { expect, test } from "@playwright/test";
// âœ… Q13: Validate Tooltip Text
// Scenario:
// Hover over an info icon
// Assert that a tooltip with text "More details" appears
// Key Concepts: hover, visibility check, assertion
test('testing tooltip', async ({ page }) => {
    await page.goto('https://practice.expandtesting.com/tooltips');

    const element = page.locator('#btn1');
    await element.hover({ timeout: 60000 });

    // Wait for the tooltip container to appear
    const tooltip = page.locator('.tooltip.show');
    await expect(tooltip).toBeVisible();
    await expect(tooltip).toHaveText('Tooltip on top');
});

