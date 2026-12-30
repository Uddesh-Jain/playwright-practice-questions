import { expect, test } from "@playwright/test";
test('Testing Form Submission in Dynamic E-commerce Site', async ({ page }) => {

    await page.goto('https://demoqa.com/')
    await page.click('text=Forms')
    await page.click('text=Practice Form')
    await expect(page).toHaveURL(/.*automation-practice-form/)
    await page.fill('#firstName', 'John')
    await page.fill('#lastName', 'Smith')
    await page.fill('#userEmail', 'john.doe@example.com')
    await page.click('label:has-text("Male")')
    await page.fill('#userNumber', '1234567890')
    await page.click('#dateOfBirthInput')
    await page.selectOption('.react-datepicker__month-select', {
        label: 'May'
    })
    await page.selectOption('.react-datepicker__year-select', {
        label: '1993'
    })
    await page.click('[class="react-datepicker__day react-datepicker__day--018"]')
    await page.locator('[type="radio"][id="gender-radio-2"]').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500); // Let the page settle
    await page.click('label[for="gender-radio-2"]', { force: true });
    const filepath = "C:\\Users\\uddesh.jain\\Pictures\\Screenshots\\Screenshot 2025-07-24 115810.pngg"
    page.setInputFiles('#uploadPicture', filepath)
    await page.fill('#currentAddress', '19 A Boston House')

    await page.click('#state .css-yk16xz-control');
    await page.waitForSelector('text=Uttar Pradesh');
    await page.click('text=Uttar Pradesh');

    await page.click('#city .css-yk16xz-control');
    await page.click('text=Lucknow');
    await page.click('#submit')
})
