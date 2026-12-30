import {expect,test} from "@playwright/test";
import { readFileSync } from 'fs';
// âœ… Q16: Verify Downloaded File Content
// Scenario:
// Click on a "Download CSV" button
// Read the downloaded file
// Assert it contains specific text "Order ID"
// Key Concepts: page.waitForEvent('download'), file reading

test('File Downloader test suite',async({page})=>{

    page.goto('https://practice.expandtesting.com/download')
    const[filedownload] = await Promise.all([
        page.waitForEvent('download'),
        page.click('[data-testid="1757104038591]')
    ])
    const filname = filedownload.suggestedFilename()
    const filepath =  `download/${filname}`
    await filedownload.saveAs(filepath)

    const filesync = readFileSync(filepath,'utf-8')
    expect(filesync).toContain('data')
    
})
