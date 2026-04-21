import { test, expect } from '@playwright/test';

test('Scenario 2 - Slider', async ({ page }) => {
  await page.goto('https://www.testmuai.com/selenium-playground/');
  await page.click('text=Drag & Drop Sliders');

  // locate slider with default value 15
  const slider = page.locator('input[value="15"]');

await slider.click();

// keep increasing until it reaches 95
while (true) {
  const value = await slider.inputValue();

  if (Number(value) >= 95) break;

  await slider.press('ArrowRight');
}
  // validate output
  const output = page.locator('#rangeSuccess'); // value display
  await expect(output).toHaveText('95');
});