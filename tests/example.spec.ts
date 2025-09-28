import { expect, test } from '@playwright/test';

test('Heroku homepage basic checks', async ({ page }) => {
    // Navigate to the Heroku homepage
    await page.goto('https://www.heroku.com/');

    // Verify the page title contains "Heroku"
    await expect(page).toHaveTitle(/Deploying, Managing, and Scaling Apps/);

    const signUpButton = page.getByRole('link', { name: /Sign Up/i });
    await expect(signUpButton).toBeVisible();

    const element = page.locator('xpath=//*[@id="content"]/div/div/section[1]/div/div/div/div[2]/div/div/p[2]');

  // 3️⃣ Assert that it is visible
  await expect(element).toBeVisible();


  
});
