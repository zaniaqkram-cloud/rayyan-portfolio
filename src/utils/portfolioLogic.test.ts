import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeEaseOutProgress,
  filterProjectsByCategory,
  formatCounterDisplay,
  getNextCyclicIndex,
  shouldSkipLoadingFromSearch,
  validateContactForm,
} from './portfolioLogic';

test('formatCounterDisplay pads numbers cleanly from 000 to 100', () => {
  assert.equal(formatCounterDisplay(0), '000');
  assert.equal(formatCounterDisplay(7), '007');
  assert.equal(formatCounterDisplay(42), '042');
  assert.equal(formatCounterDisplay(100), '100');
  assert.equal(formatCounterDisplay(135), '100');
  assert.equal(formatCounterDisplay(-4), '000');
});

test('computeEaseOutProgress reaches 0 at start and 100 at completion', () => {
  assert.equal(computeEaseOutProgress(0, 2700), 0);
  const mid = computeEaseOutProgress(1350, 2700);
  assert.ok(mid > 50 && mid < 100);
  assert.equal(computeEaseOutProgress(2700, 2700), 100);
  assert.equal(computeEaseOutProgress(3200, 2700), 100);
});

test('getNextCyclicIndex wraps cleanly across arrays', () => {
  assert.equal(getNextCyclicIndex(0, 4), 1);
  assert.equal(getNextCyclicIndex(3, 4), 0);
  assert.equal(getNextCyclicIndex(2, 3), 0);
  assert.equal(getNextCyclicIndex(0, 0), 0);
});

test('shouldSkipLoadingFromSearch detects autostart=1', () => {
  assert.equal(shouldSkipLoadingFromSearch('?autostart=1'), true);
  assert.equal(shouldSkipLoadingFromSearch('?foo=bar&autostart=1'), true);
  assert.equal(shouldSkipLoadingFromSearch('?autostart=0'), false);
  assert.equal(shouldSkipLoadingFromSearch(''), false);
});

test('filterProjectsByCategory filters accurately and handles All', () => {
  const sample = [
    { id: '1', category: 'Motion' },
    { id: '2', category: 'Architecture' },
    { id: '3', category: 'Identity' },
  ];
  assert.equal(filterProjectsByCategory(sample, 'All').length, 3);
  assert.deepEqual(
    filterProjectsByCategory(sample, 'Motion').map((x) => x.id),
    ['1']
  );
  assert.deepEqual(filterProjectsByCategory(sample, 'Editorial'), []);
});

test('validateContactForm catches invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad-email', message: 'Hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Clara Vance',
    email: 'clara@studio.co',
    message: 'Interested in collaborating on our Q3 brand launch.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
