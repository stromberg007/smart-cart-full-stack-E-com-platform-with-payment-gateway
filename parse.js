const Babel = require('./babel.min.js');
const fs = require('fs');
const code = fs.readFileSync('script.jsx', 'utf8');
try {
  Babel.transform(code, { presets: ['react'] });
  console.log("SUCCESS");
} catch(e) {
  console.error("ERROR:");
  console.error(e.message);
}
