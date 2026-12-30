import { test, expect, request } from '@playwright/test'
// ## **Level 9: Performance Testing**
// ### **Scenario 18: Response Time**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/posts
// Method: GET
// Test Cases:
// ✓ Response time < 1000ms
// ✓ Multiple requests maintain performance
// ✓ Concurrent requests handling
// ```
test('Perfomance testing', async () => {
    const apicontext = await request.newContext()
    const starttime = Date.now()
    const getresponse = await apicontext.get('https://jsonplaceholder.typicode.com/posts')
    const endtime = Date.now()
    expect(endtime - starttime).toBeLessThan(1000)

    const urls = [
        'https://jsonplaceholder.typicode.com/posts',
        'https://jsonplaceholder.typicode.com/comments',
        'https://jsonplaceholder.typicode.com/users'
    ]
    
    for(let url of urls){
        const starttime = Date.now()
        const response = await apicontext.get(url)
        const endtime = Date.now()
        expect(response.ok()).toBeTruthy()
        expect(endtime-starttime).toBeLessThan(1000)
        
    }
})
