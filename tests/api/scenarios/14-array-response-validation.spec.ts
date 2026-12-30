import { test, expect, request } from '@playwright/test'
// ### **Scenario 15: Array Response Validation**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/posts
// Method: GET
// Test Cases:
// ✓ Response is array
// ✓ Each item has required fields
// ✓ No null/undefined values
// ✓ All userIds are valid numbers
// ✓ Verify array length
// ```
test('Array Resonse Validation', async () => {
    const apicontext = await request.newContext()
    const response = await apicontext.get('https://jsonplaceholder.typicode.com/posts')

    const responsebody = await response.json()
// ✓ Response is array
    expect(Array.isArray(responsebody)).toBeTruthy()
// ✓ Each item has required fields
    for (let item of responsebody) {
        expect(item).toHaveProperty('userId')
        expect(item).toHaveProperty('title')
        expect(item).toHaveProperty('id')
        expect(item).toHaveProperty('body')
// ✓ No null/undefined values
        expect(item.userid).not.toBeNull()
        expect(item.title).not.toBeUndefined()
// ✓ All userIds are valid numbers
        expect(typeof item.userid).toBe('number')
    }
// ✓ Verify array length
    expect(responsebody.length).toBeGreaterThan(0)
})
