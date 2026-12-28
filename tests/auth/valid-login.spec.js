import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { HomePage } from "../../pages/HomePage";
import { existingUser } from "../../test-data/users";

test.beforeEach(async ({ page }) => {
    // Block Google ads so pop-ups don't cover the buttons
    await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
});

test('Test Case 2: Login User with correct email and password', async ({ page }) => {
    const loginPage = new LoginPage(page); 
    const homePage = new HomePage(page);

    await loginPage.openAutomationExercisePage();
    await expect(page).toHaveURL('https://automationexercise.com/');
    await loginPage.openLoginPage();
    await expect(page).toHaveURL('https://automationexercise.com/login');
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await loginPage.login(existingUser.email, existingUser.password);
    await homePage.deleteAccount();
    await expect(page).toHaveURL('https://automationexercise.com/delete_account');
    await expect(page.getByRole('heading', { name : 'ACCOUNT DELETED!'})).toBeVisible();
})