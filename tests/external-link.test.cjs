'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

test('external Wikipedia tabs use noopener and noreferrer', () => {
  assert.match(app, /window\.open\(els\.yearLink\.href,\s*'_blank',\s*'noopener,noreferrer'\)/);
});
