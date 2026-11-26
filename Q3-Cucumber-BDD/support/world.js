
const { setWorldConstructor } = require('@cucumber/cucumber');
const userData = require('../test-data/userData');

class CustomWorld {
    constructor() {
        this.browser = null;
        this.context = null;
        this.page = null;

        // Shared registration and login test data
        this.userData = userData;
    }
}

setWorldConstructor(CustomWorld);
