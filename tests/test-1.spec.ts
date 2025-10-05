import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await page.locator('[data-test="nav-sign-in"]').click();
  await page.getByTestId('register-link').click();
  await page.getByTestId('first-name').click();
  await page.getByTestId('first-name').fill('Test');
  await page.getByTestId('last-name').click();
  await page.getByTestId('last-name').fill('bhai');
  await page.getByTestId('dob').click();
  await page.getByTestId('dob').fill('2000-02-02');
  await page.getByTestId('street').click();
  await page.getByTestId('street').fill('fotillla city');
  await page.getByTestId('postal_code').click();
  await page.getByTestId('postal_code').fill('565562');
  await page.getByTestId('city').click();
  await page.getByTestId('city').fill('bglore');
  await page.getByTestId('state').click();
  await page.getByTestId('state').fill('Hila');
  await page.getByTestId('country').selectOption('IN');
  await page.getByTestId('phone').click();
  await page.getByTestId('phone').fill('5698965665');
  await page.getByTestId('email').click();
  await page.getByTestId('email').fill('yawartesting1+jmj@gmail.com');
  await page.getByTestId('password').click();
  await page.getByTestId('password').fill('hfgrA@111');
  await page.getByTestId('register-submit').click();
});