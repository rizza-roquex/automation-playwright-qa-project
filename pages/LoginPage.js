import { expect } from "@playwright/test";

export class LoginPage {
    constructor(page) {
        this.page = page; 

        // Login

        this.loginEmail = page.locator('[data-qa="login-email"]');
        this.loginPassword = page.locator('[data-qa="login-password"]');
        this.loginButton = page.locator('[data-qa="login-button"]');

        // Signup
        this.signupName = page.locator('[data-qa="signup-name"]')
        this.signupEmail = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');
    }
    async login(email, password) {
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
        await this.loginButton.click();
    }
    async signup(name, email) {
        await this.signupName.fill(name);
        await this.signupEmail.fill(email);
        await this.signupButton.click();
    }
    async openAutomationExercisePage() {
        await this.page.goto('https://automationexercise.com/');
    }
    async openLoginPage() {
        await this.page.goto('https://automationexercise.com/login');
    }
}