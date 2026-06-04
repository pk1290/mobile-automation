module.exports = (function () {
  const platform = (process.env.PLATFORM || 'android').toLowerCase();

  const common = {
    server: {
      host: 'localhost',
      port: 4723
    },
    path: '/wd/hub',
    timeout: 30000,
    logLevel: 'info',
    waitforTimeout: 10000,
    connectionRetryTimeout: 90000,
    connectionRetryCount: 3
  };

  const androidCaps = {
    platformName: 'Android',
    'appium:platformVersion': '16.0',
    'appium:deviceName': 'Pixel 10',
    'appium:app': '/Users/prashantkumar/Downloads/General-Store.apk',
    'appium:automationName': 'UiAutomator2',
    'appium:noReset': true,
    'appium:fullReset': false
  };

  const iosCaps = {
    platformName: 'iOS',
    'appium:platformVersion': '14.5',
    'appium:deviceName': 'iPhone 12',
    'appium:app': '/path/to/your/app.ipa', // .app for simulator, .ipa for device
    'appium:automationName': 'XCUITest',
    'appium:noReset': true,
    'appium:fullReset': false
    // For real devices add vendor keys like:
    // 'appium:udid': process.env.IOS_UDID,
    // 'appium:xcodeOrgId': process.env.XCODE_ORG_ID,
    // 'appium:xcodeSigningId': 'iPhone Developer'
  };

  const capabilities = platform === 'ios' ? iosCaps : androidCaps;

  return Object.assign({}, common, { capabilities });
})();