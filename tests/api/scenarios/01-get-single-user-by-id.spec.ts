import {test, expect, request} from "@playwright/test"
// **Scenario 2: Get Single User by ID**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/users/1
// Method: GET
// Test Cases:
// ✓ Status code is 200
// ✓ User id is 1
// ✓ User has valid email format
// ✓ User has address object
// ✓ Verify specific user name
test('Get All Single User id',async({request})=>{
    
    const response = await request.get('https://jsonplaceholder.typicode.com/users/1')
    const user = await response.json()
    expect(response.status()).toBe(200)
    expect(user.id).toBe(1)
    expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(user.address).toBeTruthy()
    expect(user.name).toBe("Leanne Graham")
})
