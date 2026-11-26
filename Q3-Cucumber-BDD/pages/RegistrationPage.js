
class RegistrationPage {
    constructor(page) {
        this.page = page;

        // Registration form locators
        this.registerLink = page.locator('.ico-register');
        this.maleGender = page.locator('#gender-male');
        this.femaleGender = page.locator('#gender-female');

        this.firstName = page.locator('#FirstName');
        this.lastName = page.locator('#LastName');
        this.email = page.locator('#Email');
        this.password = page.locator('#Password');
        this.confirmPassword = page.locator('#ConfirmPassword');
        this.registerButton = page.locator('#register-button');

        // Success and logout locators
        this.successMessage = page.locator('.result');
        this.logoutLink = page.locator('.ico-logout');
    }

    async openWebsite() {
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    async openRegistrationPage() {
        await this.registerLink.click();
    }

    // Select gender from Excel data
    async selectGender(gender = 'Male') {
        if (gender.toLowerCase() === 'female') {
            await this.femaleGender.check();
        } else {
            await this.maleGender.check();
        }
    }

    async enterFirstName(name) {
        await this.firstName.fill(name);
    }

    async enterLastName(name) {
        await this.lastName.fill(name);
    }

    async enterEmail(email) {
        await this.email.fill(email);
    }

    async enterPassword(password) {
        await this.password.fill(password);
        await this.confirmPassword.fill(password);
    }

    async submitRegistration() {
        await this.registerButton.click();
    }

    async verifyRegistration() {
        await this.successMessage.waitFor({ state: 'visible' });
        return await this.successMessage.innerText();
    }

    // Log out between data-driven registrations
    async logoutIfLoggedIn() {
        if (await this.logoutLink.isVisible()) {
            await this.logoutLink.click();
            await this.page.waitForLoadState('domcontentloaded');
        }
    }
}

module.exports = { RegistrationPage };
