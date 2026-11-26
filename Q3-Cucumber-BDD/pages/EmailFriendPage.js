
class EmailFriendPage {
    constructor(page) {
        this.page = page;

        // Email a friend form fields
        this.friendEmail = page.locator('#FriendEmail');
        this.yourEmail = page.locator('#YourEmailAddress');
        this.message = page.locator('#PersonalMessage');

        // Send email button (input element)
        this.sendButton = page.locator(
            'input.send-email-a-friend-button'
        );

        // Success message
        this.successMessage = page.locator('.result');
    }

    async clickEmailFriend() {
    const emailButton = this.page.locator(
        'input.email-a-friend-button'
    );

    await emailButton.waitFor({ state: 'visible' });

    await Promise.all([
        this.page.waitForURL(/productemailafriend\/22/),
        emailButton.click()
    ]);

    await this.friendEmail.waitFor({ state: 'visible' });

    console.log('Email a friend form opened');
}

    async enterFriendEmail(email) {
        await this.friendEmail.fill(email);
    }

    async enterMessage(message) {
        await this.message.fill(message);
    }

    async sendEmail() {
        await this.sendButton.click();
    }

    async verifyEmailSent() {
        await this.successMessage.waitFor({
            state: 'visible',
            timeout: 10000
        });

        return await this.successMessage.isVisible();
    }
}

module.exports = { EmailFriendPage };
