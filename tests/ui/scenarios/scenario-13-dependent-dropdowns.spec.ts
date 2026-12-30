/*
Scenario: A country dropdown changes city options dynamically.

ðŸ§© Tasks:

Select a country

Wait for cities to update

Select a city

Verify city value is updated in summary section

*/

import {test,expect} from "@playwright/test"

test('country dropdown changes city options dynamically', async({page})=>{

    await page.goto("https://practice.expandtesting.com/dropdown")
    
    page.selectOption('[id="dropdown"]',{
        label: 'Option 2'
    })

    page.selectOption('[id="country"]',{
        label: 'India'
    })

    page.locator('["class = "travel"][type = "radio"]').click()
    page.locator('Terms').check()

})

