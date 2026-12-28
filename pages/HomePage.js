export class HomePage {
    constructor(page) {
        this.page = page; 

        // Automation Exercise homepage locators
        this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account'});
        this.accountDeleted = page.getByRole()

    }
    // Methods
    async deleteAccount() {
        await this.deleteAccountLink.click();
    }
}