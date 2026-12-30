import { test, expect, request } from '@playwright/test'
// ## **Level 3: PUT/PATCH Requests**
// ### **Scenario 7: Update User (PUT)**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/users/1
// Method: PUT
// Request Body:
// {
//   "id": 1,
//   "name": "Updated Name",
//   "email": "updated@example.com"
// }
// Test Cases:
// ✓ Status code is 200
// ✓ Response shows updated data
// ✓ Original data is replaced
// ✓ Verify id remains same
test('Put Reuest', async () => {
    const apicontext = await request.newContext()

    const updateduser = {
        "id": 1,
        "name": "Updated Name",
        "email": "updated@example.com"
    }

    const putresponse = await apicontext.put('https://jsonplaceholder.typicode.com/users/1',{
        data: updateduser
    })
    const updatedjson = await putresponse.json()
    
    expect(putresponse.status()).toBe(200)

    expect(updateduser.name).toEqual(updatedjson.name)
    expect(updateduser.email).toEqual(updatedjson.email)
    expect(updatedjson.id).toBe(1)
})
