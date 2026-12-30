import{test,expect} from '@playwright/test'

test('Keyboard Actions', async({page})=>{
    page.keyboard.press('Control + C')
    page.keyboard.press('Control + V')
})

test('Scroll into element', async({page})=>{
    await page.mouse.wheel(0,500) // Scroll down by 500 pixels

    


})

