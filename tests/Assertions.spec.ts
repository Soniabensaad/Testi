import { test, expect } from '@playwright/test';

test ('to be hidden', async({page}) =>
{
      await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
      await expect(page.locator('[id="finish"]')).toBeHidden();
      await page.close();

})

test('to be present', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');

  // Add two elements
  await page.locator('button:has-text("Add Element")').click();
  await page.locator('button:has-text("Add Element")').click();

  // Now there should be 2 Delete buttons
  const deleteButtons = page.locator('[onclick="deleteElement()"]');
  await expect(deleteButtons).toHaveCount(2);

  // Click one Delete button
  await deleteButtons.first().click();

  // Verify only 1 Delete button remains
  await expect(deleteButtons).toHaveCount(1);
});

test('to be enable', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  const input = page.locator('#input-example input');

  // Check that the input is initially disabled
  await expect(input).toBeDisabled();

  // Click the Enable button
  await page.locator('#input-example button').click();

  // Wait for input to become enabled
  await expect(input).toBeEnabled();
});

test('to have text', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  const input =  page.locator('#input-example button')
  await page.locator('#input-example button').click();

  // Wait for input to become enabled
  await expect(input).toHaveText('Disable');
  await page.locator('#input-example button').click();
  await expect(input).toHaveText('Enable')
  await page.close();
});
;

test('to have attribute', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

  const input = page.locator('#input-example input');

  await expect(input).toHaveAttribute('type', 'text');
await expect(input).toHaveAttribute('disabled', '');


});

test('to have url', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  //full url

  await expect(page).toHaveURL('https://the-internet.herokuapp.com/dynamic_controls');
//partial url
await expect(page).toHaveURL(/dynamic_controls/)
await page.close()

});

test('to have title', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  //full url

  await expect(page).toHaveTitle('The Internet');
//partial url
await expect(page).toHaveTitle(/.*The Internet/)
await page.close()

});

test('to have screenshot', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  //full url

  await expect(page).toHaveScreenshot()
  await page.close()
});
