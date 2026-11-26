
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './',

    // Run tests one at a time for predictable cart behaviour
    fullyParallel: false,
    workers: 1,

    // Maximum time for each test
    timeout: 60000,

    // Assertions timeout
    expect: {
        timeout: 10000
    },

    // Reports, screenshots and traces
    reporter: [
        ['list'],
        ['html', { outputFolder: 'playwright-report', open: 'never' }]
    ],

    use: {
        baseURL: 'https://automationteststore.com/',
        headless: true,

        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'retain-on-failure'
    }
});
