import { Locator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';

export class CheckBoxPage extends BasePage {

    private readonly textCenter: Locator;
    private readonly expandButton: Locator;
    private readonly desktopOption: Locator;
    private readonly desktopCheckbox: Locator;
    private readonly resultText: Locator;

    constructor(page: Page) {
        super(page, 'https://demoqa.com/check-box');
        this.textCenter = page.locator('.text-center');
        this.expandButton = page.locator('.rc-tree-switcher');
        this.desktopOption = page.getByTitle('Desktop');
        this.desktopCheckbox = page.getByLabel('Select Desktop');
        this.resultText = page.locator('#result');
    }

    async verifyPageOpened(): Promise<void> {
        await this.checkPageIsOpened(this.textCenter, 'Check Box');
    }

    async expandAllClick(): Promise<void> {
        await this.expandButton.click();
    }

    async isOptionsVisible():Promise<boolean> {
        return this.desktopOption.isVisible();
    }

    async checkDesktopCheckBox(): Promise<void> {
        await this.desktopCheckbox.check();
    } 

    async getResultedText(): Promise<string> {
        return await this.resultText.innerText();
    }


   
}