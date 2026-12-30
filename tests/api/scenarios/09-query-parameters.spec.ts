import { test, expect, request } from '@playwright/test'
// ## **Level 5: Query Parameters**
// ### **Scenario 10: Filter Posts by User**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/posts?userId=1
// Method: GET
// Test Cases:
// ✓ Status code is 200
// ✓ All posts have userId = 1
// ✓ Response is array
// ✓ Verify count of posts
test('Query Parameter',async()=>{
    
    const apicontext = await request.newContext()
    const response = await apicontext.get('https://jsonplaceholder.typicode.com/posts?userId=1')
    const responsebody = await response.json()

    expect(response.status()).toBe(200)
    const userid = await responsebody.userId

    for(let posts of responsebody){
        expect(posts.userid).toBe(1)
    }
    expect(Array.isArray(responsebody)).toBeTruthy()
// ✓ Verify count of posts
    expect(responsebody.length).toBeGreaterThan(0)
})
