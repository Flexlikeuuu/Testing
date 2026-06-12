import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class ErrorPage extends BasePage {
  private readonly errorText: Locator;

  constructor(page: Page) {
    super(page, "https://the-internet.herokuapp.com/status_codes/500");
    this.errorText = page.locator(".example");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.errorText, "Status Codes");
  }

  async getErrorText(): Promise<string> {
    return this.errorText.innerText();
  }
}
