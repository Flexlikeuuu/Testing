import { test, expect } from "@playwright/test";
import { SelectMenuPage } from "../pages/DemoQASelectMenu.Page";
import { DemoMainPage } from "../pages/DemoQAMain.Page";
import { DemoElementsPage } from "../pages/DemoElements.Page";
import { TextBoxPage } from "../pages/DemoTextBox.Page";
import {
  textBoxData,
  checkBoxResultText,
  fileNameUpload,
  webTablesData,
  frameText,
  toolTipText,
  dragDropText,
} from "../data/constants.json";
import { CheckBoxPage } from "../pages/DemoCheckBox.Page";
import { DemoButtonsPage } from "../pages/DemoButtons.Page";
import { DownloadUploadPage } from "../pages/DemoDownloadUpload.Page";
import { WebTablePage } from "../pages/DemoWebTables.Page";
import { RadioButtonPage } from "../pages/DemoRadioButton.Page";
import { AlertsFormsPage } from "../pages/DemoAlertsForms.Page";
import { AlertsPage } from "../pages/DemoAlerts.Page";
import { ModalsPage } from "../pages/DemoModal.Page";
import { FramesPage } from "../pages/DemoFrames.Page";
import { WidgetsPage } from "../pages/DemoWidgets.Page";
import { ToolTipsPage } from "../pages/DemoToolTip.Page";
import { InteractionsPage } from "../pages/DemoInteraction.Page";
import { DroppablePage } from "../pages/DemoDroppable.Page";

test.describe("Select Menu Interaction", async () => {
  test("Select Element", async ({ page }) => {
    const myPage = new SelectMenuPage(page);

    await myPage.openPage();
    await myPage.chooseOptionDropDown("Purple");
    expect(await myPage.getOptionFromDropDown()).toBe("Purple");

    await myPage.chooseOptionDropDown("Magenta");
    expect(await myPage.getOptionFromDropDown()).toBe("Magenta");
  });
});

test.describe("DemoQA interaction with elements", async () => {
  test.beforeEach(async ({ page }) => {
    const demoMainPage = new DemoMainPage(page);
    await demoMainPage.openPage();
    await demoMainPage.verifyPageOpened();
    await demoMainPage.clickElements();
  });

  test("Text Box Form", async ({ page }) => {
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.verifyPageOpened();
    await elementsPage.clickTextBox();

    const textBoxPage = new TextBoxPage(page);
    await textBoxPage.verifyPageOpened();
    await textBoxPage.fillUserForm();
    await textBoxPage.clickSubmitButton();

    const outputText = await textBoxPage.getResultedText();
    expect(outputText).toContain(textBoxData.Email);
    expect(outputText).toContain(textBoxData.FullName);
    expect(outputText).toContain(textBoxData.CurrentAddress);
    expect(outputText).toContain(textBoxData.PermanentAddress);
  });

  test("CheckBox interaction", async ({ page }) => {
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.clickCheckBox();

    const checkBoxPage = new CheckBoxPage(page);
    await checkBoxPage.expandAllClick();
    expect(await checkBoxPage.isOptionsVisible()).toBe(true);

    await checkBoxPage.checkDesktopCheckBox();
    expect(await checkBoxPage.getResultedText()).toContain(checkBoxResultText);
  });

  test("Button Click Types", async ({ page }) => {
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.clickButtons();

    const buttonsPage = new DemoButtonsPage(page);
    await buttonsPage.verifyPageOpened();
    await buttonsPage.dblClick();
    expect(await buttonsPage.isDblClickMessageVisible()).toBe(true);

    await buttonsPage.rClick();
    expect(await buttonsPage.isRClickMessageVisible()).toBe(true);

    await buttonsPage.clickSimpleButton();
    expect(await buttonsPage.isClickMessageVisible()).toBe(true);
  });

  test("File Upload", async ({ page }) => {
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.clickUploadDownload();

    const downloadUploadPage = new DownloadUploadPage(page);
    await downloadUploadPage.verifyPageOpened();
    await downloadUploadPage.uploadFile(fileNameUpload);
    expect(await downloadUploadPage.getFilePathText()).toContain(
      fileNameUpload,
    );
  });

  test("Radio button selection", async ({ page }) => {
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.clickRadioButton();

    const radioButtonPage = new RadioButtonPage(page);
    await radioButtonPage.verifyPageOpened();
    await radioButtonPage.checkYesRadio();
    let successText = await radioButtonPage.getSuccessText();
    expect(successText).toBe("Yes");
    await radioButtonPage.checkImpressiveRadio();
    successText = await radioButtonPage.getSuccessText();
    expect(successText).toBe("Impressive");
  });

  test.describe("Tables Interaction", async () => {
    test.beforeEach(async ({ page }) => {
      const elementsPage = new DemoElementsPage(page);
      await elementsPage.clickWebTables();

      const webTablePage = new WebTablePage(page);
      await webTablePage.verifyPageOpened();
      await webTablePage.clickAddButton();
      await webTablePage.fillUserData(webTablesData);
      await webTablePage.clickSubmitButton();
    });

    test("Add User to Web Table", async ({ page }) => {
      const webTablePage = new WebTablePage(page);
      const userRow = webTablePage.getRowByText(webTablesData.email);
      expect(userRow).toContainText(webTablesData.lastName);
    });

    test("Delete user from table", async ({ page }) => {
      const webTablePage = new WebTablePage(page);
      const targetRow = webTablePage.getRowByText(webTablesData.email);
      await expect(targetRow).toBeVisible();
      await webTablePage.deleteUserByText(webTablesData.email);
      await expect(targetRow).toBeHidden();
    });

    test("Edit User in web table ", async ({ page }) => {
      const webTablePage = new WebTablePage(page);
      const targetRow = webTablePage.getRowByText(webTablesData.email);
      await expect(targetRow).toBeVisible();
      await webTablePage.clickEditUserByText(webTablesData.email);
      await webTablePage.editLastName(webTablesData.newLastName);
      const newRow = webTablePage.getRowByText(webTablesData.email);
      expect(newRow).toContainText(webTablesData.newLastName);
    });
  });
});

test.describe("Alerts, Frame & Windows Interaction", async () => {
  test.beforeEach(async ({ page }) => {
    const demoMainPage = new DemoMainPage(page);
    await demoMainPage.openPage();
    await demoMainPage.verifyPageOpened();
    await demoMainPage.clickAlerts();
    const alertsFormsPage = new AlertsFormsPage(page);
    await alertsFormsPage.verifyPageOpened();
  });

  test.describe("Alerts", async () => {
    test.beforeEach(async ({ page }) => {
      const alertsFormsPage = new AlertsFormsPage(page);
      await alertsFormsPage.clickAlertsButton();
      const alertsPage = new AlertsPage(page);
      await alertsPage.verifyPageOpened();
    });

    test("Accept Alerts", async ({ page }) => {
      const alertsPage = new AlertsPage(page);
      await alertsPage.clickAlertButtonAndAccept();
    });

    test("Confirm Alert", async ({ page }) => {
      const alertsPage = new AlertsPage(page);
      await alertsPage.clickConfirmAlertAndCancel();
    });
  });

  test("Modal Dialog", async ({ page }) => {
    const alertsFormsPage = new AlertsFormsPage(page);
    await alertsFormsPage.clickModalButton();
    const modalsPage = new ModalsPage(page);
    await modalsPage.verifyPageOpened();
    await modalsPage.clickSmallModal();
    await expect(modalsPage.getLocatorFromModal()).toBeVisible();
    await modalsPage.clickCloseModal();
    await expect(modalsPage.getLocatorFromModal()).not.toBeVisible();
  });

  test("Frames", async ({ page }) => {
    const alertsFormsPage = new AlertsFormsPage(page);
    await alertsFormsPage.clickFramesButton();
    const framesPage = new FramesPage(page);
    await framesPage.verifyPageOpened();
    expect(await framesPage.getTextFromFrame()).toBe(frameText);
  });
});

test.describe("Widgets", async () => {
  test.beforeEach(async ({ page }) => {
    const demoMainPage = new DemoMainPage(page);
    await demoMainPage.openPage();
    await demoMainPage.verifyPageOpened();
    await demoMainPage.clickWidgets();
    const widgetsPage = new WidgetsPage(page);
    await widgetsPage.verifyPageOpened();
  });

  test("Tool Tips", async ({ page }) => {
    const widgetsPage = new WidgetsPage(page);
    await widgetsPage.clickToolTips();

    const toolTipsPage = new ToolTipsPage(page);
    await toolTipsPage.verifyPageOpened();
    await toolTipsPage.hoverMouseToButton();

    await expect(toolTipsPage.getToolTipLocator()).toHaveText(toolTipText);
  });
});

test.describe("Interactions", async () => {
  test.beforeEach(async ({ page }) => {
    const demoMainPage = new DemoMainPage(page);
    await demoMainPage.openPage();
    await demoMainPage.verifyPageOpened();
    await demoMainPage.clickInteraction();
    const interactionPage = new InteractionsPage(page);
    await interactionPage.verifyPageOpened();
  });

  test.only("Simple Drop", async ({ page }) => {
    const interactionPage = new InteractionsPage(page);
    await interactionPage.clickDroppableButton();
    const droppablePage = new DroppablePage(page);
    await droppablePage.verifyPageOpened();
    await droppablePage.dragAndDropElement();
    await expect(droppablePage.getDropZoneLocator()).toHaveText(dragDropText);
  });
});
