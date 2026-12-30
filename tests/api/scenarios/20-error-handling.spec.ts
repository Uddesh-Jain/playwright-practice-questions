import { test, expect, request, errors } from '@playwright/test'
// ## **Level 10: Error Handling**
// ### **Scenario 20: Network Errors**
// ```
// Test Cases:
// ✓ Handle timeout scenarios
// ✓ Handle invalid URLs
// ✓ Handle connection refused
// ✓ Retry logic for failed requests
// ```
test('Error Handling', async ({ page }) => {
    const apicontext = await request.newContext()
    const url = 'https://jsonplaceholder.typicode.com/photos'
    const getrespons = await apicontext.get(url, { timeout: 1000 })
    const jsonresp = await getrespons.json()
    // ✓ Handle invalid URLs
    page.on('request', request => {
        const rurl = request.url()
        if (rurl != url) {
            throw new Error('Invalid url')
        }
    })
    // ✓ Handle connection refused
    try {
        if (!getrespons.ok()) {
            console.log(`Request failed with status ${getrespons.status()}`)
        }
    } catch (error) {
        console.error('Connection error');
    }
    // ✓ Retry logic for failed requests
    let urll = 'https://jsonplaceholer.typicode.com/pho'
    let retries = 3
    const delay = 2000

    let response;
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            response = await apicontext.get(urll, { timeout: 5000 })
            if (response.ok()) {
                console.log(`Passed on response ${attempt}`)
            } else {
                console.warn(`Failed with status ${response.status()}`)
            }
        } catch (error) {
            console.error(`rror on attempt ${attempt}`)
        }
        if (attempt < retries) {
            console.log(`Retrying in ${delay / 1000} seconds...`)
            await new Promise(res => setTimeout(res, delay))
        }
    }

    //  Validate URL format
    const isValidUrl = /^https?:\/\/[^\s/$.?#].[^\s]*$/.test(url);
    if (!isValidUrl) {
        throw new Error(`Invalid URL format: ${url}`);
    }

    // Validate endpoint pattern (optional business rule)
    if (!url.endsWith('/photos')) {
        console.warn(`URL does not match expected endpoint pattern: ${url}`);
        // You can fail early or continue with retries
    }

})
