import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';
import path from 'path';

export class DownloadUploadPage  extends BasePage {
    private readonly textCenter: Locator;
    private readonly chooseFile: Locator;
    private readonly uploadedFilePath: Locator;

    constructor(page: Page) {
        super(page, 'https://demoqa.com/upload-download');
        this.textCenter = page.locator('.text-center');
        this.chooseFile = page.locator('#uploadFile');
        this.uploadedFilePath = page.locator('#uploadedFilePath');
    }

    async verifyPageOpened(): Promise<void> {
        await this.checkPageIsOpened(this.textCenter, 'Upload and Download');
    } 

    async uploadFile(fileName: string): Promise<void> {
        const filePath = path.resolve(__dirname, '../files/', fileName);
        await this.chooseFile.setInputFiles(filePath);
    }

    async getFilePathText(): Promise<string> {
        return await this.uploadedFilePath.innerText();
    }

    
}