import { Locator, Page } from "@playwright/test";
import { BasePage } from "./Base.Page";

export interface formUserData {
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
}

export class PracticeFormPage extends BasePage {
  private readonly textCenter: Locator;
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly genderMaleField: Locator;
  private readonly mobileNumberField: Locator;
  private readonly submitButton: Locator;
  private readonly modalTable: Locator;

  constructor(page: Page) {
    super(page, "https://demoqa.com/automation-practice-form");
    this.textCenter = page.locator(".text-center");
    this.firstNameField = page.locator("#firstName");
    this.lastNameField = page.locator("#lastName");
    this.emailField = page.locator("#userEmail");
    this.genderMaleField = page.locator("#gender-radio-1");
    this.mobileNumberField = page.locator("#userNumber");
    this.submitButton = page.locator("#submit");
    this.modalTable = page.locator(".table-responsive");
  }

  async verifyPageOpened(): Promise<void> {
    await this.checkPageIsOpened(this.textCenter, "Practice Form");
  }

  async fillUserData(text: formUserData): Promise<void> {
    await this.firstNameField.fill(text.firstName);
    await this.lastNameField.fill(text.lastName);
    await this.emailField.fill(text.email);
    await this.genderMaleField.check();
    await this.mobileNumberField.fill(text.mobileNumber);
  }

  async clickSubmit(): Promise<void> {
    await this.submitButton.click();
  }

  async getModalLocator(): Promise<Locator> {
    return this.modalTable;
  }
  async getModalValueByLabel(textLabel: string): Promise<Locator> {
    return this.modalTable.locator(`tr:has-text("${textLabel}") td`).nth(1);
  }
}
