
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

const PRODUCT_NAME =
    'Womens high heel point toe stiletto sandals ankle strap court shoes';

const PRODUCT_PRICE = '$26.00';

// Test 1: Verify homepage
test('Verify Automation Test Store Homepage', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();

    await expect(page).toHaveURL(/automationteststore\.com/);
    await expect(page.locator('body')).toBeVisible();
});

// Test 2: Search for a product
test('Search for a product', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();
    await homePage.searchProduct('Shoes');

    await expect(page).toHaveURL(/product\/product/);
});

// Test 3: Verify product details and shopping cart
test('Verify Product Details', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.navigateToHomePage();
    await homePage.searchProduct('Shoes');

    // Verify product details
    await homePage.verifyProductName(PRODUCT_NAME);
    await homePage.verifyProductPrice(PRODUCT_PRICE);
    await homePage.verifyBlackColourSelected();

    // Add product to cart
    await homePage.addProductToCart();

    // Verify shopping cart
    await homePage.verifyCartProductName(PRODUCT_NAME);
    await homePage.verifyCartQuantity('1');
    await homePage.verifyCartTotalPrice(PRODUCT_PRICE);

    // Update quantity from 1 to 2
    await homePage.updateCartQuantity(2);

    // Verify updated quantity and total
    await homePage.verifyCartQuantity('2');
    await homePage.verifyUpdatedCartTotal('$52.00');

    // Proceed to checkout
    await homePage.proceedToCheckout();
});

// Test 4: Complete Guest Checkout
test('Complete Guest Checkout', async ({ page }) => {
    const homePage = new HomePage(page);

    // Step 1: Open website
    await homePage.navigateToHomePage();

    // Step 2: Search for product
    await homePage.searchProduct('Shoes');

    // Step 3: Verify product details
    await homePage.verifyProductName(PRODUCT_NAME);
    await homePage.verifyProductPrice(PRODUCT_PRICE);
    await homePage.verifyBlackColourSelected();

    // Step 4: Add product to cart
    await homePage.addProductToCart();

    // Step 5: Verify cart
    await homePage.verifyCartProductName(PRODUCT_NAME);
    await homePage.verifyCartQuantity('1');

    // Step 6: Proceed to checkout
    await homePage.proceedToCheckout();

    // Step 7: Select Guest Checkout
    await homePage.selectGuestCheckout();

    // Step 8: Prepare test customer details
    const uniqueId = Date.now();

    const guestData = {
        firstName: 'Test',
        lastName: 'Customer',
        email: `guest${uniqueId}@example.com`,
        telephone: '9876543210',
        address1: '123 Test Street',
        city: 'Kochi',
        country: 'India',
        region: 'Kerala',
        postcode: '682001'
    };

    // Step 9: Fill guest billing details
    await homePage.enterGuestBillingDetails(guestData);

    // Step 10: Submit billing details and continue
    await homePage.continueGuestCheckout();

    // Wait for checkout confirmation page
    await page.waitForURL(/checkout\/guest_step_3/, {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });

    // Step 11: Verify order summary
    // Verify product name in the checkout order summary
    await expect(
    page.locator('a.checkout_heading')
).toContainText('Womens high heel point toe stiletto sandals ankle strap court shoes');

   // Verify the actual order total in the checkout summary
// Verify the actual order total, excluding the Total label
await expect(
    page.locator('span.totalamout').filter({
        hasText: /^\$28\.00$/
    })
).toHaveText('$28.00');

    // Step 12: Confirm order
    await homePage.confirmOrder();

    // Step 13: Verify successful order confirmation
    await page.waitForURL(/checkout\/success/, {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });

    await expect(
        page.getByRole('heading', {
            name: /your order has been processed/i
        })
    ).toBeVisible();

    await expect(
        page.getByText('Your order has been successfully processed!')
    ).toBeVisible();

    await homePage.verifyOrderSuccess();
});
