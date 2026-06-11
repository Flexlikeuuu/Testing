import { Locator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';

export class RadioButtonPage extends BasePage {

    private readonly textCenter: Locator;
    private readonly yesRadio: Locator;
    private readonly successText: Locator;
    private readonly impressiveRadio: Locator;

    constructor(page: Page) {
        super(page, 'https://demoqa.com/radio-button');
        this.textCenter = page.locator('.text-center');
        this.yesRadio = page.locator('#yesRadio');
        this.successText = page.locator('.text-success');
        this.impressiveRadio = page.locator('#impressiveRadio');
    }

    async verifyPageOpened(): Promise<void> {
        await this.checkPageIsOpened(this.textCenter, 'Radio Button');
    }

    async checkYesRadio(): Promise<void> {
        await this.yesRadio.check();
    }

    async getSuccessText(): Promise<string> {
        return await this.successText.innerText();
    }

    async checkImpressiveRadio(): Promise<void> {
        await this.impressiveRadio.click();
    }


     
}