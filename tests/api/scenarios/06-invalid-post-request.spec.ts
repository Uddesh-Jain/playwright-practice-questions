import {test, expect, request} from '@playwright/test'
// ### **Scenario 6: Invalid POST Request**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/posts
// Method: POST
// Request Body: (empty or invalid)
// Test Cases:
// ✓ Verify error status code
// ✓ Response contains error message
// ✓ Validate error format
test('Invalid Post Request',async()=>{
    const apicontext = await request.newContext()

    const invalidata = {}
    const postresponse = await apicontext.post('https://jsonplaceholder.typicode.com/posts',{
        data:invalidata
    })

    const body = await postresponse.json()
    expect(postresponse.status()).not.toBe(201)
    expect(postresponse.ok()).toBeFalsy()
// ✓ Response contains error message
    expect('Error Response:', body)
// ✓ Validate error format
    expect(typeof body).toBe('object')

})
