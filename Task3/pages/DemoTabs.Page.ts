import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class TabsPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly originButton: Locator;
  private readonly useButton: Locator;
  private readonly tabOriginTextBody: Locator;
  private readonly tabWhatTextBody: Locator;
  private readonly tabUseTextBody: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/tabs");
    this.textCenter = page.locator(".text-center");
    this.originButton = page.locator("#demo-tab-origin");
    this.useButton = page.locator("#demo-tab-use");
    this.tabOriginTextBody = page.locator("#demo-tabpane-origin");
    this.tabWhatTextBody = page.locator("#demo-tabpane-what");
    this.tabUseTextBody = page.locator("#demo-tabpane-use");
  }
  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Tabs");
  }

  async getTextFromWhatTab(): Promise<string> {
    return this.tabWhatTextBody.innerText();
  }

  async clickOriginButton(): Promise<void> {
    await this.originButton.click();
  }

  async clickUseButton(): Promise<void> {
    await this.useButton.click();
  }

  async getTextFromUseTab(): Promise<string> {
    return this.tabUseTextBody.innerText();
  }

  async getTextFromOriginTab(): Promise<string> {
    return this.tabOriginTextBody.innerText();
  }
}
