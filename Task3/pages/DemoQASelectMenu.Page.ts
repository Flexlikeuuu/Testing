import { Locator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';

export class SelectMenuPage extends BasePage {

    private readonly oldStyleDropDown: Locator;

    constructor(page: Page) {
        super(page, 'https://demoqa.com/select-menu');
        this.oldStyleDropDown = page.locator('#oldSelectMenu');
    }

    async chooseOptionDropDown(text: string): Promise<void> {
        await this.oldStyleDropDown.selectOption(text);
    }

    async getOptionFromDropDown(): Promise<string> {
        return this.oldStyleDropDown.evaluate((el: HTMLSelectElement) => {
            return el.options[el.selectedIndex].text;
    });
}
}