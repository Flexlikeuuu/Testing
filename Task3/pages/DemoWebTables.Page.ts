import { Locator, Page } from '@playwright/test';
import { BasePage } from './Base.Page';

export interface UserData {
    firstName: string;
    lastName: string;
    email: string;
    age: string;
    salary: string;
    department: string;
};

export class WebTablePage  extends BasePage {
    private readonly textCenter: Locator;
    private readonly addButton: Locator;
    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly emailField: Locator;
    private readonly ageField: Locator;
    private readonly salaryField: Locator;
    private readonly departmentField: Locator;
    private readonly submitButton: Locator;
    private readonly tableRow: Locator;

    constructor(page: Page) {
        super(page, 'https://demoqa.com/webtables');
        this.textCenter = page.locator('.text-center');
        this.addButton = page.locator('#addNewRecordButton');
        this.firstNameField = page.locator('#firstName');
        this.lastNameField =page.locator('#lastName');
        this.emailField = page.locator('#userEmail');
        this.ageField = page.locator('#age');
        this.salaryField = page.locator('#salary');
        this.departmentField = page.locator('#department');
        this.submitButton = page.locator('#submit');
        this.tableRow = page.locator('.table tr');
    }

    async verifyPageOpened(): Promise<void> {
        await this.checkPageIsOpened(this.textCenter, 'Web Tables');
    } 

    async clickAddButton(): Promise<void> {
        await this.addButton.click();
    }

    async fillUserData(data: UserData): Promise<void> {
        await this.firstNameField.fill(data.firstName);
        await this.lastNameField.fill(data.lastName);
        await this.emailField.fill(data.email);
        await this.ageField.fill(data.age);
        await this.salaryField.fill(data.salary);
        await this.departmentField.fill(data.department);
    }
    
    async clickSubmitButton(): Promise<void> {
        await this.submitButton.click();
    } 

    getRowByText(text: string): Locator {
        return this.tableRow.filter({hasText: text});
    }

    async deleteUserByText(text: string): Promise<void> {
        const userRow = this.getRowByText(text);
        await userRow.locator('span[id^="delete-record"]').click();
    }

    async clickEditUserByText(text: string): Promise<void> {
        const userRow = this.getRowByText(text);
        await userRow.locator('span[id^="edit-record"]').click();
    }

    async editLastName(lastName: string): Promise<void> {
        await this.lastNameField.fill(lastName);
        await this.submitButton.click();
    }
    
}