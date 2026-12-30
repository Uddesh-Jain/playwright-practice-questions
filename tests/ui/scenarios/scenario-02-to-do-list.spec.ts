/*
ðŸ”¹ Scenario:
You're testing a "To-Do List" web app with the following features:

Add new to-do items

Mark them as complete

Delete items

Verify item count

ðŸŽ¯ Your Task:
Write a Playwright test that:

Navigates to the /todo page.

Adds three new tasks:

"Buy groceries"

"Read a book"

"Walk the dog"

Marks the second task ("Read a book") as completed.

Deletes the first task ("Buy groceries").

Asserts that:

Only two tasks remain.

The remaining tasks are:

âœ… "Read a book" (marked complete)

â¬œ "Walk the dog" (incomplete)

ðŸ§ª Assumed HTML Structure:
html
Copy
Edit
<input id="new-task-input" />
<button id="add-task">Add</button>

<ul id="task-list">
  <li>
    <span class="task-label">Walk the dog</span>
    <button class="complete-task">Complete</button>
    <button class="delete-task">Delete</button>
  </li>
</ul>

<div id="task-count">Total: 3</div>
âœ… Bonus Tasks (optional):
Test input field is cleared after adding a task.

Take a screenshot after all tasks are updated.

Test that trying to add an empty task shows an error.
*/
import { test, Page, expect } from "@playwright/test"

test('Scenario 2', async ({ page }) => {
    const tasks: string[] = [];

    await page.goto("/todo");
    tasks.push("Buy groceries")
    tasks.push("Read a book")
    tasks.push("Walk the dog")
    console.log(tasks)

    //Add task
    for (const task of tasks) {
        await page.fill('#new_task_input', task)
        await page.click('#add_task');

        await expect(page.locator('#new_task_input')).toHaveValue('');
    }

    //Complete Read a Book
    const readtask = page.locator('li', { hasText: 'Read a book' })
    await readtask.locator('.complete_task').click()

    //Delete Groceries
    const Buytask = page.locator('li', { hasText: "Buy groceries" })
    await Buytask.locator('.delete_task').click();

    //Verify only 2 item remains
    const tohaveitem = page.locator('.total_item')
    expect(tohaveitem).toHaveCount(2);

    // Verify task statuses
    await expect(page.locator('li', { hasText: 'Read a book' })).toHaveClass(/completed/);
    await expect(page.locator('li', { hasText: 'Walk the dog' })).not.toHaveClass(/completed/);

    //Take Screenshot
    await page.screenshot({path:'todo_final.png'})

})
