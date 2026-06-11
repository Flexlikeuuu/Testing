import { Locator, Page, expect } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class AlertsPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly alertButton: Locator;
  private readonly confirmAlertButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/alerts");
    this.textCenter = page.locator(".text-center");
    this.alertButton = page.locator("#alertButton");
    this.confirmAlertButton = page.locator("#confirmButton");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Alerts");
  }

  async clickAlertButtonAndAccept(): Promise<void> {
    this.page.once("dialog", async (dialog) => {
      expect(dialog.type()).toBe("alert");
      await dialog.accept();
    });
    await this.alertButton.click();
  }

  async clickConfirmAlertAndCancel(): Promise<void> {
    this.page.once("dialog", async (dialog) => {
      expect(dialog.type()).toBe("confirm");
      await dialog.dismiss();
    });
    await this.confirmAlertButton.click();
  }
}
