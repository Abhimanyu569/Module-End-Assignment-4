
const { Given, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('the user opens the Demo Web Shop', async function () {
    await this.page.goto('https://demowebshop.tricentis.com/');
});

Then('the Demo Web Shop homepage should be displayed', async function () {
    await expect(this.page).toHaveTitle(/Demo Web Shop/i);
});
