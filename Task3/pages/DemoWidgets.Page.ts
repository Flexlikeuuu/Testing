import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class WidgetsPage extends BasePage {
  private readonly toolTipsButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/widgets");
    this.toolTipsButton = page.locator('//a[@href = "/tool-tips"]');
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.toolTipsButton, "Tool Tips");
  }

  async clickToolTips(): Promise<void> {
    await this.toolTipsButton.click();
  }
}
