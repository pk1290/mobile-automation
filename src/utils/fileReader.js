const fs = require('fs');
const path = require('path');

function readJson(filePath) {
  if (!filePath || typeof filePath !== 'string') {
    throw new TypeError(`readJson expected a string filePath, received: ${typeof filePath}`);
  }
  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`File not found: ${resolved}`);
  }
  const content = fs.readFileSync(resolved, 'utf8');
  return JSON.parse(content);
}

// export in multiple compatible ways
module.exports = readJson;
module.exports.readJson = readJson;
module.exports.default = { readJson };