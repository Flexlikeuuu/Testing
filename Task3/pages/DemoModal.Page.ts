import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class ModalsPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly smallModalButton: Locator;
  private readonly smallModalText: Locator;
  private readonly closeModalButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/modal-dialogs");
    this.textCenter = page.locator(".text-center");
    this.smallModalButton = page.locator("#showSmallModal");
    this.smallModalText = page.locator(".modal-body");
    this.closeModalButton = page.locator("#closeSmallModal");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Modal Dialogs");
  }

  async clickSmallModal(): Promise<void> {
    await this.smallModalButton.click();
  }

  getLocatorFromModal(): Locator {
    return this.smallModalText;
  }

  async clickCloseModal(): Promise<void> {
    await this.closeModalButton.click();
  }
}
