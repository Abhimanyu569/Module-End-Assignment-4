
const { expect } = require('@playwright/test');

class HomePage {

    // ==========================================
    // 1. CONSTRUCTOR: Store page and all locators
    // ==========================================

    constructor(page) {

        this.page = page;

        // Search locators
        this.searchBox = page.locator('#filter_keyword');
        this.searchButton = page.locator('.button-in-search');

        // Product details locators
        this.productName = page.locator('.bgnone');
        this.productPrice = page.locator('.productfilneprice');
        this.addToCartButton = page.getByRole('link', {
            name: 'Add to Cart'
        });
        this.blackColour = page.locator('#option347763');

        // Shopping cart locators
        this.cartProductName = page.getByRole('link', {
            name: 'Womens high heel point toe stiletto sandals ankle strap court shoes'
        });

        this.checkoutButton = page.locator('#cart_checkout1');

        this.cartQuantity = page.locator(
            '#cart_quantity11841f16db428e112176d38819667a1fac1'
        );
        // Shopping cart update button
        this.updateCartButton = this.page.getByRole('button', {
             name: /Update/i
});

        // Two matching price cells can exist, so use the first matching cell
        this.cartTotalPrice = page.locator('td.align_right').filter({
            hasText: '$26.00'
        }).first();

        // Checkout locators
        this.continueButton = page.getByRole('button', {
            name: 'Continue'
        });

        // Personal details locators
        this.firstName = page.locator('#AccountFrm_firstname');
        this.lastName = page.locator('#AccountFrm_lastname');
        this.email = page.locator('#AccountFrm_email');
        this.telephone = page.locator('#AccountFrm_telephone');
        this.fax = page.locator('#AccountFrm_fax');

        // Address details locators
        this.company = page.locator('#AccountFrm_company');
        this.address1 = page.locator('#AccountFrm_address_1');
        this.address2 = page.locator('#AccountFrm_address_2');
        this.city = page.locator('#AccountFrm_city');
        this.region = page.locator('#AccountFrm_zone_id');
        this.postcode = page.locator('#AccountFrm_postcode');
        this.country = page.locator('#AccountFrm_country_id');

        // Login details locators
        this.loginName = page.locator('#AccountFrm_loginname');
        this.password = page.locator('#AccountFrm_password');
        this.confirmPassword = page.locator('#AccountFrm_confirm');

        // Privacy and registration locators
        this.privacyCheckbox = page.locator('#AccountFrm_agree');

        this.registrationContinueButton = page.locator(
            "button[title='Continue']"
        
        );
        this.registrationContinueButton = page.locator(
    "button[title='Continue']"
);

// Guest checkout Continue button
this.guestContinueButton = page.locator("button[title='Continue']");
    }


    // ==========================================
    // 2. HOMEPAGE AND PRODUCT SEARCH
    // ==========================================

    // Open the Automation Test Store homepage
    async navigateToHomePage() {
        await this.page.goto('https://automationteststore.com/');
    }

    // Search for a product
    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }


    // ==========================================
    // 3. PRODUCT VERIFICATION
    // ==========================================

    // Verify the product name
    async verifyProductName(expectedName) {
        await expect(this.productName).toContainText(expectedName);
    }

    // Verify the product price
    async verifyProductPrice(expectedPrice) {
        await expect(this.productPrice).toHaveText(expectedPrice);
    }

    // Verify that black colour is selected
    async verifyBlackColourSelected() {
        await expect(this.blackColour).toBeChecked();
    }

    // Add the selected product to the cart
    async addProductToCart() {
        await this.addToCartButton.click();
    }
    // Update product quantity in shopping cart
    async updateCartQuantity(newQuantity) {

    // Enter the new quantity
    await this.cartQuantity.fill(String(newQuantity));

    // Click Update
    await this.updateCartButton.click();
    }
    // Verify updated product total in shopping cart

async verifyUpdatedCartTotal(expectedTotal) {
    const productRow = this.page.locator('tr').filter({
        hasText: 'Womens high heel point toe stiletto sandals ankle strap court shoes'
    });

    const totalCell = productRow.getByText(expectedTotal, {
        exact: true
    });

    await expect(totalCell).toBeVisible();
}

    // ==========================================
    // 4. SHOPPING CART VERIFICATION
    // ==========================================

    // Verify the product name in the cart
    async verifyCartProductName(expectedName) {
        await expect(this.cartProductName).toHaveText(expectedName);
    }

    // Verify the product quantity
    async verifyCartQuantity(expectedQuantity) {
        await expect(this.cartQuantity).toHaveValue(expectedQuantity);
    }

    // Verify the product total price in the cart
    async verifyCartTotalPrice(expectedPrice) {
        await expect(this.cartTotalPrice).toHaveText(expectedPrice);
    }


    // ==========================================
    // 5. CHECKOUT METHODS
    // ==========================================

    // Click Checkout from the shopping cart
    async proceedToCheckout() {
        await this.checkoutButton.click();
    }

    // Continue from the checkout options page
    async continueCheckout() {
        await this.continueButton.click();
    }
    // Continue from Guest Checkout billing page
    async continueGuestCheckout() {
    await this.continueButton.dispatchEvent('click');

    // Wait for the checkout confirmation page to load
    await this.page.waitForURL(/checkout\/guest_step_3/, {
        waitUntil: 'commit',
        timeout: 30000
    });
}


    // ==========================================
    // 6. CUSTOMER REGISTRATION
    // ==========================================

    // Fill in personal details
    async enterRegistrationDetails(data) {

        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.telephone.fill(data.telephone);
        await this.fax.fill(data.fax);
    }

    // Fill in address details
    async enterAddressDetails(data) {

        await this.company.fill(data.company);
        await this.address1.fill(data.address1);
        await this.address2.fill(data.address2);
        await this.city.fill(data.city);

        // First select the country
        await this.country.selectOption({
            label: data.country
        });

        // Wait until the required region option is loaded
        const regionOption = this.region.locator('option').filter({
            hasText: data.region
        }).first();

        await regionOption.waitFor({
            state: 'attached',
            timeout: 10000
        });

        // Select the required region/state
        await this.region.selectOption({
            label: data.region
        });

        // Verify that the correct region is selected
        await expect(this.region.locator('option:checked'))
            .toHaveText(data.region);

        // Enter postcode
        await this.postcode.fill(data.postcode);
    }

    // Fill in login details and submit registration
    async enterLoginDetails(data) {

        await this.loginName.fill(data.loginName);
        await this.password.fill(data.password);
        await this.confirmPassword.fill(data.password);

        // Accept the privacy policy
        await this.privacyCheckbox.check();

        // Submit the registration form
        await this.registrationContinueButton.click();
    }


    // ==========================================
    // 7. COMPLETE CUSTOMER REGISTRATION
    // ==========================================

    // Run all registration steps in sequence
    async completeRegistration(data) {

        await this.enterRegistrationDetails(data);

        await this.enterAddressDetails(data);

        await this.enterLoginDetails(data);
    }
 // Navigate directly to the customer registration page
async navigateToRegistrationPage() {
    await this.page.goto(
        'https://automationteststore.com/index.php?rt=account/create'
    );
}

// Choose Guest Checkout when the option is displayed
async selectGuestCheckout() {
    await this.page.getByText('Guest Checkout', {
        exact: true
    }).click();

    await this.continueButton.click();
}
// Fill guest billing information
// Fill guest billing information
async enterGuestBillingDetails(data) {

    // Personal details
    await this.page.locator('#guestFrm_firstname')
        .fill(data.firstName);

    await this.page.locator('#guestFrm_lastname')
        .fill(data.lastName);

    await this.page.locator('#guestFrm_email')
        .fill(data.email);

    await this.page.locator('#guestFrm_telephone')
        .fill(data.telephone);

    // Address details
    await this.page.locator('#guestFrm_address_1')
        .fill(data.address1);

    await this.page.locator('#guestFrm_city')
        .fill(data.city);

    // Select country first
    const countryDropdown = this.page.locator('#guestFrm_country_id');

    await countryDropdown.selectOption({
        label: data.country
    });

    // Wait for the region options to load
    const regionDropdown = this.page.locator('#guestFrm_zone_id');

    await regionDropdown.locator('option', {
        hasText: data.region
    }).waitFor({ state: 'attached' });

    // Select region
    await regionDropdown.selectOption({
        label: data.region
    });

    // Enter postcode
    await this.page.locator('#guestFrm_postcode')
        .fill(data.postcode);
}
// Confirm the order
async confirmOrder() {
    await this.page.getByRole('button', {
        name: /Confirm Order/i
    }).click();
}

// Verify successful order confirmation
async verifyOrderSuccess() {
    await expect(this.page).toHaveURL(/checkout\/success/);

    await expect(
        this.page.getByRole('heading', {
            name: /Your Order Has Been Processed/i
        })
    ).toBeVisible();

    await expect(
        this.page.getByText('Your order has been successfully processed!')
    ).toBeVisible();
}

}


// Export HomePage so the test file can use this class
module.exports = { HomePage };
