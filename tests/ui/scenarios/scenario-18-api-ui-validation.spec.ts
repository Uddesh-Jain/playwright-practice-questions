import { test, expect } from '@playwright/test'
/*
User List Verification
Fetch user list from /api/users.
Open UI page displaying users.
Compare UI list with API response.
Skills Tested: API calls in tests, UI-data sync validation.
*/
test("Get API", async ({ request, page }) => {
    const resp = await request.get('/api/users')
    const respjson = await resp.json()
    const respuser = await respjson.Response.name;
    page.goto('url');

    const userlist = page.locator('userlist')
    await expect(userlist).toHaveText(respuser)

})

//chatgpt code

test('Compare UI user list with API response', async ({ request, page }) => {
  // 1. Get API response
  const response = await request.get('/api/users');
  const data = await response.json();
  const apiUserNames = data.users.map((user: { name: string }) => user.name);

  // 2. Open UI page
  await page.goto('http://localhost:3000'); // replace with your actual URL

  // 3. Get user names from UI (assuming list items in #user-list)
  const userElements = page.locator('#user-list li');
  const count = await userElements.count();

  const uiUserNames: any[] = [];
  for (let i = 0; i < count; i++) {
 //   uiUserNames.push(await userElements.nth(i).innerText());
  }

  // 4. Compare UI and API data
  expect(uiUserNames).toEqual(apiUserNames);
});
