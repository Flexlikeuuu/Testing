import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class DemoMainPage extends BasePage {
  private readonly elementsButton: Locator;
  private readonly alertFrameButton: Locator;
  private readonly widgetsButton: Locator;
  private readonly interactionsButton: Locator;
  private readonly formsButton: Locator;

  constructor(page: Page) {
    super(page, "/");
    this.elementsButton = page.locator('a[href="/elements"]');
    this.alertFrameButton = page.locator('a[href="/alertsWindows"]');
    this.widgetsButton = page.locator('a[href="/widgets"]');
    this.interactionsButton = page.locator('a[href="/interaction"]');
    this.formsButton = page.locator('a[href="/forms"]');
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.elementsButton, "Elements");
  }

  async clickElements(): Promise<void> {
    await this.elementsButton.click();
  }

  async clickAlerts(): Promise<void> {
    await this.alertFrameButton.click();
  }

  async clickWidgets(): Promise<void> {
    await this.widgetsButton.click();
  }

  async clickInteraction(): Promise<void> {
    await this.interactionsButton.click();
  }

  async clickForms(): Promise<void> {
    await this.formsButton.click();
  }
}
