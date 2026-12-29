import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LAYER_EXPLODED_Z,
  LAYER_STACKED_Z,
  clamp01,
  getActiveStageIndex,
  getCardReveal,
  getExplosionFactor,
  getLayerZ,
  getStageCaption,
  projectIsometricPoint,
} from './how-i-test-math';

test('clamp01 bounds inputs and handles non-finite numbers', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(0.42), 0.42);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('getExplosionFactor holds assembled, interpolates smoothly, and locks exploded', () => {
  assert.equal(getExplosionFactor(0), 0);
  assert.equal(getExplosionFactor(0.1), 0);
  const mid = getExplosionFactor(0.44);
  assert.ok(mid > 0.45 && mid < 0.55, `Expected ~0.5 mid explosion, got ${mid}`);
  assert.equal(getExplosionFactor(0.78), 1);
  assert.equal(getExplosionFactor(1), 1);
});

test('getLayerZ interpolates symmetrically from stacked to exploded positions', () => {
  for (let i = 0; i < 4; i += 1) {
    assert.equal(getLayerZ(i, 0), LAYER_STACKED_Z[i]);
    assert.equal(getLayerZ(i, 1), LAYER_EXPLODED_Z[i]);
  }
  assert.ok(getLayerZ(0, 1) > getLayerZ(1, 1));
  assert.ok(getLayerZ(1, 1) > getLayerZ(2, 1));
  assert.ok(getLayerZ(2, 1) > getLayerZ(3, 1));
});

test('getCardReveal staggers cards monotonically and completes before unpin', () => {
  assert.equal(getCardReveal(0, 0.1), 0);
  assert.ok(getCardReveal(0, 0.35) > getCardReveal(2, 0.35));
  for (let i = 0; i < 4; i += 1) {
    assert.equal(getCardReveal(i, 0.8), 1);
    assert.equal(getCardReveal(i, 1), 1);
  }
});

test('projectIsometricPoint raises positive Z upward (smaller screen Y)', () => {
  const origin = projectIsometricPoint(0, 0, 0);
  const topLayer = projectIsometricPoint(0, 0, 132);
  const bottomLayer = projectIsometricPoint(0, 0, -132);
  assert.equal(origin.x, 0);
  assert.equal(origin.y, 0);
  assert.ok(topLayer.y < bottomLayer.y);
  assert.equal(topLayer.x, 0);
  assert.equal(bottomLayer.x, 0);
});

test('getActiveStageIndex and getStageCaption track scroll stages cleanly', () => {
  assert.equal(getActiveStageIndex(0), -1);
  assert.equal(getActiveStageIndex(0.2), 0);
  assert.equal(getActiveStageIndex(0.42), 1);
  assert.equal(getActiveStageIndex(0.6), 2);
  assert.equal(getActiveStageIndex(0.85), 3);

  assert.equal(getStageCaption(0.05), 'Core assembled');
  assert.equal(getStageCaption(0.45), 'Layers separating');
  assert.equal(getStageCaption(0.9), 'System exposed');
});
