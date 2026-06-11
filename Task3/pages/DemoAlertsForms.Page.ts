import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class AlertsFormsPage extends BasePage {
  private readonly alertsButton: Locator;
  private readonly modalButton: Locator;
  private readonly framesButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/alertsWindows");
    this.alertsButton = page.locator('//a[@href = "/alerts"]');
    this.modalButton = page.locator('//a[@href = "/modal-dialogs"]');
    this.framesButton = page.locator('//a[@href = "/frames"]');
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.alertsButton, "Alerts");
  }

  async clickAlertsButton(): Promise<void> {
    await this.alertsButton.click();
  }

  async clickModalButton(): Promise<void> {
    await this.modalButton.click();
  }

  async clickFramesButton(): Promise<void> {
    await this.framesButton.click();
  }
}
