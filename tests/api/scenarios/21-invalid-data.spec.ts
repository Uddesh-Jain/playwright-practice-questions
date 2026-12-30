import { test, expect, request, errors } from '@playwright/test'
// ### **Scenario 21: Invalid Data**
// ```
// Endpoint: https://jsonplaceholder.typicode.com/posts
// Method: POST
// Invalid payloads:
// - Malformed JSON
// - Wrong data types
// - Missing required fields
// - Extra unknown fields
// Test Cases:
// ✓ Proper error messages
// ✓ Appropriate status codes
// ✓ No server crashes


