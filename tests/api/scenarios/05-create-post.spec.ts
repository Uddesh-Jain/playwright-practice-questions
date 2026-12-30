import { test, request, expect } from '@playwright/test'
// ### **Scenario 5: Create Post**
// Endpoint: https://jsonplaceholder.typicode.com/posts
// Method: POST
// Request Body:
// {
//   "title": "Test Post",
//   "body": "This is test content",
//   "userId": 1
// }
// Test Cases:
// ✓ Status code is 201
// ✓ Response contains post id
// ✓ Title matches sent data
// ✓ UserId is correct
test('Create Post call', async ({ request }) => {
    const userdata = {
        "title": "Test Post",
        "body": "This is test content",
        "userId": 1
    }
    const postresponse = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: userdata
    })
    const bodyjson = await postresponse.json()
    expect(postresponse.status()).toBe(201)
    // ✓ Response contains post id
    expect(bodyjson).toHaveProperty('id')
    // ✓ Title matches sent data
    expect(userdata.title).toEqual(bodyjson.title)
    // ✓ UserId is correct
    expect(userdata.userId).toBe(1)
})
