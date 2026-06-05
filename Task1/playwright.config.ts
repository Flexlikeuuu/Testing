import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true, 
  reporter: [
    ['html'], 
    ['allure-playwright'] 
  ],
  use: {
    //baseURL: 'https://bookstore.toolsqa.com',
    extraHTTPHeaders: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  },
});