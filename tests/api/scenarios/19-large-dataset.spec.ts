import { test, expect, request } from '@playwright/test'
// ### **Scenario 19: Large Dataset**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/photos
// Method: GET (returns 5000 items)
// Test Cases:
// ✓ Can handle large response
// ✓ Response time acceptable
// ✓ No timeout errors
// ✓ Memory usage acceptable
test('Largest Dataset', async () => {
    const apicontext = await request.newContext()
    const starttime = Date.now()
    const initialmemory = process.memoryUsage().heapUsed
    const getresp = await apicontext.get('https://jsonplaceholder.typicode.com/photos', { timeout: 10000 })
    const endtime = Date.now()
    const finalmemory = process.memoryUsage().heapUsed
    const responsejson = await getresp.json()
    expect(getresp.status()).toBe(200)
    // ✓ Response time acceptable
    expect(endtime - starttime).toBeLessThan(2000)
    // ✓ Memory usage acceptable
    expect(finalmemory-initialmemory).toBeLessThan(100)
    // ✓ Can handle large response
    const sample = responsejson[0]
    expect(sample).toHaveProperty('albumId')
    expect(sample).toHaveProperty('title')

})


