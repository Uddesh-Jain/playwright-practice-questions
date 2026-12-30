import{test,expect,Page} from "@playwright/test"
/*
ðŸ”¹ 1. Login Form Validation
Scenario: Test the login page of an app with the following requirements:

Email and password are required.

Show error messages if fields are empty.

Show "Invalid credentials" if wrong details are entered.

Tasks:

Try submitting empty form â†’ expect 2 error messages.

Enter invalid credentials â†’ expect "Invalid credentials" message.

Enter valid credentials â†’ expect redirection to /dashboard.
*/
test('login page of an app', async({page})=>{

   await page.goto("https://practice.expandtesting.com/login",{
        waitUntil:'domcontentloaded',
        timeout: 5000
    })
    //Check invalid credential
    await page.fill('#username','loginuser');
    await page.fill('#password','loginpassword')
    await page.click('button[type="submit"]')
    const invalidtex = page.locator('flash-message') 
    expect(invalidtex.getByText('Your username is invalid!')).toBeTruthy()
    console.log('Validated Invalid Credentials')

    //check fileds are empty
    await page.click('button[type="submit"]')
    const unerrormesage = page.locator('') 
    const pwerrormesage = page.locator('') 
    expect(unerrormesage.getByText('Please enter username')).toBeTruthy()
    expect(pwerrormesage.getByText('Please enter password')).toBeTruthy()
    console.log('Validated Blank username and password')
})
