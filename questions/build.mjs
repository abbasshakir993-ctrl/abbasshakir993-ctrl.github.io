// Build the served questions app from the readable source.
// Reads app.src.html, obfuscates the one inline <script>, writes index.html.
// Run after editing app.src.html:  node build.mjs
import fs from 'fs';
import JO from 'javascript-obfuscator';
const src = fs.readFileSync(new URL('./app.src.html', import.meta.url), 'utf8');
const open = src.indexOf('<script>');
const close = src.indexOf('</script>', open);
if (open < 0 || close < 0) throw new Error('no <script> block');
const before = src.slice(0, open + '<script>'.length);
const code = src.slice(open + '<script>'.length, close);
const after = src.slice(close);
const out = JO.obfuscate(code, {
  compact: true,
  identifierNamesGenerator: 'hexadecimal',
  numbersToExpressions: true,
  simplify: true,
  stringArray: true,
  stringArrayEncoding: ['base64'],
  stringArrayThreshold: 0.8,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersType: 'variable',
  transformObjectKeys: false,
  renameGlobals: false,
  renameProperties: false,
  controlFlowFlattening: false,
  deadCodeInjection: false,
}).getObfuscatedCode();
fs.writeFileSync(new URL('./index.html', import.meta.url), before + '\n' + out + '\n' + after);
console.log('built index.html  (script: ' + code.length + ' -> ' + out.length + ' chars)');
