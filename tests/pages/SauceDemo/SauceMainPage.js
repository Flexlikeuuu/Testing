import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class SauceMainPage extends BasePage {
  constructor(page) {
    super(page, "https://www.saucedemo.com/");
    this.loginBox = page.locator("#user-name");
    this.passwordBox = page.locator("#password");
    this.loginButton = page.locator("#login-button");
    this.logoText = page.locator(".login_logo");
    this.errorLabel = page.locator(".error-message-container");
  }

  async verifyPageOpened() {
    await this.checkPageIsOpened(this.logoText, "Swag Labs");
  }

  async enterLoginData(login, password) {
    await this.loginBox.fill(login);
    await this.passwordBox.fill(password);
  }

  async pressLoginButton() {
    await this.loginButton.click();
  }

  async tryToLogin(login, password) {
    await this.enterLoginData(login, password);
    await this.pressLoginButton();
  }

  async verifyErrorMessage(errorText) {
    await expect(this.errorLabel).toBeVisible();
    await expect(this.errorLabel).toHaveText(errorText);
  }
}
