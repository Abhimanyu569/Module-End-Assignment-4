
const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { EmailFriendPage } = require('../pages/EmailFriendPage');

let emailFriendPage;

When('the user opens the Health Book page', async function () {
    await this.page.goto('https://demowebshop.tricentis.com/health');
    emailFriendPage = new EmailFriendPage(this.page);
});

When('the user clicks Email a friend', async function () {
    await emailFriendPage.clickEmailFriend();
});

When("the user enters a friend's email address", async function () {
    await emailFriendPage.enterFriendEmail('friend@example.com');
});

When('the user enters a personal message', async function () {
    await emailFriendPage.enterMessage(
        'I thought you might be interested in this Health Book.'
    );
});

When('the user sends the email', async function () {
    await emailFriendPage.sendEmail();
});

Then('the email confirmation should be displayed', async function () {
    const result = await emailFriendPage.verifyEmailSent();
    expect(result).toBeTruthy();
});
