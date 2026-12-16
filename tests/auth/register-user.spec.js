import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { AccountInformationPage } from '../../pages/AccountInformationPage';
import { newUser } from '../../test-data/users';
import { AccountCreatedPage } from '../../pages/AccountCreatedPage';

test.beforeEach(async ({ page }) => {
    // Block Google ads so pop-ups don't cover the buttons
    await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
});

test('Test Case 1: Register User', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const accountInformationPage = new AccountInformationPage(page);
    const accountCreatedPage = new AccountCreatedPage(page);

    // Screen 1: /login
    await loginPage.openLoginPage();
    await loginPage.signup(newUser.name, newUser.email);

    // Screen 2: /signup
    await accountInformationPage.verifyPageVisible();
    await accountInformationPage.fillAccountInformation(newUser);
    await accountInformationPage.clickCreateAccount();
    await accountInformationPage.verifyAccountCreated();

    // Screen 3: /account_created
    await accountCreatedPage.verifyAccountCreated();
    await accountCreatedPage.clickContinue();
});