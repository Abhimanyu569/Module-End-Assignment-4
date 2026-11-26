
const { When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const { WishlistPage } = require('../pages/WishlistPage');

let wishlistPage;

// Navigate to Books category
When('the user navigates to the Books category', async function () {
    wishlistPage = new WishlistPage(this.page);
    await wishlistPage.navigateToBooks();
});

// Select a book and add it to wishlist
When('the user adds a book to the wishlist', async function () {
    await wishlistPage.selectFirstBook();
    await wishlistPage.addBookToWishlist();
});

// Open wishlist
When('the user opens the wishlist', async function () {
    await wishlistPage.openWishlist();
});

// Verify selected book
Then('the selected book should be displayed in the wishlist', async function () {
    const isVisible = await wishlistPage.verifyBookInWishlist();
    expect(isVisible).toBe(true);
});
