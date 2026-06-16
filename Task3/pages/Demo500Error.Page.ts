import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";
import { EXTERNAL_URLS } from "../data/urls";

export class ErrorPage extends BasePage {
  private readonly errorText: Locator;

  constructor(page: Page) {
    super(page, EXTERNAL_URLS.statusCode500);
    this.errorText = page.locator(".example");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.errorText, "Status Codes");
  }

  async getErrorText(): Promise<string> {
    return this.errorText.innerText();
  }
}
