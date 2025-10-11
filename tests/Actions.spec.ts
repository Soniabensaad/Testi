import { test, expect } from '@playwright/test';
import { validateHeaderValue } from 'http';

test ('texbox', async ({page}) =>
{
    await page.goto('https://the-internet.herokuapp.com/login')
    await page.locator('[id="username"]').fill('tomsmith')
    await page.locator('[id="password"]').pressSequentially('SuperSecretPassword!', {delay:200})
    await page.locator('[id="password"]').press('Enter')
    await page.close()

})


test('click', async ({ page }) => {
  await page.goto('https://play1.automationcamp.ir/mouse_events.html');

  // single click
  await page.locator('#click_area').click();
  await expect(page.locator('#click_type')).toHaveText('Click');

  // double click (✅ should be on #click_area, not #click_type)
  await page.locator('#click_area').dblclick();
  await expect(page.locator('#click_type')).toHaveText('Double-Click');

  // right click
  await page.locator('#click_area').click({ button: 'right' });
  await expect(page.locator('#click_type')).toHaveText('Right-Click');

  // no need for page.close(), Playwright cleans up automatically
});


test('radio', async ({ page }) => {
  await page.goto('http://test.rubywatir.com/radios.php');
  await page.locator('[class="radioclass"]').check()
  await expect(page.locator('[id="radioId"]')).not.toBeChecked()
  await page.locator('[id="radioId"]').check()
  await expect(page.locator('[id="radioId"]')).toBeChecked()

  
});

test('checkbox', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/checkboxes');
  await page.locator("(//*[@type='checkbox'])[1]").uncheck()
  await expect(page.locator("(//*[@type='checkbox'])[1]")).not.toBeChecked()
  await page.locator("(//*[@type='checkbox'])[1]").check()
  await expect(page.locator("(//*[@type='checkbox'])[1]").isChecked).toBeTruthy()

  
});

test('dropdown', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  // by value
  await page.selectOption('#dropdown', { value: '1' });

  // by label
  await page.selectOption('#dropdown', { label: 'Option 2' });

  // by index
  await page.selectOption('#dropdown', { index: 2 });
});


test('multiselect', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/dropdown');

  // by value
  await page.selectOption('#dropdown', { value: '1' });

  // by label
  await page.selectOption('#dropdown', { label: 'Option 2' });

  // by index
  await page.selectOption('#dropdown', { index: 2 });
});

test('dynamic', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Register.html');

  // Handle cookie banner if present
  const consentButton = page.locator('text=Do not consent');
  if (await consentButton.isVisible().catch(() => false)) {
    await consentButton.click();
  }

  // Now interact with the dynamic dropdown
  await page.locator('#msdd').click();
  await page.locator('text=Bulgarian').click();

  // (Optional) assertion to verify it worked
  const selected = page.locator('#msdd .ui-autocomplete-multiselect-item');
  await expect(selected).toContainText('Bulgarian');
});

test('alert', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.on('dialog', async (dialog) => {
    const alertMessage = dialog.message();
    expect(alertMessage).toBe('I am a JS Alert');
    await dialog.accept();
  });

  // Trigger alert (outside the dialog handler)
  await page.locator('[onclick="jsAlert()"]').click();

  // Assert result text
  await expect(page.locator('[id="result"]')).toHaveText('You successfully clicked an alert');
});

test('confirmation', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.on('dialog', async (dialog) => {
    const alertMessage = dialog.message();
    expect(alertMessage).toBe('I am a JS Confirm');
    await dialog.accept(); // click OK
  });

  // Trigger confirm alert
  await page.locator('[onclick="jsConfirm()"]').click();

  // Assert result text
  await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});

test('cancel', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.locator('[onclick="jsConfirm()"]').click();


  page.on('dialog', async (dialog) => {
    const alertMessage = dialog.message();
    expect(alertMessage).toBe('I am a JS Confirm');
    await dialog.dismiss(); //cancel 
  });

 

  // Assert result text
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});

test.only('confirmationpromptalert', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Register dialog handler BEFORE clicking
  page.on('dialog', async (dialog) => {
    const alertMessage = dialog.message();
    expect(alertMessage).toBe('I am a JS prompt');
    await dialog.accept('hello'); // type into prompt + accept
  });

  // Trigger prompt
  await page.locator('[onclick="jsPrompt()"]').click();

  // Assert result text
  await expect(page.locator('#result')).toHaveText('You entered: hello');
});

test.only('cancelprompt alert', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Register handler first
  page.on('dialog', async (dialog) => {
    const alertMessage = dialog.message();
    expect(alertMessage).toBe('I am a JS prompt');
    await dialog.dismiss(); // cancel
  });

  // Trigger prompt
  await page.locator('[onclick="jsPrompt()"]').click();

  // Assert result text
  await expect(page.locator('#result')).toHaveText('You entered: null');
});


test('frames', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/nested_frames');

  // Select the bottom frame
  const bottomFrame = page.frameLocator('frame[name="frame-bottom"]');

  // Assert the text inside the bottom frame
  await expect(bottomFrame.locator('body')).toHaveText('BOTTOM');
});
