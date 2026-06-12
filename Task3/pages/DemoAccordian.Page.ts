import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class AccordianPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly section2Heading: Locator;
  private readonly section1Content: Locator;
  private readonly section2Content: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/accordian");
    this.textCenter = page.locator(".text-center");
    this.section2Heading = page
      .locator("//div[@class = 'accordion-item']")
      .nth(1);
    this.section1Content = page.locator(".accordion-body").nth(0);
    this.section2Content = page.locator(".accordion-body").nth(1);
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Accordian");
  }

  async clickSection2(): Promise<void> {
    await this.section2Heading.click();
  }

  async getSection1CollapseState(): Promise<Locator> {
    return this.section1Content;
  }

  async getSection2CollapseState(): Promise<Locator> {
    return this.section2Content;
  }
}
