const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const DECK_ROOT = process.env.DECK_ROOT || path.join(__dirname, '..', '..', 'slides');
const FILES = fs.readdirSync(DECK_ROOT)
  .filter((f) => f.endsWith('.html') && f !== 'index.html').sort();
assert.ok(FILES.length > 0, `DECK_ROOT has no deck .html files: ${DECK_ROOT}`);

// Repo conventions (verified on this branch): exactly one <style> block per deck,
// exactly one bare `#scaler{` rule, all `#hud{` selectors bare; no inline HUD
// styles or grouped selectors. Keep CSS matching narrow to those conventions.
function stripCssComments(css) { return css.replace(/\/\*[\s\S]*?\*\//g, ''); }
function read(f, root = DECK_ROOT) { return fs.readFileSync(path.join(root, f), 'utf8'); }
function styleOf(html) {
  const m = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
  return m ? stripCssComments(m[1]) : '';
}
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
// Brace-balanced extraction of the first `@media print { ... }` block from CSS.
function printBlock(css) {
  const m = css.match(/@media\s+print\s*\{/i);
  if (!m) return '';
  const start = m.index + m[0].length - 1;
  let depth = 0;
  for (let i = start; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') {
      depth--;
      if (depth === 0) return css.slice(start + 1, i);
    }
  }
  return '';
}
function hidesHudInPrint(css) {
  return hudRules(printBlock(css)).some((r) =>
    /(?:^|;)\s*display\s*:\s*none\s*(?:;|$)/.test(r.trim()));
}

const FIXED_DECL = /(?:^|;)\s*position\s*:\s*fixed\b/;
const POSITIONED_DECL = /(?:^|;)\s*position\s*:\s*(fixed|absolute)\b/;

function fixedHudFiles(files, root) {
  const bad = [];
  for (const f of files) {
    const rules = hudRules(styleOf(read(f, root)));
    if (rules.some((r) => FIXED_DECL.test(r))) bad.push(f);
  }
  return bad;
}
function positionedHudProblems(files, root) {
  const bad = [];
  for (const f of files) {
    const html = read(f, root);
    const css = styleOf(html);
    const rules = hudRules(css).filter((r) => POSITIONED_DECL.test(r));
    if (rules.length === 0) continue; // newer template has no positioned #hud rule (static HUD)

    const rule = rules.join(';');
    if (FIXED_DECL.test(rule)) {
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

    const topM = rule.match(/(?:^|;)\s*top\s*:\s*(\d+(?:\.\d+)?)\s*(?:px)?(?=\s*(?:;|$))/);
    if (!topM || parseFloat(topM[1]) > 40) {
      bad.push(`${f}: positioned #hud must anchor with top <= 40px`);
    }
    const bottomM = rule.match(/(?:^|;)\s*bottom\s*:\s*([^;]+)/);
    if (bottomM && !/^auto\s*$/.test(bottomM[1].trim())) {
      bad.push(`${f}: positioned #hud must not anchor to bottom`);
    }
  }
  return bad;
}
function missingPrintHide(files, root) {
  const bad = [];
  for (const f of files) {
    if (!hidesHudInPrint(styleOf(read(f, root)))) bad.push(f);
  }
  return bad;
}

test('concept decks never pin the HUD to the viewport (position:fixed)', () => {
  const bad = fixedHudFiles(FILES, DECK_ROOT);
  assert.deepEqual(
    bad,
    [],
    'a viewport-fixed #hud collides with the slide-scaled .foot page counter; anchor it in slide space: ' +
      bad.join(', ')
  );
});

test('positioned HUD shares the scaled slide frame and sits in the top chrome band', () => {
  const bad = positionedHudProblems(FILES, DECK_ROOT);
  assert.deepEqual(bad, [], bad.join('; '));
});

test('print mode keeps hiding the HUD in every deck', () => {
  const bad = missingPrintHide(FILES, DECK_ROOT);
  assert.deepEqual(bad, [], 'missing print hide rule: ' + bad.join(', '));
});

// Synthetic fixtures exercise the regex/scoping regressions on branches the live
// decks do not currently contain (whitespace after colon, print-rule placement).
function fixtureDir() {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'deck-hud-test-'));
}
function deckHtml({ hudCss, printCss, extraCss = '' }) {
  return `<!doctype html><html><head><style>
#scaler{width:1920px;height:1080px}
${extraCss}
#hud{${hudCss}}
@media print { ${printCss} }
</style></head><body><div id="scaler"><section class="slide active"><div id="hud"><span id="count"></span></div><div class="foot"></div></section></div></body></html>`;
}
function withFixture(files, fn) {
  const dir = fixtureDir();
  try {
    Object.entries(files).forEach(([name, html]) => fs.writeFileSync(path.join(dir, name), html));
    return fn(Object.keys(files).sort(), dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('position declarations with whitespace after the colon are recognized', () => {
  const tight = deckHtml({
    hudCss: 'position:absolute; right:26px; top:20px; bottom:auto',
    printCss: '#hud{display:none}'
  });
  const spaced = deckHtml({
    hudCss: 'position: absolute; right: 26px; top: 0; bottom: auto',
    printCss: '#hud{display:none}'
  });
  withFixture({ 'tight.html': tight, 'spaced.html': spaced }, (files, dir) => {
    assert.deepEqual(fixedHudFiles(files, dir), []);
    assert.deepEqual(positionedHudProblems(files, dir), []);
    assert.deepEqual(missingPrintHide(files, dir), []);
    // A spaced position:fixed must still be rejected by both guards.
    const fixed = deckHtml({
      hudCss: 'position : fixed; top: 20px',
      printCss: '#hud{display:none}'
    });
    withFixture({ 'fixed.html': fixed }, (f2, d2) => {
      assert.deepEqual(fixedHudFiles(f2, d2), ['fixed.html']);
      assert.ok(positionedHudProblems(f2, d2).some((s) => s.includes('position:fixed')));
    });
  });
});

test('print hide rule is scoped to the @media print block and accepts optional semicolon', () => {
  const noSemi = deckHtml({
    hudCss: 'position:absolute; top:20px; bottom:auto',
    printCss: '#hud { display:none }'
  });
  const withSemi = deckHtml({
    hudCss: 'position:absolute; top:20px; bottom:auto',
    printCss: '#hud { display: none; }'
  });
  withFixture({ 'nosemi.html': noSemi, 'semi.html': withSemi }, (files, dir) => {
    assert.deepEqual(missingPrintHide(files, dir), []);
  });

  // Misleading #hud{display:none} outside the print block must NOT satisfy the guard.
  const misleading = deckHtml({
    hudCss: 'position:absolute; top:20px; bottom:auto',
    extraCss: '#hud { display:none }',
    printCss: '.foot { display:none }'
  });
  // Print block present but does not hide #hud.
  const nonHiding = deckHtml({
    hudCss: 'position:absolute; top:20px; bottom:auto',
    printCss: '.foot { display:none }'
  });
  // Commented-out print hide rule must not count (comments stripped first).
  const commented = deckHtml({
    hudCss: 'position:absolute; top:20px; bottom:auto',
    printCss: '/* #hud{display:none} */ .foot{display:none}'
  });
  withFixture({ 'misleading.html': misleading, 'nonhiding.html': nonHiding, 'commented.html': commented },
    (files, dir) => {
      assert.deepEqual(missingPrintHide(files, dir), ['commented.html', 'misleading.html', 'nonhiding.html']);
    });
});
