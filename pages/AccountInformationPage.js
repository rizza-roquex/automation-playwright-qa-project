import { expect } from '@playwright/test';

export class AccountInformationPage {
    constructor(page) {
        this.page = page;

        // Enter Account Information
        this.heading = page.getByText('Enter Account Information');
        this.mrRadio = page.locator('#id_gender1');
        this.mrsRadio = page.locator('#id_gender2');
        this.passwordInput = page.locator('[data-qa="password"]');
        this.dayOfBirth = page.locator('[data-qa="days"]');
        this.monthOfBirth = page.locator('[data-qa="months"]');
        this.yearOfBirth = page.locator('[data-qa="years"]');
        this.newsletterCheckbox = page.locator('#newsletter');
        this.specialOffersCheckbox = page.locator('#optin');

        // Address Information
        this.firstNameInput = page.locator('[data-qa="first_name"]');
        this.lastNameInput = page.locator('[data-qa="last_name"]');
        this.companyInput = page.locator('[data-qa="company"]');
        this.addressOneInput = page.locator('[data-qa="address"]');
        this.addressTwoInput = page.locator('[data-qa="address2"]');
        this.countrySelect = page.locator('[data-qa="country"]');
        this.stateInput = page.locator('[data-qa="state"]');
        this.cityInput = page.locator('[data-qa="city"]');
        this.zipCodeInput = page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');

        // Button + result
        this.createAccountButton = page.locator('[data-qa="create-account"]');
        this.accountCreatedTitle = page.locator('[data-qa="account-created"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async verifyPageVisible() {
        await expect(this.heading).toBeVisible();
    }

    async fillAccountInformation(info) {
        if (info.title === 'Mrs') {
            await this.mrsRadio.check();
        } else {
            await this.mrRadio.check();
        }
        await this.passwordInput.fill(info.password);
        await this.dayOfBirth.selectOption(info.dayOfBirth);
        await this.monthOfBirth.selectOption({ label: info.monthOfBirth });
        await this.yearOfBirth.selectOption(info.yearOfBirth);
        await this.newsletterCheckbox.check();
        await this.specialOffersCheckbox.check();

        await this.firstNameInput.fill(info.firstName);
        await this.lastNameInput.fill(info.lastName);
        await this.companyInput.fill(info.company);
        await this.addressOneInput.fill(info.addressOne);
        await this.addressTwoInput.fill(info.addressTwo);
        await this.countrySelect.selectOption({ label: info.country });
        await this.stateInput.fill(info.state);
        await this.cityInput.fill(info.city);
        await this.zipCodeInput.fill(info.zipCode);
        await this.mobileNumberInput.fill(info.mobileNumber);
    }

    async clickCreateAccount() {
        await this.createAccountButton.click();
    }

    async verifyAccountCreated() {
        await expect(this.accountCreatedTitle).toHaveText(/account created!/i);
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}