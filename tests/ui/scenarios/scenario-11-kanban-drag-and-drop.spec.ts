import{test, expect} from "@playwright/test"

/*
Scenario: A Kanban board with draggable task cards.

Tasks:

Drag a card from "To Do" to "In Progress".

Assert that the card appears under "In Progress".
*/
test('drag task card from To Do to In Progress', async ({ page }) => {
  await page.goto('https://yourkanbanboard.com'); // Replace with actual Kanban board URL

  const source = page.locator('#task-1')
  const target = page.locator('#in-progress')

  await source.dragTo(target);

  const movedCard = target.locator('#task1')
  await expect(movedCard).toBeVisible();
})
