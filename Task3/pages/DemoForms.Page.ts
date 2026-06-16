import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class FormsPage extends BasePage {
  private readonly practiceForm: Locator;

  constructor(page: Page) {
    super(page, "/forms");
    this.practiceForm = page.locator('a[href="/automation-practice-form"]');
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.practiceForm, "Practice Form");
  }

  async clickPracticeForm(): Promise<void> {
    await this.practiceForm.click();
  }
}
