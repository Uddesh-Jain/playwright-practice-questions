import { expect, test, Page, Locator } from "@playwright/test";

// class Saucedemo{

// readonly username: Locator
// readonly password: Locator
//     page: Page;

// constructor(page: Page){
//     this.page = page;
//     this.username = page.locator('[id="user-name"]')
//     this.password = page.locator('[data-test="login-password"]')
// }

// async EndtoEndScenario():Promise<void>{

//     await this.page.goto('https://www.saucedemo.com/')
//     await this.username.fill('standard_user')
//     await this.password.fill('secret_sauce')
//     await this.page.locator('[id="login-button"]').click()
//     this.page.waitForLoadState('domcontentloaded')
//     const allproducts = this.page.locator('//div[@data-test="inventory-item"]')
//     const count = await allproducts.count()
//     const product1 = 'Sauce Labs Backpack'
//     const product2 = 'Sauce Labs Bike Light'
//     for (let i = 0; i < count; i++) {

//         const allcontent = await allproducts.allInnerTexts()

//         if (allcontent.includes(product1) && allcontent.includes(product2)) {
//             await this.page.getByAltText('Add to cart').click()
//         }
//         break
//     }
// })
// }
