export class AccountInformationPage {
    constructor(page) {
        this.page = page; 

        // Enter Account Information Locators

        this.mrRadio = page.getByRole('radio', { name: 'Mr' });
        this.msRadio = page.getByRole('radio', { name: 'Mrs' });
        
    }
}