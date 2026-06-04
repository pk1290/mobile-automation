const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');
const fileReader = require('../../src/utils/fileReader');
const loginPage = require('../../src/pages/login.page');
const path = require('path');

let testData;

Given('I have the test data', async function () {
  const dataPath = path.resolve(process.cwd(), 'test-data', 'sample-data.json');
  // fileReader exports readJson/readJsonFile variations earlier; prefer readJson
  if (fileReader.readJson) {
    testData = fileReader.readJson(dataPath);
  } else if (typeof fileReader === 'function') {
    testData = fileReader(dataPath);
  } else if (fileReader.readJsonFile) {
    testData = fileReader.readJsonFile(dataPath);
  } else {
    throw new Error('No JSON reader found in src/utils/fileReader');
  }
});

Given('the app is launched', async function () {
  // start appium session
  await loginPage.launchApp();
  // expose driver on world if needed
  this.driver = require('../../src/drivers/appium.driver').getDriver();
});

When('I enter the username and password', async function () {
  await loginPage.enterUsername(testData.username);
  await loginPage.enterPassword(testData.password);
});

Then('I should see the login button', async function () {
  const isButtonVisible = await loginPage.isLoginButtonVisible();
  expect(isButtonVisible).to.be.true;
});


Then('I should see the app home screen', async function () {
  // add a simple assertion here using your page objects or driver
  // Example (uncomment & adapt if driver is available):
  // const el = await driver.$('~homeScreenSelector');
  // await el.waitForDisplayed({ timeout: 5000 });
  return;
});