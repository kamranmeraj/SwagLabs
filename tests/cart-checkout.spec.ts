import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import loginData from '../test-data/loginData.json';

test('user can add a product to cart and complete checkout @smoke', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login(loginData.validUser.username, loginData.validUser.password);
  await productsPage.expectLoaded();

  const productName = 'Sauce Labs Backpack';
  await productsPage.addProductToCart(productName);
  await productsPage.openCart();

  await cartPage.expectProductInCart(productName);
  await cartPage.checkout();

  await checkoutPage.enterCustomerDetails('Test', 'User', '400001');
  await checkoutPage.finishOrder();
  await checkoutPage.expectOrderComplete();

  await expect(page).toHaveURL(/checkout-complete/);
});
