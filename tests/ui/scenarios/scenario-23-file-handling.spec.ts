import { expect,test,Page } from "@playwright/test";
import path from 'path';

//âœ… Q4: File Upload and Confirmation
//Scenario:
//Upload a .pdf file through a file input
//Assert a confirmation message appears: "File uploaded successfully"
//Key Concepts: file handling, setInputFiles
// Start waiting for file chooser before clicking. Note no await.
test('Scenario test', async({page}) => {
await page.goto('https://practice.expandtesting.com/upload')
const filePath = 'C:\\Users\\uddesh.jain\\Pictures\\Screenshots\\Screenshot 2025-07-24 115810.png';
await page.setInputFiles('[id="fileInput"]', filePath); // relative to test file
await page.locator('[id="fileSubmit"]').click();
await expect(page.locator('//nav[@aria-label="breadcrumb mb-2"]/following-sibling::h1')).toHaveText('File Uploaded!')
 })
