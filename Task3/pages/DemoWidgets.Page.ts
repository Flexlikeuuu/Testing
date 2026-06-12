import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class WidgetsPage extends BasePage {
  private readonly toolTipsButton: Locator;
  private readonly tabsButton: Locator;
  private readonly accordianButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/widgets");
    this.toolTipsButton = page.locator('//a[@href = "/tool-tips"]');
    this.tabsButton = page.locator('//a[@href = "/tabs"]');
    this.accordianButton = page.locator('//a[@href = "/accordian"]');
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.toolTipsButton, "Tool Tips");
  }

  async clickToolTips(): Promise<void> {
    await this.toolTipsButton.click();
  }

  async clickTabs(): Promise<void> {
    await this.tabsButton.click();
  }

  async clickAccordian(): Promise<void> {
    await this.accordianButton.click();
  }
}
