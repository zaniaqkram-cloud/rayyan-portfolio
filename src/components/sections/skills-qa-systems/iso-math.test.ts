import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeLoupePosition,
  computeQueueRunner,
  computeRiffleLift,
  computeSettleFactor,
  computeSlowBlockProgress,
  computeTerrainHeight,
  getActiveSkillIndex,
  isoProject,
  roundedPolyPath,
} from './iso-math';

test('isoProject maps positive Z upward and symmetrical X/Y', () => {
  const origin = isoProject(0, 0, 0, 200, 150, 20, 11);
  assert.deepEqual(origin, { x: 200, y: 150 });
  const raised = isoProject(0, 0, 30, 200, 150, 20, 11);
  assert.equal(raised.x, 200);
  assert.equal(raised.y, 120);
  const plusX = isoProject(1, 0, 0, 200, 150, 20, 11);
  const plusY = isoProject(0, 1, 0, 200, 150, 20, 11);
  assert.equal(plusX.x - 200, -(plusY.x - 200));
  assert.equal(plusX.y, plusY.y);
});

test('roundedPolyPath emits smooth quadratic corner segments', () => {
  const d = roundedPolyPath(
    [
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 100, y: 100 },
      { x: 0, y: 100 },
    ],
    10,
  );
  assert.ok(d.startsWith('M'));
  assert.ok(d.includes('Q'));
  assert.ok(d.endsWith('Z'));
});

test('computeTerrainHeight elevates pillars near pointer above idle height', () => {
  const idle = computeTerrainHeight(3, 3, 1.0, null, null, 0);
  const near = computeTerrainHeight(3, 3, 1.0, 3, 3, 1);
  const far = computeTerrainHeight(0, 0, 1.0, 3, 3, 1);
  assert.ok(near > idle + 40);
  assert.ok(near > far);
});

test('computeSettleFactor locks to 1 when forceSettled and stays bounded [0..1]', () => {
  assert.equal(computeSettleFactor(1.2, true), 1);
  for (let p = 0; p < 10; p += 0.25) {
    const f = computeSettleFactor(p, false);
    assert.ok(f >= 0 && f <= 1, `Expected [0..1], got ${f}`);
  }
});

test('computeRiffleLift peaks on active card and tapers smoothly to neighbors', () => {
  assert.equal(computeRiffleLift(4, 8, 0, 4), 1);
  assert.ok(computeRiffleLift(3, 8, 0, 4) > computeRiffleLift(2, 8, 0, 4));
  assert.equal(computeRiffleLift(0, 8, 0, 4), 0);
});

test('computeLoupePosition clamps pointer values inside sheet bounds', () => {
  const clamped = computeLoupePosition(0, 200, -200, 46, 46);
  assert.deepEqual(clamped, { x: 46, y: -46 });
  const idle = computeLoupePosition(1.2, null, null, 46, 46);
  assert.ok(Math.abs(idle.x) <= 46 && Math.abs(idle.y) <= 46);
});

test('computeSlowBlockProgress keeps progress bounded and detects inspection arch', () => {
  const center = computeSlowBlockProgress(0, 1, 0.5 / 0.16, true);
  assert.equal(center.inArch, true);
  const edge = computeSlowBlockProgress(0, 1, 0.05 / 0.16, false);
  assert.equal(edge.inArch, false);
  assert.ok(edge.progress >= 0 && edge.progress <= 1);
});

test('computeQueueRunner transitions tokens across queued, running, and passed states', () => {
  const queued = computeQueueRunner(0, 1, 0.1 / 0.22);
  const running = computeQueueRunner(0, 1, 0.5 / 0.22);
  const passed = computeQueueRunner(0, 1, 0.85 / 0.22);
  assert.equal(queued.state, 'queued');
  assert.equal(running.state, 'running');
  assert.equal(passed.state, 'passed');
});

test('getActiveSkillIndex distributes scroll progress cleanly across 6 cards', () => {
  assert.equal(getActiveSkillIndex(0, 6), 0);
  assert.equal(getActiveSkillIndex(0.2, 6), 1);
  assert.equal(getActiveSkillIndex(0.5, 6), 3);
  assert.equal(getActiveSkillIndex(0.85, 6), 5);
  assert.equal(getActiveSkillIndex(1, 6), 5);
});
