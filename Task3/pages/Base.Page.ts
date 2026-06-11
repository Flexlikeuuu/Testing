import { Page, expect, Locator } from '@playwright/test';

export class BasePage {

    protected readonly page: Page;
    protected readonly url: string;
    constructor(page: Page, url: string) {
        this.page = page;
        this.url = url;
    }

    async openPage(): Promise<void> {
        await this.page.goto(this.url);
    };

    async checkPageIsOpened(locator: Locator, text: string): Promise<void> {
        await expect(locator).toHaveText(text);
    }
}   