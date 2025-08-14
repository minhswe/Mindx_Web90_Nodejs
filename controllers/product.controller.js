const fs = require('fs');
const path = require('path');
const dbFile = path.join(__dirname, 'data.json');
const data = JSON.parse(fs.readFileSync(dbFile, 'utf8'));