import { test, expect, request } from '@playwright/test'
// ## **Level 6: Headers & Authentication**
// ### **Scenario 12: Custom Headers**
// ```
// Endpoint: https://reqres.in/api/users
// Method: GET
// Headers:
// - Content-Type: application/json
// - Accept: application/json
// Test Cases:
// ✓ Verify request headers sent
// ✓ Verify response headers received
// ✓ Check Content-Type in response
// ```
test('Headers Validation', async () => {

    const head = {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
    const apicontext = await request.newContext()
    const headerresponse = await apicontext.get('https://reqres.in/api/users', {
        headers: head

    })

    const headerbody = headerresponse.headers()
    // ✓ Verify request headers sent
    expect(head).toHaveProperty('Content-Type')
    // ✓ Verify response headers received
    expect(headerbody).toBeTruthy()
    // ✓ Check Content-Type in response
    expect(headerbody['Accept']).toContain('application/json')
})

