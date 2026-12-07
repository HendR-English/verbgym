// Bouwt src/ om tot één bestand: dist/index.html
//   npm run dev    -> leesbaar (voor testen op je eigen computer)
//   npm run build  -> verkleind en onleesbaar gemaakt (voor online)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import CleanCSS from 'clean-css';
import { minify } from 'terser';
import JavaScriptObfuscator from 'javascript-obfuscator';

const dev = process.argv.includes('--dev');
const src = (f) => readFileSync(new URL('./src/' + f, import.meta.url), 'utf8');

// De volgorde doet ertoe: elk bestand mag gebruiken wat eerder is gedefinieerd.
const JS_BESTANDEN = [
  'basis.js',          // analytics + licht/donker thema
  'werkwoorden.js',    // alle werkwoorden en contextzinnen
  'hulp.js',           // hulpfuncties, spelstatus, gedeelde onderdelen
  'home.js',           // startscherm
  'spiekbriefje.js',   // spiekbriefje
  'rijtjes.js',        // oefenvorm 1: rijtjes stampen
  'context.js',        // oefenvorm 2: in de context
  'speedrun.js',       // oefenvorm 3: speedrun
  'instelscherm.js',   // instelschermen puzzel en memory
  'kruiswoord.js',     // oefenvorm 4: kruiswoordpuzzel
  'memory.js',         // oefenvorm 5: memory
  'resultaat.js',      // resultaatscherm
  'events.js',         // klikken en toetsen, start de app
];

const BANNER = '© 2026 HendR - Verb Gym. Niet kopiëren of hergebruiken zonder toestemming.';

let js = "(function(){\n'use strict';\n" + JS_BESTANDEN.map(src).join('\n') + '\n})();\n';
let css = src('stijl.css');

if (!dev) {
  const m = await minify(js, { compress: { passes: 2 }, mangle: true, format: { comments: false } });
  if (m.error) throw m.error;
  js = JavaScriptObfuscator.obfuscate(m.code, {
    compact: true,
    identifierNamesGenerator: 'mangled-shuffled',
    stringArray: true,
    stringArrayThreshold: 0.75,
    stringArrayEncoding: [],
    rotateStringArray: true,
    shuffleStringArray: true,
    splitStrings: false,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    selfDefending: false,
    debugProtection: false,
    disableConsoleOutput: false,
    transformObjectKeys: false,
    unicodeEscapeSequence: false,
  }).getObfuscatedCode();
  const c = new CleanCSS({ level: 2 }).minify(css);
  if (c.errors.length) throw new Error(c.errors.join('\n'));
  css = c.styles;
}

let html = src('index.html');
html = html.replace('<!--CSS-->', () => '<style>' + (dev ? '\n' : '') + css + '</style>');
html = html.replace('<!--JS-->', () => '<script>' + (dev ? '\n' : '') + js + '</script>');
html = html.replace('<!doctype html>', () => '<!doctype html>\n<!-- ' + BANNER + ' -->');

mkdirSync(new URL('./dist/', import.meta.url), { recursive: true });
writeFileSync(new URL('./dist/index.html', import.meta.url), html);
console.log((dev ? 'dev' : 'build') + ': dist/index.html (' + Math.round(html.length / 1024) + ' kB)');
