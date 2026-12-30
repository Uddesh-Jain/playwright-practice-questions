import {test, expect} from "@playwright/test"
/*
Scenario:
A user enters a product name in the search bar, applies a price filter, and expects relevant products.
ðŸ” Tasks:
Type into search bar
Apply a filter (e.g., price < â‚¹1000)
Assert that listed items match search + filter
*/
//gotopage, click on product, click on filter, waitforloadstate, Assertname with product, assert filter price with products
test('search bar, applies a price filter',async({page})=>{
    await page.goto('/url')
    const name = 'Purse'
    await page.locator('/searchbar').fill(name)
    page.locator('click_on_filter').click()
    page.waitForLoadState('networkidle')
    expect(page.locator('/searchbar')).toHaveText(name)

    const productCards = await page.$$('.product-card'); // container for each product

    for(const card of productCards){
 //      const allcardproductname = await card.locator('/ahiah').innerText()
//       expect(allcardproductname.toLowercase()).toContain(name.toLowerCase())

  //     const allcardprice = await card.locator('/ahiah').innerText()
///       const price = parseInt(allcardprice.replace(/[^\d]/g, ''), 10)
    //   expect(price).toBeLessThanOrEqual(1000)
    }
})
