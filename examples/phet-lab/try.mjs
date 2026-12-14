// Runs phet-lab.js on a PhET simulation page with the toolkit's building blocks, presses the
// lab's keys with a real keyboard, and prints what the lab said after each one.
//
//   node examples/phet-lab/try.mjs [address] [--generic] [--keys "n n n ArrowRight ArrowUp"]
//
// The address defaults to PhET's Buoyancy: Basics. Speech is recorded, not played.
// CHROME names the browser to use when Playwright's own is not installed.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { chromium } from 'playwright';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); return i < 0 ? null : args.splice(i, 2)[1]; };
const keysArg = flag('--keys');
const generic = args.includes('--generic') && !!args.splice(args.indexOf('--generic'), 1);
const url = args[0] || 'https://phet.colorado.edu/sims/html/buoyancy-basics/latest/buoyancy-basics_all.html?screens=2';
const DEFAULT_KEYS = 'h n n n ArrowRight ArrowRight ArrowRight ArrowRight ArrowLeft ArrowLeft ArrowUp ArrowUp ArrowDown ArrowLeft ArrowDown ArrowUp Shift+ArrowRight Shift+ArrowRight Shift+ArrowRight Shift+ArrowUp z z z Control+ArrowRight Control+ArrowRight Control+ArrowRight Control+ArrowLeft Control+ArrowLeft Control+ArrowLeft Control+Enter hold:ArrowUp:1500 hold:ArrowDown:2500 Space r';

const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME || undefined, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
await page.addInitScript(() => {
  window.__said = [];
  const fake = { speaking: false, pending: false, paused: false, getVoices: () => [], cancel() {}, pause() {}, resume() {}, addEventListener() {}, removeEventListener() {},
    speak(u) { window.__said.push(u.text); setTimeout(() => { u.onstart?.({}); setTimeout(() => u.onend?.({}), 30); }, 5); } };
  Object.defineProperty(window, 'speechSynthesis', { value: fake, configurable: true });
});
await page.goto(url);
const before = await page.evaluate(() => document.body.children.length);
await page.addScriptTag({ path: path.join(here, '../../extension/vendor/blocks.js') });
let code = readFileSync(path.join(here, 'phet-lab.js'), 'utf8').replace('export default {', 'window.__phetLab = {');
if (generic) code = code.replace("const SIMULATIONS = {", "const SIMULATIONS = {}; const UNUSED_ENTRIES = {");
await page.addScriptTag({ content: code });
const enabled = await page.evaluate(async () => {
  const toolkit = window.__ai4a11yBlocks.create({ adapter: 'phet-lab' });
  return await window.__phetLab.enable({}, toolkit);
});
console.log('enable() returned', enabled, '| page errors:', errors.length);
if (enabled === false) { await browser.close(); process.exit(0); }
const said = async (from) => page.evaluate((n) => window.__said.slice(n), from);
const count = () => page.evaluate(() => window.__said.length);
const focus = () => page.evaluate(() => { const a = document.activeElement; return a ? (a.getAttribute('aria-label') || a.textContent || a.tagName).trim().slice(0, 40) : 'none'; });
console.log('before opening: said', JSON.stringify(await said(0)), '| focus:', await focus());
// The lab's button is first in the tab order. PhET puts focus on its own heading when it
// loads, so the button is one Shift with Tab back from there.
await page.keyboard.press('Shift+Tab');
console.log('after Shift with Tab, focus:', await focus());
let mark = await count();
await page.keyboard.press('Enter');
await page.waitForTimeout(800);
console.log('[open]', JSON.stringify(await said(mark)), '| focus:', await focus());
for (const step of (keysArg || DEFAULT_KEYS).split(/\s+/)) {
  mark = await count();
  if (step.startsWith('hold:')) { const [, k, ms] = step.split(':'); await page.keyboard.down(k); await page.waitForTimeout(+ms); await page.keyboard.up(k); } else await page.keyboard.press(step);
  await page.waitForTimeout(/^(Arrow(Up|Down)|z|Control\+Enter|Space|hold)/.test(step) ? 2600 : 500);
  console.log(`[${step}]`, JSON.stringify(await said(mark)), /Enter|Space|hold/.test(step) ? '| focus: ' + await focus() : '');
}
console.log('rows:', JSON.stringify(await page.evaluate(() => { const m = window.__phetLab.lab.rows(); return { title: m.title, entry: !!m.entry, settings: m.settings.map((x) => x.label), readings: m.readings.map((x) => x.say), actions: m.actions.map((x) => x.label) }; })));
await page.evaluate(() => window.__phetLab.disable());
console.log('after disable(): added elements left', await page.evaluate((n) => document.body.children.length - n - 2, before), '| toolkit elements left', await page.evaluate(() => document.querySelectorAll('[data-ai4a11y-ui]').length), '| page errors:', JSON.stringify(errors));
await browser.close();
