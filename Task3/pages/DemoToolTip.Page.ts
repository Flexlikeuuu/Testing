import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class ToolTipsPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly hoverButton: Locator;
  private readonly toolTip: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/tool-tips");
    this.textCenter = page.locator(".text-center");
    this.hoverButton = page.locator("#toolTipButton");
    this.toolTip = page.getByRole("tooltip");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Tool Tips");
  }

  async hoverMouseToButton(): Promise<void> {
    await this.hoverButton.hover();
  }

  getToolTipLocator(): Locator {
    return this.toolTip;
  }
}
