import { test, expect, request } from '@playwright/test'
// ### **Scenario 17: Update and Delete Flow**
// ```
// Step 1: POST - Create post
// Step 2: PUT - Update post
// Step 3: GET - Verify update
// Step 4: DELETE - Remove post
// Step 5: GET - Verify deletion (404)
// Test Cases:
// ✓ Complete CRUD cycle works
// ✓ Each step returns correct status
// ✓ Data consistency maintained
// ```
test('CRUD Operations', async () => {
    const newuser = {
        "userId": 2,
        "id": 102,
        "title": "consequatur ",
        "body": "modi nesciunt"
    }
    const updatedUser = {
        "userId": 4,
        "id": 103,
        "title": "consequatur la vila",
        "body": "modi nesciunt da kila"
    }
    const apicontext = await request.newContext()
    const postres = await apicontext.post('https://jsonplaceholder.typicode.com/posts/', {
        data: newuser
    })
    expect(postres.status()).toBe(201)

    const postBody = await postres.json();
    const postId = postBody.id;
    console.log('Created Post ID:', postId)

    const putRes = await apicontext.put(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
        data: updatedUser
    })

    expect(putRes.status()).toBe(200);

    const putBody = await putRes.json();
    expect(putBody.title).toBe(updatedUser.title);
    expect(putBody.body).toBe(updatedUser.body);
    expect(putBody.userId).toBe(updatedUser.userId);

    const getRes = await apicontext.get(`https://jsonplaceholder.typicode.com/posts/102${postId}`)
    expect(getRes.status()).toBe(200);

    const getBody = await getRes.json();
    expect(getBody.title).toBe(updatedUser.title);
    expect(getBody.body).toBe(updatedUser.body);
    expect(getBody.userId).toBe(updatedUser.userId);

    const deleteRes = await apicontext.delete(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    expect(deleteRes.status()).toBe(200);
    const getAfterDelete = await apicontext.get(`https://jsonplaceholder.typicode.com/posts/${postId}`)
    expect(getAfterDelete.status()).toBe(404)
})
