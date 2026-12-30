import { test, expect, request } from '@playwright/test'
// ## **Level 4: DELETE Requests**
// ### **Scenario 9: Delete User**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/users/1
// Method: DELETE
// Test Cases:
// ✓ Status code is 200
// ✓ Response is empty object
// ✓ Verify deletion (GET should return 404)
test('Delete User',async()=>{
    const apicontext = await request.newContext()
    const deleteresponse = await apicontext.delete('https://jsonplaceholder.typicode.com/users/1')

    const deletejson = await deleteresponse.json()
// ✓ Status code is 200
    expect(deleteresponse.status()).toBe(200)
// ✓ Response is empty object
    expect(deletejson).toEqual({})
// ✓ Verify deletion (GET should return 404)
    const getresponse = await apicontext.get('https://jsonplaceholder.typicode.com/users/1')
    expect(getresponse.status()).toBe(404)
})



