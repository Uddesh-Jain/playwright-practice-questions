import { test, request, expect } from '@playwright/test'
// Endpoint: https://jsonplaceholder.typicode.com/users
// Method: GET
// Test Cases:
// ✓ Status code is 200
// ✓ Response is an array
// ✓ Array has 10 users
// ✓ Each user has id, name, email
// ✓ Response time < 2000ms
test('Validating Get Response', async ({ request }) => {
    const start = performance.now()
    const baseurl = 'https://jsonplaceholder.typicode.com/users'

    const loginresponse = await request.get(baseurl)
    const end = performance.now()
    const responsejson = await loginresponse.json()
    // ✓ Status code is 200
    expect(loginresponse.status()).toBe(200)
    // ✓ Response is an array
    expect(Array.isArray(responsejson)).toBeTruthy()
    // ✓ Array has 10 users
    expect(responsejson.length).toBe(10)
    // ✓ Each user has id, name, email
    for(const user of responsejson){
    expect(user).toHaveProperty("id")
    expect(user).toHaveProperty("name")
    expect(user).toHaveProperty("email")
    }
    // ✓ Response time < 2000ms
    const duration = end - start
    expect(duration).toBeLessThan(2000)
})
