import { Locator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';
import { textBoxData } from '../data/constants.json';

export class TextBoxPage extends BasePage {

    private readonly textCenter: Locator;
    private readonly nameField: Locator;
    private readonly emailField: Locator;
    private readonly curAddressField: Locator;
    private readonly perAddressField: Locator;
    private readonly submitButton: Locator;
    private readonly outputText: Locator;


    constructor(page: Page) {
        super(page, 'https://demoqa.com/text-box');
        this.textCenter = page.locator('.text-center');
        this.nameField = page.locator('#userName');
        this.emailField = page.locator('#userEmail');
        this.curAddressField = page.locator('#currentAddress');
        this.perAddressField = page.locator('#permanentAddress');
        this.submitButton = page.locator('#submit');
        this.outputText = page.locator('.border');
    }

    async verifyPageOpened(): Promise<void> {
        await this.checkPageIsOpened(this.textCenter, 'Text Box');
    }

    async fillUserForm(): Promise<void> {
        await this.nameField.fill(textBoxData.FullName);
        await this.emailField.fill(textBoxData.Email);
        await this.curAddressField.fill(textBoxData.CurrentAddress);
        await this.perAddressField.fill(textBoxData.PermanentAddress);
    }

    async clickSubmitButton(): Promise<void> {
        await this.submitButton.click();
    }

    async getResultedText(): Promise<string> {
        return await this.outputText.innerText();
    }

    


    
    
}