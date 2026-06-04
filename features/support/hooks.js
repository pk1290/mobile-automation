const { BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');
const path = require('path');
const fileReader = require('../../src/utils/fileReader');

const readJson = fileReader && (fileReader.readJson || (typeof fileReader === 'function' && fileReader)) || null;

setDefaultTimeout(60 * 1000);

BeforeAll(function () {
  if (!readJson) throw new Error('readJson is not available from src/utils/fileReader');
  const dataPath = path.resolve(process.cwd(), 'test-data', 'sample-data.json');
  this.testData = readJson(dataPath);
});

AfterAll(async function () {
  if (this.driver && typeof this.driver.deleteSession === 'function') {
    await this.driver.deleteSession();
  }
});