import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTACT_INFO, NAV_ITEMS, PROJECT_LINKS, SITE_LINKS } from '../data/links';
import { RESUME_DATA } from '../data/resumeData';
import { copyTextSafely, getExternalAnchorAttributes, isExternalHttpUrl } from './resumeHelpers';

test('centralized links match required URLs and labels', () => {
  assert.equal(SITE_LINKS.vivamos.label, 'Vivamos (Spanish)');
  assert.equal(SITE_LINKS.vivamos.href, 'https://share.google/7X4ZgxD34lAcbIH6r');
  assert.equal(SITE_LINKS.qhub.label, 'Q-Hub');
  assert.equal(SITE_LINKS.qhub.href, 'https://share.google/56sNOpiLxEN4BZWJR');
  assert.equal(SITE_LINKS.linkedin.href, 'https://www.linkedin.com/in/rayyan-rao-235907227/');
  assert.equal(SITE_LINKS.github.href, 'https://github.com/rayyanrao');
  assert.equal(SITE_LINKS.email.href, 'mailto:rayyanrao007@gmail.com');
  assert.equal(CONTACT_INFO.email, 'rayyanrao007@gmail.com');
  assert.equal(PROJECT_LINKS.length, 2);
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['About', 'Projects', 'How I Test', 'Systems', 'Resume']
  );
  assert.equal(NAV_ITEMS.find((item) => item.id === 'resume')?.route, '/resume');
});

test('getExternalAnchorAttributes secures http/https links only', () => {
  assert.deepEqual(getExternalAnchorAttributes(SITE_LINKS.vivamos.href), {
    target: '_blank',
    rel: 'noopener noreferrer',
  });
  assert.deepEqual(getExternalAnchorAttributes(SITE_LINKS.qhub.href), {
    target: '_blank',
    rel: 'noopener noreferrer',
  });
  assert.deepEqual(getExternalAnchorAttributes(SITE_LINKS.email.href), {});
  assert.equal(isExternalHttpUrl('mailto:rayyanrao007@gmail.com'), false);
  assert.equal(isExternalHttpUrl('https://github.com/rayyanrao'), true);
});

test('only the current XCatalyst role carries isCurrent status', () => {
  const currentRoles = RESUME_DATA.experience.filter((item) => item.isCurrent);
  assert.equal(currentRoles.length, 1);
  assert.equal(currentRoles[0].company, 'XCatalyst');
  assert.equal(currentRoles[0].period, 'May 2026 – Present');
  assert.deepEqual(
    currentRoles[0].projectLinks?.map((l) => l.id),
    ['qhub', 'vivamos']
  );
});

test('resume highlights stick to CV metrics without invented percentages', () => {
  const allHighlights = RESUME_DATA.experience.flatMap((exp) => exp.highlights).join(' ');
  assert.match(allHighlights, /1,000\+/);
  assert.match(allHighlights, /200\+/);
  assert.equal(/%/.test(allHighlights), false);
});

test('copyTextSafely uses provided clipboard API and handles rejection cleanly', async () => {
  let copied = '';
  const ok = await copyTextSafely('rayyanrao007@gmail.com', {
    writeText: async (val) => {
      copied = val;
    },
  });
  assert.equal(ok, true);
  assert.equal(copied, 'rayyanrao007@gmail.com');

  const failed = await copyTextSafely('rayyanrao007@gmail.com', {
    writeText: async () => {
      throw new Error('denied');
    },
  });
  assert.equal(failed, false);
});
