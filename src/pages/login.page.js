const path = require('path');
const driverModule = require('../drivers/appium.driver');

const selectors = {
  // Placeholder selectors - adapt these to your app (accessibility id / resource-id / xpath)
  country: 'com.androidsample.generalstore:id/spinnerCountry', // accessibility id
  password: '~password',
  loginButton: '~loginButton'
};

async function launchApp() {
  const driver = await driverModule.initDriver();
  // small pause to let app settle
  await driver.pause(1500);
  return driver;
}

async function enterUsername(username) {
  const driver = driverModule.getDriver();
  if (!driver) throw new Error('Driver not initialized. Call launchApp() first.');
  const el = await driver.$(selectors.username);
  await el.waitForDisplayed({ timeout: 5000 });
  await el.setValue(username);
}

async function enterPassword(password) {
  const driver = driverModule.getDriver();
  if (!driver) throw new Error('Driver not initialized. Call launchApp() first.');
  const el = await driver.$(selectors.password);
  await el.waitForDisplayed({ timeout: 5000 });
  await el.setValue(password);
}

async function isLoginButtonVisible() {
  const driver = driverModule.getDriver();
  if (!driver) throw new Error('Driver not initialized. Call launchApp() first.');
  const el = await driver.$(selectors.loginButton);
  return el.isDisplayed();
}

async function closeApp() {
  await driverModule.quitDriver();
}

module.exports = {
  launchApp,
  enterUsername,
  enterPassword,
  isLoginButtonVisible,
  closeApp
};