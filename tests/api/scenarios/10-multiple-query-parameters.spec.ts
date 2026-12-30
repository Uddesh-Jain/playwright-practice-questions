import { test, expect, request } from '@playwright/test'
// ### **Scenario 11: Multiple Query Params**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/comments?postId=1&id=1
// Method: GET
// Test Cases:
// ✓ Both filters applied correctly
// ✓ Response matches criteria
// ✓ Single result returned
test('Multiple Query Parameter',async()=>{
    const apicontext = await request.newContext()
    const multique = await apicontext.get('https://jsonplaceholder.typicode.com/comments?postId=1&id=1')

    const multiboody = await multique.json()
// ✓ Response matches criteria
    expect(Array.isArray(multiboody)).toBeTruthy()
// ✓ Single result returned
    expect(multiboody.length).toBe(1)
// ✓ Both filters applied correctly
    const filter = multiboody[0]
    expect(filter.postId).toBe(1)
    expect(filter.id).toBe(1)
})
