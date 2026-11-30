import { Page, Locator, expect } from '@playwright/test';

export class loginPage {

    page: Page;
    readonly userName: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly profileIcon : Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = page.locator('[id="input-with-icon-textfield"]');
        this.password = page.locator('[id="outlined-adornment-password"]');
        this.loginButton = page.locator("//button[text()='Log In']");
        this.profileIcon = page.locator('.MuiChip-filled')
    }


    async enterUserName(text: string) {
        await expect(this.userName).toBeVisible({timeout:30000})
        await this.userName.fill(text);
    }

    async enterPassword(text: string) {
        await expect(this.password).toBeVisible({timeout:30000})
        await this.password.fill(text)
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async validateDashboardPage(){
        await expect(this.profileIcon).toBeVisible({timeout:30000})
        await expect(this.profileIcon).toHaveText('Kunal Kankriya')
    }
}