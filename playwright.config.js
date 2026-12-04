
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({

    // Run only Assignment 6 tests
    testDir: './Part Assignment6/tests',

    fullyParallel: false,
    workers: 1,

    timeout: 60000,

    expect: {
        timeout: 10000
    },

    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'playwright-report',
            open: 'never'
        }]
    ],

    use: {
        baseURL: 'https://automationteststore.com/',
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'retain-on-failure'
    }
});
