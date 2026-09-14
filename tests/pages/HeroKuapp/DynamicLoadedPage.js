import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class DynamicLoadedPage extends BasePage {
  constructor(page) {
    super(page, "https://the-internet.herokuapp.com/dynamic_loading/1");
    this.startButton = page.locator("#start button");
    this.loader = page.locator("#loading");
    this.finishElement = page.locator("#finish");
  }

  async verifyPageOpened() {
    await this.checkPageIsOpened(this.startButton, "Start");
  }

  async startLoading() {
    await this.startButton.click();
  }

  async checkLoaderVisible() {
    await expect(this.loader).toBeVisible();
  }

  async checkLoaderHidden() {
    await expect(this.loader).toBeHidden({ timeout: 10000 });
  }

  async checkFinishText(text) {
    await expect(this.finishElement).toHaveText(text);
  }
}
