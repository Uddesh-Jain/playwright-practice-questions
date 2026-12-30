import {test,expect} from "@playwright/test"

/*
Tab Navigation
Scenario: Profile page has tabs like "Overview", "Settings", and "History".

Tasks:

Click each tab.

Assert the correct section becomes visible.

Verify "Settings" tab shows a password change form.
*/
test('Profile page',async({page})=>{
    page.goto('./url')
    const tabs = page.locator(".Overview, .Settings, .History")
    const count =await tabs.count()
   
    for(let i = 0; i <= count; i++){
        await tabs.nth(i).click();
         const settings = page.locator('./settings')
        {

        }
    }

})

//chatgptcode


test('Profile page tab navigation and content verification', async ({ page }) => {
  await page.goto('https://yourwebsite.com/profile'); // Replace with actual profile page URL

  // Step 1: Click "Overview" tab and verify its section
  const overviewTab = page.getByRole('tab', { name: 'Overview' });
  await overviewTab.click();
  await expect(page.locator('#overview-section')).toBeVisible(); // Replace with actual section selector

  // Step 2: Click "Settings" tab and verify the password change form
  const settingsTab = page.getByRole('tab', { name: 'Settings' });
  await settingsTab.click();
  const passwordForm = page.locator('#password-change-form'); // Adjust selector as needed
  await expect(passwordForm).toBeVisible();

  // Optional: Check that form contains required fields
  await expect(passwordForm.getByLabel('Current Password')).toBeVisible();
  await expect(passwordForm.getByLabel('New Password')).toBeVisible();

  // Step 3: Click "History" tab and verify its section
  const historyTab = page.getByRole('tab', { name: 'History' });
  await historyTab.click();
  await expect(page.locator('#history-section')).toBeVisible(); // Replace with actual section selector
});
