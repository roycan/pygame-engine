const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const DECK_ROOT = process.env.DECK_ROOT || path.join(__dirname, '..', '..', 'slides');
const FILES = fs.readdirSync(DECK_ROOT)
  .filter((f) => f.endsWith('.html') && f !== 'index.html').sort();

function read(f) { return fs.readFileSync(path.join(DECK_ROOT, f), 'utf8'); }
function styleOf(html) { const m = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i); return m ? m[1] : ''; }
function hudRules(css) {
  const out = [];
  const re = /#hud\s*\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(css))) out.push(m[1]);
  return out;
}
function scalerRule(css) {
  const m = css.match(/#scaler\s*\{([^}]*)\}/);
  return m ? m[1] : '';
}

test('concept decks never pin the HUD to the viewport (position:fixed)', () => {
  const bad = [];
  for (const f of FILES) {
    const rules = hudRules(styleOf(read(f)));
    if (rules.some((r) => /(?:^|;)\s*position\s*:\s*fixed\b/.test(r))) bad.push(f);
  }
  assert.deepEqual(
    bad,
    [],
    'a viewport-fixed #hud collides with the slide-scaled .foot page counter; anchor it in slide space: ' +
      bad.join(', ')
  );
});

test('positioned HUD shares the scaled slide frame and sits in the top chrome band', () => {
  const bad = [];
  for (const f of FILES) {
    const html = read(f);
    const css = styleOf(html);
    const rules = hudRules(css).filter((r) => /(?:^|;)\s*position\s*:(fixed|absolute)\b/.test(r));
    if (rules.length === 0) continue; // newer template has no positioned #hud rule (static HUD)

    const rule = rules.join(';');
    if (/(?:^|;)\s*position\s*:\s*fixed\b/.test(rule)) {
      bad.push(`${f}: #hud is position:fixed`);
      continue;
    }

    const dom = new JSDOM(html);
    const doc = dom.window.document;
    const hud = doc.getElementById('hud');
    const scaler = doc.getElementById('scaler');
    if (!hud || !scaler || !hud.closest('#scaler')) {
      bad.push(`${f}: #hud is not inside #scaler`);
    }

    const sc = scalerRule(css);
    if (!/(?:^|;)\s*width\s*:\s*1920px\b/.test(sc) || !/(?:^|;)\s*height\s*:\s*1080px\b/.test(sc)) {
      bad.push(`${f}: #scaler lacks explicit 1920px x 1080px frame`);
    }

    const topM = rule.match(/(?:^|;)\s*top\s*:\s*(\d+(?:\.\d+)?)px/);
    if (!topM || parseFloat(topM[1]) > 40) {
      bad.push(`${f}: positioned #hud must anchor with top <= 40px (slide padding-top is 80px)`);
    }
    const bottomM = rule.match(/(?:^|;)\s*bottom\s*:\s*([^;]+)/);
    if (bottomM && !/^auto\s*$/.test(bottomM[1].trim())) {
      bad.push(`${f}: positioned #hud must not anchor to bottom`);
    }
  }
  assert.deepEqual(bad, [], bad.join('; '));
});

test('print mode keeps hiding the HUD in every deck', () => {
  const bad = [];
  for (const f of FILES) {
    if (!/@media\s+print\s*\{[\s\S]*?#hud\s*\{\s*display\s*:\s*none\s*\}/.test(read(f))) bad.push(f);
  }
  assert.deepEqual(bad, [], 'missing print hide rule: ' + bad.join(', '));
});
