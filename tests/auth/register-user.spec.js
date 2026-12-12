import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';


test('Test Case 1: Register User', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();
    await loginPage.signup('QA Test', 'rilivet253@dcodesign.com')
})