import { FrameLocator, Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class FramesPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly iFrameLocator: FrameLocator;
  private readonly frameBody: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/frames");
    this.textCenter = page.locator(".text-center");
    this.iFrameLocator = page.frameLocator("#frame1");
    this.frameBody = this.iFrameLocator.locator("#sampleHeading");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Frames");
  }

  async getTextFromFrame(): Promise<string> {
    return await this.frameBody.innerText();
  }
}
