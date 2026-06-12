import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class BrokenLinksPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly brokenLinkButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/broken");
    this.textCenter = page.locator(".text-center");
    this.brokenLinkButton = page.locator(
      '//*[@href="http://the-internet.herokuapp.com/status_codes/500"]',
    );
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Broken Links - Images");
  }

  async clickBrokenLink(): Promise<void> {
    await this.brokenLinkButton.click();
  }
}
