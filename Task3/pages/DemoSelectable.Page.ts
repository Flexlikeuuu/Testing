import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class SelectablePage extends BasePage {
  private readonly textCenter: Locator;
  private readonly itemList: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/selectable");
    this.textCenter = page.locator(".text-center");
    this.itemList = page.locator("#verticalListContainer .list-group-item");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Selectable");
  }

  getItemList(): Locator {
    return this.itemList;
  }

  async selectItem(num: number): Promise<void> {
    await this.itemList.nth(num - 1).click();
  }
}
