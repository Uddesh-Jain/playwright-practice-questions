/*
File Upload & Download
Scenario 5: Upload Resume

Click upload button.

Upload a sample .pdf or .docx file.

Assert the file name appears post-upload.
*/

import {test, expect} from "@playwright/test"

test('Download a file',async({page})=>{
    page.goto('https://demoqa.com/upload-download')
    //Setup a download listener
    const[download] = await Promise.all([
        page.waitForEvent('download'),
        page.click('downloadButton')
    ])

    const suggestedfilename = download.suggestedFilename()
    const downloadpath = `downlods/${suggestedfilename}`
    await download.saveAs(downloadpath)
})
