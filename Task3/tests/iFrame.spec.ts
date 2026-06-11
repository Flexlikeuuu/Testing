import { test, expect } from '@playwright/test';
import { TinyHomePage } from '../pages/TinyHome.Page';
import { generateRandomString } from '../utils/utils';
import { defaultTextEditor } from '../data/constants.json';

console.log(defaultTextEditor);

const randomString: string = generateRandomString();

test('iFrame interaction', async ({page}) => {
    const tinyPage = new TinyHomePage(page);
    await tinyPage.openPage();
    await tinyPage.verifyPageVisible();

    await tinyPage.inputText(randomString);
    expect(await tinyPage.getTextFromEditor()).toBe(randomString);

    await tinyPage.undoText();

    expect(await tinyPage.getTextFromEditor()).toContain(defaultTextEditor);
});