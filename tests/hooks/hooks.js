const { After, Status } = require('@cucumber/cucumber');
const testContext = require('../testContext');

After(async function (scenario) {

    try {
        // Capture screenshot if scenario fails
        if (scenario.result?.status === Status.FAILED && testContext.page) {

            const screenshot = await testContext.page.screenshot({
                path: `screenshots/failure-${Date.now()}.png`,
                fullPage: true
            });

            await this.attach(screenshot, {
                mediaType: 'image/png',
                fileName: 'failure-screenshot.png'
            });

            console.log('Failure screenshot attached successfully!');
        }

    } finally {

        // Browser teardown
        if (testContext.context) {
            await testContext.context.close();
        }

        if (testContext.browser) {
            await testContext.browser.close();
        }

        console.log('Browser teardown completed!');
    }

});