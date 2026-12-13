// Pages workflow gate: the Pages artifact must carry BOTH halves of the
// site -- the concept decks (slides/ at the site root, so every existing
// deck URL keeps working) and the mission scrolls (workshops/ served at
// /workshops/, where the new index.html lives). Pinned as text assertions:
// YAML semantic parsing is not worth a dependency, and the load-bearing
// strings are few and exact.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const REPO = path.join(__dirname, '..', '..');
const WORKFLOW = path.join(REPO, '.github', 'workflows', 'static.yml');
const SLIDES_INDEX = path.join(REPO, 'slides', 'index.html');

test('the pages workflow triggers on workshop changes', () => {
  const yaml = fs.readFileSync(WORKFLOW, 'utf8');
  const pathsBlock = yaml.split('paths:')[1]?.split('workflow_dispatch')[0] || '';
  assert.ok(
    pathsBlock.includes('slides/**'),
    'slides/ must keep triggering deploys'
  );
  assert.ok(
    pathsBlock.includes('workshops/**'),
    'workshops/ changes must redeploy the site too'
  );
});

test('the artifact carries slides at the root AND workshops at /workshops/', () => {
  const yaml = fs.readFileSync(WORKFLOW, 'utf8');
  assert.ok(
    yaml.includes('mkdir -p pages-out'),
    'the combined artifact directory must be assembled'
  );
  assert.ok(
    yaml.includes('cp -r slides/. pages-out/'),
    'slides must stay at the site root so existing deck URLs keep working'
  );
  assert.ok(
    yaml.includes('cp -r workshops/. pages-out/workshops/'),
    'the scrolls must be served at /workshops/'
  );
  assert.ok(
    /path:\s*pages-out/.test(yaml),
    'upload-pages-artifact must upload the combined directory, not slides alone'
  );
});

test('the decks index links to the mission scrolls index', () => {
  const html = fs.readFileSync(SLIDES_INDEX, 'utf8');
  assert.ok(
    html.includes('href="workshops/index.html"'),
    'slides/index.html must offer the Mission Scrolls link (one Pages site, two halves)'
  );
});
