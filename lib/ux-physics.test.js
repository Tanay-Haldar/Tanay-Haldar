import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMagneticOffset,
  calculatePillGlide,
  calculateVelocityTilt,
  calculateRubberBand,
  computeHoldProgress,
  computeMenuOrigin,
  filterPortfolioProjects
} from './ux-physics.js';

test('calculateMagneticOffset centers at zero and applies amplified label parallax', () => {
  const rect = { left: 100, top: 100, width: 200, height: 50 };
  const center = calculateMagneticOffset(200, 125, rect, 10);
  assert.deepEqual(center, { x: 0, y: 0, labelX: 0, labelY: 0 });

  const rightEdge = calculateMagneticOffset(300, 125, rect, 10);
  assert.equal(rightEdge.x, 10);
  assert.equal(rightEdge.labelX, 4.5);
  assert.equal(rightEdge.y, 0);
});

test('calculatePillGlide stretches toward target tab before settling', () => {
  const container = { left: 0 };
  const from = { left: 20, width: 80 };
  const to = { left: 160, width: 120 };

  const glide = calculatePillGlide(from, to, container);
  assert.equal(glide.direction, 1);
  assert.equal(glide.endLeft, 160);
  assert.equal(glide.endWidth, 120);
  assert.ok(glide.stretchWidth > glide.endWidth, 'pill should stretch during glide');
  assert.ok(glide.stretchLeft > glide.startLeft && glide.stretchLeft < glide.endLeft);
});

test('calculateVelocityTilt clamps tilt angle proportionally to drag velocity', () => {
  assert.equal(calculateVelocityTilt(0, 16), 0);
  assert.ok(calculateVelocityTilt(12, 16) > 0);
  assert.ok(calculateVelocityTilt(-12, 16) < 0);
  assert.equal(calculateVelocityTilt(500, 10, 14), 14);
  assert.equal(calculateVelocityTilt(-500, 10, 14), -14);
});

test('calculateRubberBand damps overscroll asymptotically', () => {
  assert.equal(calculateRubberBand(0, 320), 0);
  const smallPull = calculateRubberBand(40, 320);
  const hugePull = calculateRubberBand(400, 320);
  assert.ok(smallPull > 0 && smallPull < 40);
  assert.ok(hugePull > smallPull && hugePull < 320);
  assert.equal(calculateRubberBand(-40, 320), -smallPull);
});

test('computeHoldProgress tracks progress and completion threshold', () => {
  assert.deepEqual(computeHoldProgress(0, 900), { progress: 0, completed: false });
  assert.deepEqual(computeHoldProgress(450, 900), { progress: 0.5, completed: false });
  assert.deepEqual(computeHoldProgress(950, 900), { progress: 1, completed: true });
});

test('computeMenuOrigin aligns transform-origin to right edge near viewport boundary', () => {
  const leftTrigger = { left: 100, right: 180, bottom: 200 };
  assert.equal(computeMenuOrigin(leftTrigger, 220, 1440).transformOrigin, 'top left');

  const rightTrigger = { left: 1300, right: 1380, bottom: 200 };
  assert.equal(computeMenuOrigin(rightTrigger, 220, 1440).transformOrigin, 'top right');
});

test('filterPortfolioProjects filters by category, search query, year, ASIN, and favorites', () => {
  const sample = [
    { id: 'carrom', title: 'Carrom King Classic', subtitle: 'Google Play · Production', summary: 'Unity physics', outcome: '129 acquisitions', identifier: 'com.quantamcore.carromking', category: 'games', year: 2026, stack: ['Unity', 'C#'] },
    { id: 'winterborne', title: 'Winterborne: Volume One', subtitle: 'Amazon KDP · Kindle Select', summary: 'Fiction volume', outcome: 'ASIN B0HW1QPCG3 · $4.99', identifier: 'B0HW1QPCG3', category: 'publications', year: 2026, stack: ['Amazon KDP'] },
    { id: 'smoke', title: 'Smoke Signals', subtitle: 'Internet Archive', summary: 'Biomarker study CYP1A1 NRF2', category: 'publications', year: 2026, stack: ['Research'] },
    { id: 'ciphersmith', title: 'CipherSmith', subtitle: 'GitHub · C++', summary: 'Password security tool', category: 'tools', year: 2025, stack: ['C++', 'Security'] },
    { id: 'purbita', title: 'Purbita | At The Past', subtitle: 'Internet Archive', summary: 'Archived novella', category: 'publications', year: 2024, stack: ['Literature'] }
  ];

  assert.equal(filterPortfolioProjects(sample, { category: 'all', maxYear: 2026 }).length, 5);
  assert.equal(filterPortfolioProjects(sample, { category: 'games', maxYear: 2026 }).length, 1);
  assert.equal(filterPortfolioProjects(sample, { category: 'publications', maxYear: 2026 }).length, 3);
  assert.equal(filterPortfolioProjects(sample, { query: 'B0HW1QPCG3', maxYear: 2026 })[0].id, 'winterborne');
  assert.equal(filterPortfolioProjects(sample, { query: 'com.quantamcore.carromking', maxYear: 2026 })[0].id, 'carrom');
  assert.equal(filterPortfolioProjects(sample, { query: 'cyp1a1', maxYear: 2026 })[0].id, 'smoke');
  assert.equal(filterPortfolioProjects(sample, { maxYear: 2024 }).length, 1);
  assert.equal(filterPortfolioProjects(sample, { favoritesOnly: true, favoriteIds: ['carrom'] }).length, 1);
});
