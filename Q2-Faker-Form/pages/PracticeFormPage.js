
const { expect } = require('@playwright/test');

class PracticeFormPage {
    constructor(page) {
        this.page = page;

        // Personal details
        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.email = page.locator('#userEmail');
        this.mobile = page.locator('#userNumber');
        this.dateOfBirth = page.locator('#dateOfBirthInput');

        // Gender
        this.maleGender = page.locator('#gender-radio-1');
        this.maleGenderLabel = page.locator('label[for="gender-radio-1"]');

        // Subjects and hobbies
        this.subjects = page.locator('#subjectsInput');
        this.sportsHobby = page.locator('label[for="hobbies-checkbox-1"]');

        // Address and location
        this.address = page.locator('#currentAddress');
        this.state = page.locator('#state');
        this.city = page.locator('#city');

        // Submit button
        this.submitButton = page.locator('#submit');

        // Success popup
        this.successHeading = page.locator('#example-modal-sizes-title-lg');
    }

    async navigateToForm() {
        await this.page.goto('https://demoqa.com/automation-practice-form');
    }

    async enterPersonalDetails(data) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.mobile.fill(data.mobile);

        // Enter date in DemoQA format, e.g. 15 May 2000
        await this.dateOfBirth.fill(data.dateOfBirth);
        await this.dateOfBirth.press('Enter');
    }

    async selectGender() {
        await this.maleGenderLabel.click();
        await expect(this.maleGender).toBeChecked();
    }

    async selectSubjects(subject) {
        await this.subjects.fill(subject);
        await this.subjects.press('Enter');
    }

    async selectHobbies() {
        await this.sportsHobby.click();
    }

    async enterAddress(address) {
        await this.address.fill(address);
    }

    async selectStateAndCity() {
        await this.state.click();
        await this.page.getByText('NCR', { exact: true }).click();

        await this.city.click();
        await this.page.getByText('Delhi', { exact: true }).click();
    }

    async submitForm() {
        await this.submitButton.click();
    }

    async verifySuccessfulSubmission() {
        await expect(this.successHeading).toHaveText('Thanks for submitting the form');
        await expect(this.successHeading).toBeVisible();
    }
}

module.exports = { PracticeFormPage };
