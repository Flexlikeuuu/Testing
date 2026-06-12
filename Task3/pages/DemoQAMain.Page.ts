import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class DemoMainPage extends BasePage {
  private readonly elementsButton: Locator;
  private readonly alertFrameButton: Locator;
  private readonly widgetsButton: Locator;
  private readonly interactionsButton: Locator;
  private readonly formsButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/");
    this.elementsButton = page.locator('//*[@href = "/elements"]');
    this.alertFrameButton = page.locator('//*[@href = "/alertsWindows"]');
    this.widgetsButton = page.locator('//*[@href = "/widgets"]');
    this.interactionsButton = page.locator('//*[@href = "/interaction"]');
    this.formsButton = page.locator('//*[@href = "/forms"]');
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
