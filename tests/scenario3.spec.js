import { test, expect } from '@playwright/test';

test('Scenario 3 - Input Form Submit', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/');
  await page.click('text=Input Form Submit');

  // Step 2: Click submit without filling
  await page.click('button:has-text("Submit")');

  // Step 3: Validate HTML5 validation message (Name field)
  const nameField = page.locator('input[name="name"]');
  const validationMessage = await nameField.evaluate(el => el.validationMessage);

  // Step 4: Fill all fields
  await page.fill('input[name="name"]', 'Test User');
//  await page.fill('input[name="email"]', 'test@test.com');
  await page.fill('input[name="password"]', 'Test@123');
  await page.fill('input[name="company"]', 'Test Company');
  await page.fill('input[name="website"]', 'https://example.com');

  // Step 5: Select country
  await page.selectOption('select[name="country"]', { label: 'United States' });

  await page.fill('input[name="city"]', 'New York');

  // Step 6: Submit form
  await page.click('button:has-text("Submit")');

  // Step 7: Validate success message
  await expect(page.locator('.success-msg')).toHaveText(
    'Thanks for contacting us, we will get back to you shortly.'
  );
});