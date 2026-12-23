// Mission Scrolls index gate: workshops/index.html is the phone-first
// landing page that lists every workshop markdown as a card linking to its
// GitHub blob view (GitHub renders the md AND resolves the scroll's
// relative images). The page contract is asserted here BEFORE the page
// exists (TDD), and every filename claim is checked against the real
// filesystem -- a typo in any link fails this gate instead of shipping
// broken links to students.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const REPO = path.join(__dirname, '..', '..');
const WORKSHOPS_DIR = path.join(REPO, 'workshops');
const SLIDES_DIR = path.join(REPO, 'slides');
const INDEX_PATH = path.join(WORKSHOPS_DIR, 'index.html');

// The one repo the blob links may point at. Workshop 01 already hardcodes
// the same clone URL (workshops/workshop_01_meet_the_engine.md), so this
// stays a one-line find/replace if the repo ever moves.
const BLOB_BASE =
  'https://github.com/roycan/pygame-engine/blob/main/workshops/';

// Teaching order IS pedagogy: the scroll numbering is the curriculum
// sequence, so the index must present it in this exact order, with each
// mission's companion docs (records, printables, the ILA) right after it.
const TEACHING_ORDER = [
  'workshop_01_meet_the_engine.md',
  '02_mission_d1-c2_rogue_edu.md',
  '03_mission_c3_summon_shadow.md',
  '04_mission_c4_tactical_retreat.md',
  '05_mission_c5_mimics_trap.md',
  '06_mission_c6_forbidden_summon.md',
  '07_mission_b1_three_shinobi_one_game.md',
  '08_mission_b2_three_shinobi_one_trusted_change.md',
  '08_mission_b2_ila_conflicting_scrolls.md',
  '09_mission_d4_shinobi_blueprint.md',
  '09_mission_d4_record.md',
  '10_mission_d5_three_shinobi_one_feasible_mission.md',
  '10_mission_d5_feature_menu.md',
  '10_mission_d5_squad_mission_management_card.md',
  '11_mission_c7_the_library_scroll.md',
  '11_mission_c7_lab_record.md',
  '12_mission_c8_the_shinobi_data_ledger.md',
  '12_mission_c8_data_record.md',
  '13_mission_c9_the_shinobis_tally_scroll.md',
  '14_mission_c10_four_scrolls_one_truth.md',
  '15_mission_c11_the_honest_chart.md',
  '16_mission_c12_the_broken_seal.md',
  '17_mission_c13_the_scribes_mark.md',
  // Optional bonus (B-3): series-numbered 08 alongside B-2 and the B-2 ILA
  // (its files run right after them), but listed after the five phases because
  // it is optional, not a curriculum phase. Card position is unchanged.
  '08_mission_b3_the_shinobis_working_tree_toolkit.md',
  // E-series (Quarter 4 project workshops): also not one of the five phases,
  // so it sits after the bonus block. NN runs 19-22 in teaching order:
  // E-1 (SG24), E-2 (SG25), E-3 (SG26), E-4 (SG27). SG28 has no scroll.
  '19_mission_e1_the_reforge.md',
  '20_mission_e2_the_mission_board.md',
  '21_mission_e3_the_village_council.md',
  '22_mission_e4_the_broken_lab.md',
];

// Disk truth: every markdown in workshops/ is a scroll. A new workshop
// .md dropped into the folder makes this set grow -- and the bidirectional
// check below fails until the index gains its card.
// Concept-deck pairings: a scroll and its SG deck are one discoverable
// pair. Only the MAIN scrolls (missions, workshops, the ILA) pair with a
// deck; companion records and printables are worksheets, not concepts.
// Chip hrefs are site-root relative: on Pages the decks live at the site
// root and this page at /workshops/, so "../SGxx....html" is the honest path.
const DECK_PAIRINGS = {
  '07_mission_b1_three_shinobi_one_game.md':
    'SG13_git-github-concept-deck.html',
  '08_mission_b2_three_shinobi_one_trusted_change.md':
    'SG14_git-collaboration-concept-deck.html',
  '08_mission_b2_ila_conflicting_scrolls.md':
    'SG14_git-collaboration-concept-deck.html',
  '11_mission_c7_the_library_scroll.md':
    'SG17_frameworks-libraries-concept-deck.html',
  '12_mission_c8_the_shinobi_data_ledger.md':
    'SG18_data-handling-concept-deck.html',
  '13_mission_c9_the_shinobis_tally_scroll.md':
    'SG19_basic-data-analysis-concept-deck.html',
  '14_mission_c10_four_scrolls_one_truth.md':
    'SG20_handling-data-sources-concept-deck.html',
  '15_mission_c11_the_honest_chart.md':
    'SG21_data-visualization-concept-deck.html',
  '16_mission_c12_the_broken_seal.md':
    'SG22_ethical-use-of-data-concept-deck.html',
  '17_mission_c13_the_scribes_mark.md':
    'SG23_code-documentation-concept-deck.html',
  '19_mission_e1_the_reforge.md':
    'SG24_modular-design-concept-deck.html',
  '20_mission_e2_the_mission_board.md':
    'SG25_project-tools-and-doc-collaboration-concept-deck.html',
  '21_mission_e3_the_village_council.md':
    'SG26_code-collaboration-concept-deck.html',
  '22_mission_e4_the_broken_lab.md':
    'SG27_solid-srp-concept-deck.html',
};

const onDisk = fs
  .readdirSync(WORKSHOPS_DIR)
  .filter((f) => f.endsWith('.md'))
  .sort();

// Parse once; every test below reads from this DOM. If the page is
// missing, `source`/`doc` stay null and requireDoc() fails each test
// with a clear message instead of crashing the whole file.
let source = null;
let doc = null;
try {
  source = fs.readFileSync(INDEX_PATH, 'utf8');
  doc = new JSDOM(source).window.document;
} catch {
  // deliberately left null -- the tests below report it
}

function requireDoc() {
  assert.ok(
    doc,
    'workshops/index.html must exist and parse as HTML (Phase 2 builds it)'
  );
}

test('workshops/index.html exists and parses as HTML', () => {
  requireDoc();
  assert.ok(doc.documentElement, 'the file must contain a full document');
});

test('the page is phone-first (70% of the audience is on phones)', () => {
  requireDoc();
  const viewport = doc.querySelector('meta[name="viewport"]');
  assert.ok(viewport, 'a viewport meta tag is required for phones');
  // Text-based CSS markers, same style as the repo's existing
  // phone-first gate in tests/test_frontend_structure.py. jsdom cannot
  // compute layout, so the responsive CONTRACT is pinned by these:
  assert.ok(source.includes('@media'), 'responsive breakpoints are required');
  assert.ok(
    source.includes('max-width: 640px'),
    'a phone-width breakpoint is required'
  );
  assert.ok(
    source.includes('clamp('),
    'fluid clamp() typography keeps headings readable on 360px screens'
  );
  assert.ok(
    source.includes('word-break'),
    'long filenames must wrap (word-break) instead of forcing scroll'
  );
  assert.ok(
    source.includes(':focus-visible'),
    'keyboard/touch focus states are required (no hover-only affordances)'
  );
});

test('five teaching-order phase sections structure the page', () => {
  requireDoc();
  const sections = doc.querySelectorAll('main section.phase');
  assert.equal(sections.length, 5, 'the five curriculum phases');
  for (const section of sections) {
    assert.ok(
      section.querySelector('h2'),
      'every phase section needs a heading'
    );
  }
});

test('every workshop markdown has exactly one scroll card, no dead links', () => {
  requireDoc();
  const cards = [...doc.querySelectorAll('a.card')];
  assert.equal(
    cards.length,
    onDisk.length,
    `card count must match the ${onDisk.length} markdown scrolls on disk`
  );
  const names = [];
  for (const card of cards) {
    const href = card.getAttribute('href') || '';
    assert.ok(
      href.startsWith(BLOB_BASE),
      `scroll links must point at GitHub blob view, got: ${href}`
    );
    const name = href.slice(BLOB_BASE.length);
    assert.ok(
      onDisk.includes(name),
      `card links to "${name}" which does not exist in workshops/`
    );
    names.push(name);
  }
  assert.deepEqual(
    [...new Set(names)].sort(),
    onDisk,
    'coverage must be bidirectional: no orphans, no duplicates'
  );
});

test('cards appear in teaching order, with a scannable mission badge', () => {
  requireDoc();
  const names = [...doc.querySelectorAll('a.card')].map((c) =>
    (c.getAttribute('href') || '').slice(BLOB_BASE.length)
  );
  assert.deepEqual(
    names,
    TEACHING_ORDER,
    'the numbering is the curriculum sequence -- order is load-bearing'
  );
  for (const card of doc.querySelectorAll('a.card')) {
    const badge = card.querySelector('.badge');
    assert.ok(badge, 'every card needs a mission badge');
    assert.ok(
      badge.textContent.trim().length > 0,
      'the mission badge must not be empty'
    );
  }
});

test('any deck cross-link must resolve to a real concept deck in slides/', () => {
  requireDoc();
  const deckFiles = new Set(fs.readdirSync(SLIDES_DIR));
  for (const deck of doc.querySelectorAll('a.deck')) {
    const href = deck.getAttribute('href') || '';
    const file = href.split('/').pop();
    assert.ok(
      deckFiles.has(file),
      `deck link "${href}" does not match a file in slides/`
    );
  }
});

test('paired scrolls carry their deck chip; the header links the decks index', () => {
  requireDoc();
  const deckFiles = new Set(fs.readdirSync(SLIDES_DIR));
  for (const [md, deck] of Object.entries(DECK_PAIRINGS)) {
    assert.ok(
      deckFiles.has(deck),
      `pairing table references "${deck}" which does not exist in slides/`
    );
    const card = doc.querySelector(`a.card[href="${BLOB_BASE}${md}"]`);
    assert.ok(card, `the scroll "${md}" must have a card`);
    const slot = card.closest('.slot');
    assert.ok(slot, 'cards must sit inside a .slot wrapper');
    const chip = slot.querySelector('a.deck');
    assert.ok(
      chip,
      `the scroll "${md}" must carry its concept-deck chip`
    );
    assert.equal(
      chip.getAttribute('href'),
      `../${deck}`,
      `the deck chip for "${md}" must point at ../${deck} (site-root relative)`
    );
  }
  const decksIndex = doc.querySelector('a[href="../index.html"]');
  assert.ok(decksIndex, 'the header must link back to the concept-decks index');
  assert.ok(
    decksIndex.textContent.trim().length > 0,
    'the decks-index link must have visible text'
  );
});
