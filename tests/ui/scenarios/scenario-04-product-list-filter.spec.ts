import {test, expect} from "@playwright/test"
/*
Scenario: Youâ€™re testing a product listing with filter checkboxes (e.g., Brands: Apple, Samsung, Sony).

Tasks:

Navigate to the /products page.

Check the box for "Apple".

Assert that only Apple products are visible.

Uncheck and check "Sony" â†’ assert Sony products show.
*/

test('product listing with filter checkboxes', async({page})=>{
    await page.goto('/product')
    const apple = page.locator('#apple')
    await apple.check()
    const appleproduct = await page.locator('.class_apple_product').allInnerTexts();
    expect(appleproduct).toContain('apple')
    await apple.uncheck()

    const sony = page.locator('#sony')
    await sony.check()
    const sonyproduct = await page.locator('.class_sony_product').allInnerTexts();
    expect(sonyproduct).toContain('sony')

})


//correct version by chatgpt is 


test('Product listing with filter checkboxes', async ({ page }) => {
  await page.goto('/products'); // <-- change if correct route is '/product'

  const apple = page.locator('#apple');
  await apple.check();

  const appleProducts = await page.locator('.class_apple_product').allInnerTexts();
   for(const product of appleProducts){
    expect(product.toLowerCase()).toContain('apple')
   }

  await apple.uncheck();

  const sony = page.locator('#sony');
  await sony.check();

  const sonyProducts = await page.locator('.class_sony_product').allInnerTexts();
  for(const product of sonyProducts){
    expect(product.toLowerCase()).toContain('sony')
  }
});
