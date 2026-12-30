import{test,expect} from "@playwright/test"
/*
 Payment Gateway
Navigate to checkout.
Switch to iframe to enter card details.
Submit payment and assert success message outside iframe.
Skills Tested: Iframe handling, nested frame interactions.
*/
test('Iframe Handling', async({page})=>{
    //NAvigate to checkout
    page.goto('Checkout page')
    page.frameLocator('iframe')

    page.locator('#cardnumber').fill('4111 1111 1111 1111')
    page.locator('#exp-date').fill('12/30')
    
    page.locator('#submit_payment').click()

    expect(page.locator('payment_success')).toHaveText('Payment is Successfull')
})

//chatgpt code

test('Payment Gateway - Iframe handling and payment success', async ({ page }) => {
  // Step 1: Navigate to the checkout page
  await page.goto('http://localhost:3000/checkout'); // Use your actual checkout URL

  // Step 2: Wait for the iframe to load and get its frame locator
  const frame = page.frameLocator('iframe#payment-frame'); // Adjust iframe selector as needed

  // Step 3: Fill in card details inside the iframe
  await frame.locator('input[name="cardnumber"]').fill('4111 1111 1111 1111');
  await frame.locator('input[name="exp-date"]').fill('12/30');
  await frame.locator('input[name="cvc"]').fill('123');

  // Step 4: Submit the payment (assume the button is outside iframe)
  await page.click('button#submit-payment');

  // Step 5: Assert success message outside iframe
  await expect(page.locator('#payment-success')).toHaveText('Payment successful!');
});
