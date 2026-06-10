import { test, expect } from '@playwright/test';

const url = 'https://testpages.eviltester.com/apps/simulated-login/';

test('Log in via Cookies', async ({page, context}) => {
  await page.goto(url);
  await expect(page.locator('#loginh')).toHaveText('You can login');

  await context.addCookies([
    {
        name: 'loggedin',
        value: 'Admin',
        domain: 'testpages.eviltester.com',
        path: '/'
    }
  ]);

  await page.reload();

  await expect(page.locator('#adminh')).toHaveText("You are Admin");
});