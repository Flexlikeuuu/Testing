import { test, expect } from "@playwright/test";
import { SauceMainPage } from "./pages/SauceDemo/SauceMainPage";
import {
  loginData,
  invalidData,
  errorText,
  finishText,
  alertsResultText,
} from "../data/data.json";
import { ProductsPage } from "./pages/SauceDemo/ProductsPage";
import { DynamicLoadedPage } from "./pages/HeroKuapp/DynamicLoadedPage";
import { AlertsPage } from "./pages/HeroKuapp/AlertsPage";

test.describe("SauceDemo tests", () => {
  test.beforeEach(async ({ page }) => {
    const sauceMainPage = new SauceMainPage(page);
    await sauceMainPage.openPage();
    await sauceMainPage.verifyPageOpened();
  });

  test("Authorization", async ({ page }) => {
    const sauceMainPage = new SauceMainPage(page);
    await sauceMainPage.enterLoginData(loginData.login, loginData.password);
    await sauceMainPage.pressLoginButton();
    const productsPage = new ProductsPage(page);
    await productsPage.verifyPageOpened();
    expect(await productsPage.getNumberOfItems()).toBeGreaterThan(1);
  });

  test("Invalid Authorization", async ({ page }) => {
    const sauceMainPage = new SauceMainPage(page);
    await sauceMainPage.tryToLogin(invalidData.username, invalidData.password);
    await sauceMainPage.verifyPageOpened();
    await sauceMainPage.verifyErrorMessage(errorText);
  });
});

test.describe("Herokuapp", () => {
  test.beforeEach(async ({ page }) => {
    const dynamicLoadedPage = new DynamicLoadedPage(page);
    await dynamicLoadedPage.openPage();
    await dynamicLoadedPage.verifyPageOpened();
  });

  test("Dynamic Content", async ({ page }) => {
    const dynamicLoadedPage = new DynamicLoadedPage(page);
    await dynamicLoadedPage.startLoading();
    await dynamicLoadedPage.checkLoaderVisible();
    await dynamicLoadedPage.checkLoaderHidden();
    await dynamicLoadedPage.checkFinishText(finishText);
  });
});

test.only("Herokuapp Alerts", async ({ page }) => {
  const alertsPage = new AlertsPage(page);
  await alertsPage.openPage();
  await alertsPage.verifyPageOpened();
  await alertsPage.clickAlertButtonAndAcceptAlert();
  await alertsPage.checkResultText(alertsResultText);
});
