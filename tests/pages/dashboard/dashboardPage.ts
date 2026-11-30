import { expect, Locator, Page } from "@playwright/test";

let date = new Date();
const todayDate = date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
}).replace(/ /g, '-');


export class dashboardPage {
    page: Page;
    readonly project: Locator
    readonly logTimeButton: Locator
    readonly activity: Locator
    readonly selectTask: Locator
    readonly dateInput: Locator
    readonly hour: Locator
    readonly workMode: Locator
    readonly selectWFO: Locator
    readonly comment: Locator
    readonly saveButton: Locator
    readonly tableRecordedDate: Locator

    constructor(page: Page) {
        this.page = page;
        this.project = page.locator('//tbody/tr/td/a[text() = "NIT Talent Pool"]')
        this.logTimeButton = page.locator("//button[text() = 'LOG TIME']")
        this.activity = page.locator('[id="activity"]')
        this.selectTask = page.locator('//ul/li/em[text() ="Task"]')
        this.dateInput = page.locator('[id="datetime"]')
        this.hour = page.locator('[id="hours"]')
        this.workMode = page.locator('[id="work_mode"]')
        this.selectWFO = page.locator('//ul/li/em[text() ="Work From Office"]')
        this.comment = page.locator('[id="comment"]')
        this.saveButton = page.locator("//button[text() = 'Save']")
        this.tableRecordedDate = page.locator('//tbody/tr/td[2]')   
    }

     async clickCurrentAssignedTimesheet() {
        await expect(this.project).toBeVisible({timeout:30000})
        await this.project.click();
        await this.page.waitForTimeout(5000);
    }
    
    async clickLogTimeButton() {
        await expect(this.logTimeButton).toBeVisible({timeout:30000})
        await this.logTimeButton.click();
    }
  
    async selectActivity() {
        await expect(this.activity).toBeVisible({timeout:30000})
        await this.activity.click();
        await this.selectTask.click();
    }   

    async selectDate() {
        await expect(this.dateInput).toBeVisible({timeout:30000})
        await this.dateInput.click();
        await this.dateInput.fill(date.toISOString().split('T')[0]);
    }

    async enterHour() {
        await expect(this.hour).toBeVisible({timeout:30000})
        await this.hour.fill('8');
    }
   
    async selectWorkMode() {
        await expect(this.workMode).toBeVisible({timeout:30000})
        await this.workMode.click();
        await this.selectWFO.click();
    }

    async enterComment() {
        await expect(this.comment).toBeVisible({timeout:30000})
        await this.comment.fill('Self Learning on playwright automation best practices and framework design');
    }   

    async clickSaveButton() {
        await expect(this.saveButton).toBeVisible({timeout:30000})
        await this.saveButton.click();
    }   

    async verifyTimesheetRecordedDate() {
        await expect(this.tableRecordedDate.first()).toBeVisible({timeout:30000})
        await expect(this.tableRecordedDate.first()).toHaveText(todayDate)
    }

}