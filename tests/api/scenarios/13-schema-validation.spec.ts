import { test, expect, request } from '@playwright/test'
// ## **Level 7: Response Validation**
// ### **Scenario 14: Schema Validation**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/users/1
// Method: GET
// Test Cases:
// ✓ Response matches expected schema
// ✓ All required fields present
// ✓ Data types are correct (string, number, object)
// ✓ Email format validation
// ✓ Nested object validation (address, geo)
// ```
test('Schema Validation', async () => {

    const apicontext = await request.newContext()
    const getresponse = await apicontext.get('https://jsonplaceholder.typicode.com/users/1')
    const responsebody = await getresponse.json()

    expect(getresponse.status()).toBe(200)
    // ✓ Response matches expected schema
    expect(responsebody).toEqual(expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        username: expect.any(String),
        email: expect.any(String),
        address: expect.any(expect.objectContaining({
            street: expect.any(String),
            suite: expect.any(String),
            city: expect.any(String),
            zipcode: expect.any(String),
            geo: expect.any(expect.objectContaining({
                lat: expect.any(String),
                lng: expect.any(String)
            }))
        })),
        phone: expect.any(String),
        website: expect.any(String),
        company: expect.objectContaining({
            name: expect.any(String),
            catchPhrase: expect.any(String),
            bs: expect.any(String)
        })
    }))
    // ✓ Data types are correct
    expect(typeof responsebody.id).toBe(Number)
    expect(typeof responsebody.name).toBe(String)

    // ✓ Email format validation (simple regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    expect(responsebody.email).toMatch(emailRegex);

    // ✓ Nested object validation (address, geo)
    expect(responsebody.address).toHaveProperty('geo')
    expect(responsebody.address.geo).toEqual(expect.objectContaining({
        lat: expect.any(String),
        lng: expect.any(String)
    }));

})
