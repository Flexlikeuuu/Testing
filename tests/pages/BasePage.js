import { expect } from "@playwright/test";

export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {string} [url]
   */
  constructor(page, url = "") {
    this.page = page;
    this.url = url;
  }

  async openPage() {
    await this.page.goto(this.url, { waitUntil: "load" });
  }

  /**
   * Универсальная проверка заголовков или текстовых маркеров страницы
   * @param {import('@playwright/test').Locator} locator
   * @param {string | RegExp} text
   */
  async checkPageIsOpened(locator, text) {
    await expect(locator).toContainText(text);
  }
}
