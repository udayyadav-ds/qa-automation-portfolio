import { test, expect, Page } from '@playwright/test';

async function loginAsStandardUser(page: Page) {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/inventory\.html/);
}

test.describe('Cart and checkout', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('adding an item updates the cart badge and cart page', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
  });

  test('removing an item empties the cart badge', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });

  test('sorting by price low to high orders the products correctly', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    const prices = await page.locator('[data-test="inventory-item-price"]').allTextContents();
    const numbers = prices.map((p) => parseFloat(p.replace('$', '')));
    expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
  });

  test('checkout without a first name is rejected', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="lastName"]').fill('Yadav');
    await page.locator('[data-test="postalCode"]').fill('452001');
    await page.locator('[data-test="continue"]').click();

    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  test('full checkout completes an order', async ({ page }) => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await expect(page).toHaveURL(/checkout-step-one/);

    const firstName = page.locator('[data-test="firstName"]');
    await expect(async () => {
      await firstName.fill('Uday');
      await expect(firstName).toHaveValue('Uday');
    }).toPass({ timeout: 10000 });

    await page.locator('[data-test="lastName"]').fill('Yadav');
    await page.locator('[data-test="postalCode"]').fill('452001');
    await expect(firstName).toHaveValue('Uday');
    await page.locator('[data-test="continue"]').click();
    await expect(page).toHaveURL(/checkout-step-two/);
    await page.locator('[data-test="finish"]').click();

    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });
});
