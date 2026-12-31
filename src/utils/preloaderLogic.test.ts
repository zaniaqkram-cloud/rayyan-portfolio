import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeOverlayState,
  computeRevealProgress,
  hexToRgbNormalized,
  isSvgMarkup,
  normalizeSvgForTexture,
  shouldSkipPreloader,
} from './preloaderLogic';

test('shouldSkipPreloader skips for reduced motion or autostart=1', () => {
  assert.equal(shouldSkipPreloader({ search: '', prefersReducedMotion: true }), true);
  assert.equal(shouldSkipPreloader({ search: '?autostart=1', prefersReducedMotion: false }), true);
  assert.equal(shouldSkipPreloader({ search: '?foo=bar', prefersReducedMotion: false }), false);
  assert.equal(shouldSkipPreloader({ search: '', prefersReducedMotion: false }), false);
});

test('hexToRgbNormalized converts 6-digit and 3-digit hex strings', () => {
  const [r, g, b] = hexToRgbNormalized('#0022ff');
  assert.equal(r, 0);
  assert.ok(Math.abs(g - 0x22 / 255) < 0.001);
  assert.equal(b, 1);

  const [wr, wg, wb] = hexToRgbNormalized('#f5f5f5');
  assert.ok(Math.abs(wr - 245 / 255) < 0.001);
  assert.ok(Math.abs(wg - 245 / 255) < 0.001);
  assert.ok(Math.abs(wb - 245 / 255) < 0.001);

  assert.deepEqual(hexToRgbNormalized('#fff'), [1, 1, 1]);
});

test('isSvgMarkup distinguishes raw SVG markup from URLs', () => {
  assert.equal(isSvgMarkup('<svg viewBox="0 0 64 64"></svg>'), true);
  assert.equal(isSvgMarkup('  <svg width="32"></svg>'), true);
  assert.equal(isSvgMarkup('/Fevicon.svg'), false);
});

test('normalizeSvgForTexture adds xmlns, dimensions, and replaces currentColor', () => {
  const raw = '<svg viewBox="0 0 64 64" class="w-8 h-8"><path fill="currentColor" d="M0 0h10v10z"/></svg>';
  const normalized = normalizeSvgForTexture(raw, 512, '#ffffff');
  assert.match(normalized, /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(normalized, /width="512"/);
  assert.match(normalized, /height="512"/);
  assert.match(normalized, /fill="#ffffff"/);
  assert.doesNotMatch(normalized, /currentColor/);
  assert.doesNotMatch(normalized, /class=/);
});

test('computeRevealProgress clamps when loop=false and wraps when loop=true', () => {
  assert.equal(computeRevealProgress(-50, 2000, false), 0);
  assert.equal(computeRevealProgress(1000, 2000, false), 0.5);
  assert.equal(computeRevealProgress(3000, 2000, false), 1);
  assert.equal(computeRevealProgress(2500, 2000, true), 0.25);
});

test('computeOverlayState switches visibility, opacity, and pointer events', () => {
  assert.deepEqual(computeOverlayState('active'), {
    visible: true,
    opacity: 1,
    pointerEvents: 'auto',
  });
  assert.deepEqual(computeOverlayState('fading'), {
    visible: true,
    opacity: 0,
    pointerEvents: 'none',
  });
  assert.deepEqual(computeOverlayState('done'), {
    visible: false,
    opacity: 0,
    pointerEvents: 'none',
  });
});
