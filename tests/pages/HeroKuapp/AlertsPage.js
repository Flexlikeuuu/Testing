import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class AlertsPage extends BasePage {
  constructor(page) {
    super(page, "https://the-internet.herokuapp.com/javascript_alerts");
    this.mainText = page.locator(".example h3");
    this.buttonAlert = page.locator("[onclick ='jsConfirm()']");
    this.resultLabel = page.locator("#result");
  }
  async verifyPageOpened() {
    await this.checkPageIsOpened(this.mainText, "JavaScript Alerts");
  }
  async clickAlertButtonAndAcceptAlert() {
    this.page.on("dialog", (dialog) => dialog.accept());
    await this.buttonAlert.click();
  }
  async checkResultText(text) {
    await expect(this.resultLabel).toBeVisible();
    await expect(this.resultLabel).toHaveText(text);
  }
}
