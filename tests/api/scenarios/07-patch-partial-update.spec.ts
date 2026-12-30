import { test, expect, request } from '@playwright/test'
// ### **Scenario 8: Partial Update (PATCH)**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/users/1
// Method: PATCH
// Request Body:
// {
//   "email": "newemail@example.com"
// }
// Test Cases:
// ✓ Status code is 200
// ✓ Only email is updated
// ✓ Other fields remain unchanged
// ✓ Verify response structure
test('Patch Partial Update', async () => {

    const apicontext = await request.newContext()
    const email = {
        'email': 'newmail@example.com'
    }

    const patchresponse = await apicontext.patch('https://jsonplaceholder.typicode.com/users/1', {
        data: email
    })

    const patchjson = await patchresponse.json()
    expect(patchresponse.status()).toBe(200)
    // ✓ Only email is updated
    expect(email.email).toEqual(patchjson.email)
    expect(patchjson.id).toBe(1)
    // ✓ Other fields remain unchanged
    expect(patchjson).toHaveProperty('id');
    expect(patchjson).toHaveProperty('email');
    // ✓ Verify response structure
    expect(typeof patchjson).toBe('object');


})
