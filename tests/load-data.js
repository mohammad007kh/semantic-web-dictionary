// Loads js/terms-data.js (a browser script that sets window.SW_DATA) in Node.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'js', 'terms-data.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox);

// Round-trip through JSON so arrays belong to this realm (strict deep-equal friendly).
module.exports = JSON.parse(JSON.stringify(sandbox.window.SW_DATA));
