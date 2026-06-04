const { remote } = require('webdriverio');
const appiumConfig = require('../../config/appium.config');

let driverInstance = null;

async function initDriver() {
  if (driverInstance) return driverInstance;

  const config = typeof appiumConfig === 'function' ? appiumConfig() : appiumConfig;
  const opts = {
    path: config.path || '/wd/hub',
    hostname: config.server && config.server.host ? config.server.host : 'localhost',
    port: config.server && config.server.port ? config.server.port : 4723,
    logLevel: config.logLevel || 'info',
    connectionRetryTimeout: config.connectionRetryTimeout || 90000,
    connectionRetryCount: config.connectionRetryCount || 3,
    capabilities: config.capabilities || {}
  };

  driverInstance = await remote(opts);
  global.driver = driverInstance;
  return driverInstance;
}

async function quitDriver() {
  if (driverInstance) {
    try {
      await driverInstance.deleteSession();
    } catch (e) {
      // ignore errors during shutdown
    }
    driverInstance = null;
    global.driver = undefined;
  }
}

function getDriver() {
  return driverInstance || global.driver;
}

module.exports = {
  initDriver,
  quitDriver,
  getDriver
};