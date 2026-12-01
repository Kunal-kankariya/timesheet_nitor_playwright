import { Given, Then, When } from "@cucumber/cucumber";
import { chromium, Browser, Page, expect } from "@playwright/test";
import { loginPage } from "../../pages/login/loginPage.ts";
import { setDefaultTimeout } from '@cucumber/cucumber';
import testData from '../../testData/user.json';
import dotenv from 'dotenv'
import { browser, page, setBrowser, setPage } from "../../testContext.ts";

setDefaultTimeout(60000);
dotenv.config();

let loginPageObject: loginPage;

Given('user navigate the timesheet portal', async function () {

   const browserInstance = await chromium.launch({
    headless: process.env.HEADLESS
        ? process.env.HEADLESS === 'true'
        : !!process.env.CI
});
    setBrowser(browserInstance);

    const pageInstance = await browserInstance.newPage();
    setPage(pageInstance);

    loginPageObject = new loginPage(page);

    await page.goto(process.env.baseURL!);

    // expect( await page.url()).toContain('/login');
    // await expect(page).toHaveURL(/\/login/);
    expect(await page.title()).toEqual('Timesheet Portal');
});

When('user enter username', async function () {
  await loginPageObject.enterUserName(process.env.username);
})

When('user enter password', async function () {
  await loginPageObject.enterPassword(process.env.password);
})

When('click on login button', async function () {
  await loginPageObject.clickLoginButton()
})

Then('user can see successfully logged in to dashboard', async function () {
  await loginPageObject.validateDashboardPage()
})