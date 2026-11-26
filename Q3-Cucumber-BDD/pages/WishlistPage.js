
class WishlistPage {
    constructor(page) {
        this.page = page;

        this.booksCategory = page.getByRole('link', {
            name: 'Books',
            exact: true
        });

        this.healthBook = page.getByRole('link', {
            name: 'Health Book',
            exact: true
        });

        this.wishlistButton = page.locator(
            'input.add-to-wishlist-button'
        );

        this.wishlistLink = page.locator('a.ico-wishlist').last();

        this.selectedBookName = 'Health Book';
    }

    async navigateToBooks() {
        await this.booksCategory.first().click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async selectFirstBook() {
        // Select Health Book from the Books category
        await this.healthBook.first().waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.healthBook.first().click();
        await this.page.waitForURL(/health/i);

        console.log('Selected book:', this.selectedBookName);
    }

    async addBookToWishlist() {
        await this.wishlistButton.waitFor({
            state: 'visible',
            timeout: 10000
        });

        await this.wishlistButton.click();

        console.log('Added to wishlist:', this.selectedBookName);
    }

    async openWishlist() {
        await this.wishlistLink.click();
        await this.page.waitForURL(/wishlist/i);
    }

   async verifyBookInWishlist() {
    const book = this.page.getByText('Health Book', {
        exact: false
    }).first();

    await book.waitFor({
        state: 'visible',
        timeout: 15000
    });

    return await book.isVisible();
}
}

module.exports = { WishlistPage };
