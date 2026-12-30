// âœ… Q1: Login Test with Invalid Credentials
// Scenario:
// Go to login page
// Enter invalid username/password
// Assert error message appears: "Invalid credentials"
// Key Concepts: selectors, assertion, error handling
import {test,expect} from "@playwright/test";
test("test login page",async({page})=>{
    page.goto('https://practice.expandtesting.com/login')

    await page.locator('//input[@id="username"]').fill('Username')
    await page.locator('//input[@id="password"]').fill('Password')
    await page.locator('//button[@type="submit"]').press('Enter')
    try{
         console.log(await page.locator('#success').allInnerTexts())
    }catch(error){
        console.error(await page.locator('//div[@id="flash"]//b').allTextContents())
    }
    



})
