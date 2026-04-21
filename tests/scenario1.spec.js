import { test, expect } from '@playwright/test';

test('Scenario 1', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/');
  await page.click('text=Simple Form Demo');

  await expect(page).toHaveURL(/simple-form-demo/);

     const message = "Welcome to TestMu AI";
    const input = page.getByPlaceholder('Please enter your Message');
     const button = page.getByRole('button', { name: 'Get Checked Value' });

let success = false;

  for (let i = 0; i < 3; i++) {
    // fill and click
    await input.fill(message);
    await button.click();

    try {
      // validate input value (as you asked)
      await expect(input).toHaveValue(message, { timeout: 2000 });
      success = true;
      break; // exit loop if success
    } catch (e) {
      console.log(`Retry attempt ${i + 1} failed`);
    }
  }

  if (!success) {
    throw new Error('Input value not retained after 3 attempts');
  }

    // ✅ Step 4: validate output
    await expect(page.locator('#message')).toHaveText(message, {
      timeout: 10000,
    });
});