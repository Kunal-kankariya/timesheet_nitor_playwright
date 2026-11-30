import { Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { page } from "../../testContext";
import { dashboardPage } from "../../pages/dashboard/dashboardPage";

let dashboardPageObject: dashboardPage;
const date = new Date();

const todayDate = date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
}).replace(/ /g, '-');

console.log(todayDate);

When('user click current assigned timesheet', async function () {
    dashboardPageObject = new dashboardPage(page)
    await dashboardPageObject.clickCurrentAssignedTimesheet()
})

Then('used verifies the today date time sheet is displayed or not', async function () {
    await dashboardPageObject.verifyTimesheetRecordedDate()
})

When('if timesheet is not submitted then user submit the timesheet or skip the timesheet submission', async function () {
    await expect(dashboardPageObject.tableRecordedDate.first()).toBeVisible({timeout:30000})
    const recordedDate = await dashboardPageObject.tableRecordedDate.first().innerText();
    console.log("recordedDate: " + recordedDate);
    if (recordedDate.trim() === todayDate) {
           await dashboardPageObject.verifyTimesheetRecordedDate()
    } else {
        await dashboardPageObject.clickLogTimeButton()
        await dashboardPageObject.selectActivity()
        await dashboardPageObject.selectDate()
        await dashboardPageObject.enterHour()
        await dashboardPageObject.selectWorkMode()
        await dashboardPageObject.enterComment()
        await dashboardPageObject.clickSaveButton()
    }
})