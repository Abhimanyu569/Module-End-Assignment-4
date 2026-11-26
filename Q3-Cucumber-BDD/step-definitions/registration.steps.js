
const fs = require('fs');
const path = require('path');

const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const {
    readExcelData,
    readAllExcelData,
    updateExcelCredentials
} = require('../test-data/excelData');

const { RegistrationPage } = require('../pages/RegistrationPage');

let registrationPage;
let userData;
let dataDrivenResults = [];

const userFile = path.join(__dirname, '../test-data/registeredUser.json');

function saveUserData() {
    fs.writeFileSync(userFile, JSON.stringify(userData, null, 2));
}

// -------------------------------------
// NORMAL REGISTRATION SCENARIO
// -------------------------------------

Given('the user opens the Demo Web Shop website', async function () {
    registrationPage = new RegistrationPage(this.page);

    userData = await readExcelData('Registration', 2);

    // Generate a unique email
    userData.email = `test${Date.now()}@example.com`;

    await registrationPage.openWebsite();

    console.log('Excel data loaded:', userData.firstName, userData.lastName);
});

When('the user navigates to the Registration page', async function () {
    await registrationPage.openRegistrationPage();
});

When('the user selects a gender', async function () {
    await registrationPage.selectGender(userData.gender);
});

When('the user enters registration details from Excel', async function () {
    await registrationPage.enterFirstName(userData.firstName);
    await registrationPage.enterLastName(userData.lastName);
    await registrationPage.enterEmail(userData.email);
    await registrationPage.password.fill(userData.password);
});

When('the user enters a unique email address', async function () {
    console.log('Registration email:', userData.email);
});

When('the user confirms the password', async function () {
    await registrationPage.confirmPassword.fill(userData.password);

    saveUserData();

    await updateExcelCredentials(userData.email, userData.password);
});

When('the user clicks the Register button', async function () {
    await registrationPage.submitRegistration();
});

Then('the registration success message should be displayed', async function () {
    const message = await registrationPage.verifyRegistration();

    console.log('Registration result:', message);

    expect(message).toContain('Your registration completed');
});

// -------------------------------------
// DATA-DRIVEN REGISTRATION SCENARIO
// -------------------------------------

Given('the user registers all users from the Excel sheet', async function () {
    registrationPage = new RegistrationPage(this.page);

    const users = await readAllExcelData('Registration');

    if (users.length === 0) {
        throw new Error('No registration records found in Excel');
    }

    dataDrivenResults = [];

    for (const user of users) {
        // Generate a fresh email for every registration
        const uniqueEmail =
            `test${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;

        console.log(`Registering ${user.firstName} ${user.lastName}`);

        await registrationPage.openWebsite();
        await registrationPage.openRegistrationPage();

        await registrationPage.selectGender(user.gender);
        await registrationPage.enterFirstName(user.firstName);
        await registrationPage.enterLastName(user.lastName);
        await registrationPage.enterEmail(uniqueEmail);
        await registrationPage.enterPassword(user.password);

        await registrationPage.submitRegistration();

        const message = await registrationPage.verifyRegistration();

        expect(message).toContain('Your registration completed');

        dataDrivenResults.push({
            name: `${user.firstName} ${user.lastName}`,
            email: uniqueEmail,
            status: 'Passed'
        });

        console.log(`Successfully registered: ${uniqueEmail}`);

        // Log out before registering the next user
        await registrationPage.logoutIfLoggedIn();
    }
});

Then('all Excel users should be registered successfully', async function () {
    expect(dataDrivenResults.length).toBeGreaterThan(0);

    for (const result of dataDrivenResults) {
        expect(result.status).toBe('Passed');
        console.log(`${result.name}: ${result.status}`);
    }

    console.log(`Total successful registrations: ${dataDrivenResults.length}`);
});

