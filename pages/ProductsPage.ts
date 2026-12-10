import { Page, Locator } from "@playwright/test";

export class ProductsPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly productItems: Locator;
  readonly cartIcon: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator(".title");
    this.productItems = page.locator(".inventory_item");
    this.addToCartButton = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]',
    );
    this.cartIcon = page.locator(".shopping_cart_link");
  }

  async getProductCount() {
    return await this.productItems.count();
  }

  async firstProductToCart() {
    await this.addToCartButton.first().click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}