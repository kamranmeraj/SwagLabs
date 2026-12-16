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

  await loginPage.navigateToLoginPage();
  await loginPage.login(loginData.validUser.username, loginData.validUser.password);
  await expect(productsPage.pageTitle).toHaveText('Products');

  const productName = 'Sauce Labs Backpack';
  await productsPage.firstProductToCart();
  await productsPage.openCart();

  await cartPage.expectProductInCart(productName);
  await cartPage.checkout();

  await checkoutPage.enterCustomerDetails('Test', 'User', '400001');
  await checkoutPage.finishOrder();
  await checkoutPage.expectOrderComplete();

  await expect(page).toHaveURL(/checkout-complete/);
});
