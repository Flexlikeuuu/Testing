import { BasePage } from "../BasePage";
import { expect } from "@playwright/test";

export class ProductsPage extends BasePage {
  constructor(page) {
    super(page, "https://www.saucedemo.com/inventory.html");
    this.logoText = page.locator(".app_logo");
    this.productsGrid = page.locator("#inventory_container");
    this.item = page.locator(".inventory_item");
  }

  async verifyPageOpened() {
    await expect(this.page).toHaveURL(/.*inventory\.html$/);
    await this.checkPageIsOpened(this.logoText, "Swag Labs");
  }

  async getNumberOfItems() {
    return await this.item.count();
  }
}
