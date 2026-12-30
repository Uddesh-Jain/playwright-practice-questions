import {expect,test} from "@playwright/test";
// âœ… Q17: Handle Browser Dialogs (Alert, Confirm, Prompt)
// Scenario:
// Trigger a JavaScript alert
// Accept it and assert UI changes accordingly
// Key Concepts: page.on('dialog'), dialog.accept()

test('Pop ups',async({page})=>{

    await page.goto('https://practice.expandtesting.com/js-dialogs')
    
    page.on('dialog',async dialog=>{
        dialog.accept()
    })
    await page.locator('[id="js-alert"]').click() 

    page.on('dialog', async dialog =>{
        expect(dialog.message()).toContain('I am a Js Confirm')
        dialog.dismiss()
    })
   
    await page.locator('[id="js-confirm"]').click()

    page.on('dialog',async dialog=>{
        console.log(`Dialog message: ${dialog.message()}`); // "I am a Js prompt"
        console.log(`Dialog type: ${dialog.type()}`); // "prompt"
        dialog.accept('I am master of Playwright')
    })
   
    await page.locator('[id="js-confirm"]').click()
})
