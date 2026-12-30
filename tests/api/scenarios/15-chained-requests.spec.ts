import { test, expect, request } from '@playwright/test'
// ## **Level 8: Chained Requests**
// ### **Scenario 16: Create and Verify**
// ```
// Step 1: POST - Create user
// Step 2: GET - Retrieve created user
// Step 3: Verify data matches
// Test Cases:
// ✓ User created successfully
// ✓ GET returns same data
// ✓ IDs match
// ```
test('Chained Request',async()=>{

    const newuser = {
    "userId": 1,
    "id": 101,
    "title": "at nam consequatur ",
    "body": "cupiditate quo est a modi nesciunt"
  }
    const apicontext = await request.newContext()
    const postcall  = await apicontext.post('https://jsonplaceholder.typicode.com/posts/',
        {
            data : newuser
        })
    const postbody = await postcall.json()
        expect(postcall.status()).toBe(201)
    const getcall = await apicontext.get(`https://jsonplaceholder.typicode.com/posts/${postbody.id}`)
    const getbody = await getcall.json()
    expect(getcall.status()).toBe(200)
    expect(postbody.id).toEqual(getbody.id)
})
