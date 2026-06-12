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
  practiceFormData,
  tabsText,
  errorText,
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
import { FormsPage } from "../pages/DemoForms.Page";
import { PracticeFormPage } from "../pages/DemoPracticeForm.Page";
import { TabsPage } from "../pages/DemoTabs.Page";
import { AccordianPage } from "../pages/DemoAccordian.Page";
import { SelectablePage } from "../pages/DemoSelectable.Page";
import { DynamicPropertiesPage } from "../pages/DemoDynamicProperties.Page";
import { BrokenLinksPage } from "../pages/DemoBrokenLinks.Page";
import { ErrorPage } from "../pages/Demo500Error.Page";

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
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.verifyPageOpened();
  });

  test("Broken Link", async ({ page }) => {
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.clickBrokenLinks();
    const brokenLinksPage = new BrokenLinksPage(page);
    await brokenLinksPage.verifyPageOpened();
    await brokenLinksPage.clickBrokenLink();
    const errorPage = new ErrorPage(page);
    expect(await errorPage.getErrorText()).toContain(errorText);
  });

  test("Dynamic Properties", async ({ page }) => {
    const elementsPage = new DemoElementsPage(page);
    await elementsPage.clickDynamicProperties();
    const dynamicPage = new DynamicPropertiesPage(page);
    await dynamicPage.verifyPageOpened();
    await expect(dynamicPage.getEnableButtonLocator()).toBeEnabled({
      timeout: 6000,
    });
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

  test("Navigate Through Tabs", async ({ page }) => {
    const widgetsPage = new WidgetsPage(page);
    await widgetsPage.clickTabs();
    const tabsPage = new TabsPage(page);
    await tabsPage.verifyPageOpened();
    let tabText = await tabsPage.getTextFromWhatTab();
    expect(tabText).toContain(tabsText.whatTab);
    await tabsPage.clickOriginButton();
    tabText = await tabsPage.getTextFromOriginTab();
    expect(tabText).toContain(tabsText.originTab);
    await tabsPage.clickUseButton();
    tabText = await tabsPage.getTextFromUseTab();
    expect(tabText).toContain(tabsText.useTab);
  });

  test("Accordion Panel Toggle", async ({ page }) => {
    const accordianPage = new AccordianPage(page);
    await accordianPage.openPage();
    await accordianPage.verifyPageOpened();

    const section1 = await accordianPage.getSection1CollapseState();
    const section2 = await accordianPage.getSection2CollapseState();

    await expect(section1).toBeVisible();
    await expect(section2).not.toBeVisible();

    await accordianPage.clickSection2();

    await expect(section1).not.toBeVisible();
    await expect(section2).toBeVisible();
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

  test("Simple Drop", async ({ page }) => {
    const interactionPage = new InteractionsPage(page);
    await interactionPage.clickDroppableButton();
    const droppablePage = new DroppablePage(page);
    await droppablePage.verifyPageOpened();
    await droppablePage.dragAndDropElement();
    await expect(droppablePage.getDropZoneLocator()).toHaveText(dragDropText);
  });

  test("Active item", async ({ page }) => {
    const interactionPage = new InteractionsPage(page);
    await interactionPage.clickSelectableButton();
    const selectablePage = new SelectablePage(page);
    await selectablePage.verifyPageOpened();
    const itemsList = await selectablePage.getItemList();
    for (let i = 0; i < 4; i++) {
      expect(itemsList.nth(i)).not.toContainClass("active");
    }
    const itemNum: number = 3;
    await selectablePage.selectItem(itemNum);
    expect(itemsList.nth(itemNum - 1)).toContainClass("active");
  });
});

test.describe("Forms", async () => {
  test.beforeEach(async ({ page }) => {
    const demoMainPage = new DemoMainPage(page);
    await demoMainPage.openPage();
    await demoMainPage.verifyPageOpened();
    await demoMainPage.clickForms();
    const formsPage = new FormsPage(page);
    await formsPage.verifyPageOpened();
  });

  test("Practice Form", async ({ page }) => {
    const formsPage = new FormsPage(page);
    await formsPage.clickPracticeForm();
    const practiceFormPage = new PracticeFormPage(page);
    await practiceFormPage.verifyPageOpened();
    await practiceFormPage.fillUserData(practiceFormData);
    await practiceFormPage.clickSubmit();
    const modalTable = await practiceFormPage.getModalLocator();
    expect(modalTable).toBeVisible();
    await expect(
      await practiceFormPage.getModalValueByLabel("Student Name"),
    ).toHaveText(`${practiceFormData.firstName} ${practiceFormData.lastName}`);

    await expect(
      await practiceFormPage.getModalValueByLabel("Student Email"),
    ).toHaveText(practiceFormData.email);

    await expect(
      await practiceFormPage.getModalValueByLabel("Gender"),
    ).toHaveText("Male");

    await expect(
      await practiceFormPage.getModalValueByLabel("Mobile"),
    ).toHaveText(practiceFormData.mobileNumber);
  });
});
