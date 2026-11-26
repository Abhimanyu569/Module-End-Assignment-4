
class LoginPage {
    constructor(page) {
        this.page = page;

        // Login page locators
        this.emailInput = page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.loginButton = page.locator('input.login-button');
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
    }

    async navigateToLoginPage() {
        await this.page.goto('https://demowebshop.tricentis.com/login');
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
    }

    async verifySuccessfulLogin() {
        await this.logoutLink.waitFor({ state: 'visible' });
        return await this.logoutLink.isVisible();
    }
}

module.exports = { LoginPage };
