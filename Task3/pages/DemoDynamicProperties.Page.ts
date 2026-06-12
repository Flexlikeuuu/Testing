import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class DynamicPropertiesPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly enableButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/dynamic-properties");
    this.textCenter = page.locator(".text-center");
    this.enableButton = page.locator("#enableAfter");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Dynamic Properties");
  }

  getEnableButtonLocator(): Locator {
    return this.enableButton;
  }
}
