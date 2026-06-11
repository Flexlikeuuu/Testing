import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class DroppablePage extends BasePage {
  private readonly textCenter: Locator;
  private readonly dragElement: Locator;
  private readonly dropElement: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/droppable");
    this.textCenter = page.locator(".text-center");
    this.dragElement = page.locator("#draggable");
    this.dropElement = page.locator(".simple-drop-container #droppable");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Droppable");
  }

  async dragAndDropElement(): Promise<void> {
    await this.dragElement.scrollIntoViewIfNeeded();
    await this.dragElement.dragTo(this.dropElement, { force: true });
  }

  getDropZoneLocator(): Locator {
    return this.dropElement;
  }
}
