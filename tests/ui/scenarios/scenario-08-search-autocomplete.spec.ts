import{test, expect} from "@playwright/test"
/*
6. Auto-Suggestion Dropdown
Scenario: Typing in a search bar suggests items.

Tasks:

Type lap into the input.

Wait for the suggestion list.

Click on laptop from suggestions.

Assert that the search result contains "Laptop".
*/

test('Typing in a search bar suggests items',async({ page })=>{

    await page.goto('/url')
    const lapp = page.locator('.search_box');
    lapp.fill('laptop')
    const laptops = await page.locator('.all_laptop').allInnerTexts()
    for(const lap of laptops){
        expect(lap.toLowerCase()).toContain('laptop')
    }
})
