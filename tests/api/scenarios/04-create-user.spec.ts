import { test, request, expect } from '@playwright/test'
// ## **Level 2: POST Requests**
// ### **Scenario 4: Create New User**
// Endpoint: https://jsonplaceholder.typicode.com/users
// Method: POST
// Request Body:
// {
//   "name": "Test User",
//   "email": "test@example.com",
//   "username": "testuser"
// }
// Test Cases:
// ✓ Status code is 201
// ✓ Response contains created user
// ✓ Response has id assigned
// ✓ Verify all sent fields are in response
// ✓ Content-Type header is application/json
test('Create New User using Postman', async ({ request }) => {

    const newuser = {
        "name": "Test User",
        "email": "test@example.com",
        "username": "testuser"
    }
    const postresponse = await request.post('https://jsonplaceholder.typicode.com/users', {
        data: newuser
    })
    const createduser = await postresponse.json()
    // ✓ Status code is 201
    expect(postresponse.status()).toBe(201)
    // ✓ Response contains created user
    expect(createduser.name).toBe(newuser.name)
    expect(createduser.email).toBe(newuser.email)
    // ✓ Response has id assigned
    expect(createduser).toHaveProperty('id')
    // ✓ Verify all sent fields are in response
    for(const key of Object.keys(newuser)){
        expect(createduser).toHaveProperty(key)
    }
    // ✓ Content-Type header is application/json
    const contentype = postresponse.headers()['content-type']
    expect(contentype).toContain('application/json')
})
