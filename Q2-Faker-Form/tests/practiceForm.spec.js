
const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { PracticeFormPage } = require('../pages/PracticeFormPage');

// Generate random student data
const studentData = {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    mobile: faker.string.numeric(10),
    dateOfBirth: faker.date.birthdate({
        min: 18,
        max: 25,
        mode: 'age'
    }).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    }),
    address: faker.location.streetAddress()
};

// Display generated data in terminal
console.log('========== GENERATED STUDENT DATA ==========');
console.log('First Name:', studentData.firstName);
console.log('Last Name:', studentData.lastName);
console.log('Email:', studentData.email);
console.log('Mobile:', studentData.mobile);
console.log('Date of Birth:', studentData.dateOfBirth);
console.log('Address:', studentData.address);
console.log('=============================================');

test('DemoQA Student Registration Form', async ({ page }) => {
    const practiceForm = new PracticeFormPage(page);

    // Step 1: Navigate to the form
    await practiceForm.navigateToForm();

    // Step 2: Enter personal details
    await practiceForm.enterPersonalDetails(studentData);

    // Step 3: Select gender
    await practiceForm.selectGender();

    // Step 4: Enter subject
    await practiceForm.selectSubjects('Maths');

    // Step 5: Select hobby
    await practiceForm.selectHobbies();

    // Step 6: Enter address
    await practiceForm.enterAddress(studentData.address);

    // Step 7: Select state and city
    await practiceForm.selectStateAndCity();

    // Step 8: Submit the form
    await practiceForm.submitForm();

    // Step 9: Verify successful submission
    await practiceForm.verifySuccessfulSubmission();
});
