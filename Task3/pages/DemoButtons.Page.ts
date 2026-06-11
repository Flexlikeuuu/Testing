import { Locator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';

export class DemoButtonsPage extends BasePage {
    private readonly textCenter: Locator;
    private readonly dblClickButton: Locator;
    private readonly rClickButton: Locator;
    private readonly clickButton: Locator;
    private readonly dblClickMessage: Locator;
    private readonly rClickMessage: Locator;
    private readonly clickMessage: Locator;

    constructor(page: Page) {
        super(page, 'https://demoqa.com/buttons');
        this.textCenter = page.locator('.text-center');
        this.dblClickButton = page.locator('#doubleClickBtn');
        this.rClickButton = page.locator('#rightClickBtn');
        this.clickButton = page.locator("//button[contains(@class, 'btn-primary')][(text() ='Click Me')]");
        this.dblClickMessage = page.locator('#doubleClickMessage');
        this.rClickMessage = page.locator('#rightClickMessage');
        this.clickMessage = page.locator('#dynamicClickMessage');
    }

    async verifyPageOpened(): Promise<void> {
        await this.checkPageIsOpened(this.textCenter, 'Buttons');
    } 

    async dblClick(): Promise<void> {
        await this.dblClickButton.dblclick();
    }

    async isDblClickMessageVisible(): Promise<boolean> {
        return await this.dblClickMessage.isVisible();
    }

    async rClick(): Promise<void> {
        await this.rClickButton.click({ button: 'right'});
    }

    async isRClickMessageVisible(): Promise<boolean> {
        return await this.rClickMessage.isVisible();
    }

    async clickSimpleButton(): Promise<void> {
        await this.clickButton.click();
    }

    async isClickMessageVisible(): Promise<boolean> {
        return await this.clickMessage.isVisible();
    }
}