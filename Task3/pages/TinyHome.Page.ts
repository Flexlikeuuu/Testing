import { Locator, FrameLocator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';
import { EXTERNAL_URLS } from '../data/urls';

export class TinyHomePage extends BasePage {

    private readonly editorFrame: FrameLocator;
    private readonly editorBody: Locator;
    private readonly editButton: Locator;
    private readonly undoButton: Locator;
    private readonly editorText: Locator;

    constructor(page: Page) {
        super(page, EXTERNAL_URLS.tinyClassicDemo);
        this.editorFrame = page.frameLocator('.tox-edit-area__iframe');
        this.editorBody = this.editorFrame.locator('#tinymce');
        this.editButton = page.getByRole('menuitem', {name: 'Edit'});
        this.undoButton = page.getByRole('menuitem', {name: 'Undo'});
        this.editorText = page.locator('.page');
    }

    async inputText(text: string): Promise<void> {
        await this.editorBody.clear();
        await this.editorBody.pressSequentially(text);
    }

    async getTextFromEditor(): Promise<string> {
        return this.editorBody.innerText();
    }

    async undoText(): Promise<void> {
        await this.editButton.click();
        await this.undoButton.click();
    }

    async verifyPageVisible(): Promise<void> {
        await this.checkPageIsOpened(this.editorText, 'Classic editor example');
    }

}