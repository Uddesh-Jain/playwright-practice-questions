import { test, expect, request } from '@playwright/test'
// ### **Scenario 13: Token-Based Auth (ReqRes)**
// ```
// Endpoint: https://reqres.in/api/register
// Method: POST
// Request Body:
// {
//   "email": "eve.holt@reqres.in",
//   "password": "pistol"
// }
// Test Cases:
// ✓ Token is returned
// ✓ Token is not empty
// ✓ Save token for future requests
test('Token Based Auth', async () => {
    const apicontext = await request.newContext() 
    const body = {
        "email": "eve.holt@reqres.in",
        "password": "pistol"
    }
    const postresponse = await apicontext.post('https://reqres.in/api/register',{
        data : body
    })
    const postjson = await postresponse.json()
    // ✓ Token is returned
    expect(postjson).toHaveProperty('token')
    // ✓ Save token for future requests
    const token = await postjson.token
    process.env.AUTH_TOKEN = token
    // ✓ Token is not empty
    expect(token).not.toBe('')

})
