import { test, expect, request } from '@playwright/test'
// ### **Scenario 3: Get Non-Existent Resource**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/users/999
// Method: GET
// Test Cases:
// ✓ Status code is 404
// ✓ Response is empty object
// ✓ Verify error handling
test('Validate Non Existent Resource', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/users/999')
    const responsejson = await response.json()
    expect(response.status()).toBe(404)
    expect(responsejson).toEqual({})
})
