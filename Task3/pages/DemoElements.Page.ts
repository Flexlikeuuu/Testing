import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export class DemoElementsPage extends BasePage {
  private readonly checkBoxButton: Locator;
  private readonly textBoxButton: Locator;
  private readonly buttonsButton: Locator;
  private readonly uploadDownloadButton: Locator;
  private readonly webTablesButton: Locator;
  private readonly radioButton: Locator;
  private readonly dynamicPropertiesButton: Locator;
  private readonly brokenLinksButton: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/elements");
    this.checkBoxButton = page.locator('//a[@href = "/checkbox"]');
    this.textBoxButton = page.locator('//a[@href = "/text-box"]');
    this.buttonsButton = page.locator('//a[@href = "/buttons"]');
    this.uploadDownloadButton = page.locator('//a[@href = "/upload-download"]');
    this.webTablesButton = page.locator('//a[@href = "/webtables"]');
    this.radioButton = page.locator('//a[@href = "/radio-button"]');
    this.dynamicPropertiesButton = page.locator(
      '//a[@href = "/dynamic-properties"]',
    );
    this.brokenLinksButton = page.locator('//a[@href = "/broken"]');
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.checkBoxButton, "Check Box");
  }

  async clickCheckBox(): Promise<void> {
    await this.checkBoxButton.click();
  }

  async clickTextBox(): Promise<void> {
    await this.textBoxButton.click();
  }

  async clickButtons(): Promise<void> {
    await this.buttonsButton.click();
  }

  async clickUploadDownload(): Promise<void> {
    await this.uploadDownloadButton.click();
  }

  async clickWebTables(): Promise<void> {
    await this.webTablesButton.click();
  }

  async clickRadioButton(): Promise<void> {
    await this.radioButton.click();
  }

  async clickDynamicProperties(): Promise<void> {
    await this.dynamicPropertiesButton.click();
  }
  async clickBrokenLinks(): Promise<void> {
    await this.brokenLinksButton.click();
  }
}
