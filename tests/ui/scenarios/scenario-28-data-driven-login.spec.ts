import { expect,test} from "@playwright/test";
import fs from 'fs'
import path from 'path'
// âœ… Q10: Run Test with Data from CSV or JSON
// Scenario:
// Read credentials from a file
// Run the same login test for each credential set
// Key Concepts: data-driven testing, for...of, JSON.parse, fs.readFileSync

const rawdata = fs.readFileSync(path.join(__dirname, 'data', 'credentials.json'),'utf-8')
//read the data from json file
const credential = JSON.parse(rawdata.replace(/^\uFEFF/, ''))
//parse it into JS array
test.describe('Login tests from JSON data',()=>{

    for(const data of credential){
        test(`Login test for user: ${data.username}`,async({page})=>{
            await page.goto('//https://url')
            await page.locator('username').fill(data.username)
            await page.locator('password').fill(data.password)  
            await page.locator('login').click()
        })
    }

})
