
const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { readExcelData } = require('../test-data/excelData');

let loginPage;
let registeredUser;

When('the user navigates to the Login page', async function () {
    loginPage = new LoginPage(this.page);

    await loginPage.navigateToLoginPage();

    // Read registered credentials from Excel
    registeredUser = await readExcelData('Registration', 2);

    if (!registeredUser.email || !registeredUser.password) {
        throw new Error(
            'Registered credentials not found in Excel. Run Registration first.'
        );
    }
});

When('the user enters the registered email address', async function () {
    console.log('Login email:', registeredUser.email);

    await loginPage.enterEmail(registeredUser.email);
});

When('the user enters the registered password', async function () {
    await loginPage.enterPassword(registeredUser.password);
});

When('the user clicks the Login button', async function () {
    await loginPage.clickLogin();
});

Then('the user should be logged in successfully', async function () {
    await expect(loginPage.logoutLink).toBeVisible();

    console.log('Login successful!');
});
