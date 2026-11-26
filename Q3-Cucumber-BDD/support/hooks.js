
const {
    Before,
    After,
    Status,
    setDefaultTimeout
} = require('@cucumber/cucumber');

const { chromium } = require('playwright');
setDefaultTimeout(30000);
const fs = require('fs');
const path = require('path');

Before(async function () {
    // Launch browser before every scenario
    this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function (scenario) {
    try {
        // Capture screenshot if scenario fails
        if (scenario.result.status === Status.FAILED && this.page) {
            const screenshotFolder = path.join(
                process.cwd(),
                'reports',
                'screenshots'
            );

            // Create folder if it does not exist
            fs.mkdirSync(screenshotFolder, { recursive: true });

            const screenshotPath = path.join(
                screenshotFolder,
                `failure-${Date.now()}.png`
            );

            await this.page.screenshot({
                path: screenshotPath,
                fullPage: true
            });

            console.log('Failure screenshot saved:', screenshotPath);
        }
    } finally {
        // Close browser after scenario
        if (this.browser) {
            await this.browser.close();
        }
    }
});
