import { expect, test } from '@playwright/test';
import { LoginPage } from "../../pages/LoginPage";

test.beforeEach(async ({ page }) => {
    // Block Google ads so pop-ups don't cover the buttons
    await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
});

test('Test Case 3: Login User with incorrect email and password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openAutomationExercisePage();
    await expect(page).toHaveURL('https://automationexercise.com');
    await loginPage.openLoginPage();
    await loginPage.login('qatest@gmail.com', 'asdasd123');
    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
});