import {test, expect} from '@playwright/test'


//UI Validation
test('Amazon End to End Scenario', async ({page})=>{
    const searchedproduct = 'samsung'
    await page.goto('https://www.amazon.in/')
    await page.fill('[id="twotabsearchtextbox"]',searchedproduct)
    await page.click('[id="nav-search-submit-button"]')
    page.waitForLoadState('networkidle')
    const products = page.locator('[class="a-section"]')
    const count = await products.count()
    expect(count).toBeGreaterThan(0)
    for(let i = 0; i < count; i++){
        const producttitles = products.getByTitle('//titlecssselector').innerText()
        expect((await producttitles).toLowerCase()).toContain(searchedproduct.toLowerCase())
    }
    expect(products.getByTitle(''))

    const [newwindow] = await Promise.all([
        page.context().waitForEvent('page'),
        products.nth(0).click()
    ])

    page.waitForLoadState('networkidle')
    await newwindow.click('(//*[@id="add-to-cart-button"])[2]')
    page.waitForTimeout(4000)

    const successmsg = newwindow.locator('')
    await expect(successmsg).toContainText('Added to Cart')
})

//API Validation 

test('Amazon API - Search and Add to Cart flow(Mock Example)', async({page})=>{
    
})
