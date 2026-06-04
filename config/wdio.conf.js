module.exports = {
    runner: 'local',
    path: '/wd/hub',
    specs: [
        './features/**/*.feature'
    ],
    exclude: [],
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        platformVersion: '11.0',
        deviceName: 'Android Emulator',
        app: './path/to/your/app.apk',
        automationName: 'UiAutomator2',
        noReset: true,
        fullReset: false
    }],
    logLevel: 'info',
    bail: 0,
    baseUrl: 'http://localhost:4723',
    waitforTimeout: 10000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 3,
    framework: 'cucumber',
    cucumberOpts: {
        require: ['./features/step-definitions/steps.js'],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        format: ['pretty'],
        snippets: true,
        source: true,
        tags: [],
        timeout: 60000,
        ignoreUndefined: false
    },
    before: function (capabilities, specs) {
        // Code to run before the test starts
    },
    after: function (result, capabilities, specs) {
        // Code to run after the test ends
    }
};