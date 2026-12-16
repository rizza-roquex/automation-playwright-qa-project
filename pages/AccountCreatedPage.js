import { expect } from '@playwright/test';
export class AccountCreatedPage {
    constructor(page) {
        this.page = page;
        this.accountCreatedTitle = page.locator('[data-qa="account-created"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async verifyAccountCreated() {
        await expect(this.page).toHaveURL(/account_created/i);
        await expect(this.accountCreatedTitle).toHaveText('Account Created!');
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}