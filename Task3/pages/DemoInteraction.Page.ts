import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class InteractionsPage extends BasePage {
  private readonly dropPableButton: Locator;
  private readonly selectableButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/interaction");
    this.dropPableButton = page.locator('//a[@href = "/droppable"]');
    this.selectableButton = page.locator('//a[@href = "/selectable"]');
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.dropPableButton, "Droppable");
  }

  async clickDroppableButton(): Promise<void> {
    await this.dropPableButton.click();
  }

  async clickSelectableButton(): Promise<void> {
    await this.selectableButton.click();
  }
}
