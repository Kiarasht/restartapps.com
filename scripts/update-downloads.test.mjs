import test from 'node:test';
import assert from 'node:assert/strict';

import {
  formatDownloadCount,
  nextAppCount,
  parseAppleSalesReport,
  parseCompactCount,
  parseGooglePlayDownloads,
  parseSamsungSellerMetric,
  samsungPeriods
} from './update-downloads.mjs';

test('parses compact store counts', () => {
  assert.equal(parseCompactCount('1K+'), 1_000);
  assert.equal(parseCompactCount('1.5M+'), 1_500_000);
  assert.equal(parseCompactCount('12,345'), 12_345);
});

test('extracts the download count from a Google Play page fragment', () => {
  const html = '<div class="ClM7O">5K+</div><div class="g1rdde">Downloads</div>';
  assert.equal(parseGooglePlayDownloads(html), 5_000);
});

test('formats a conservative combined download total', () => {
  assert.equal(formatDownloadCount(999), '999+');
  assert.equal(formatDownloadCount(1_387), '1.3K+');
  assert.equal(formatDownloadCount(15_999), '15.9K+');
  assert.equal(formatDownloadCount(1_250_000), '1.2M+');
});

test('counts initial Apple downloads and excludes updates and re-downloads', () => {
  const report = [
    'Title\tProduct Type Identifier\tUnits\tApple Identifier',
    'App One\t1F\t25\t123',
    'App One\t3F\t4\t123',
    'App One\t7F\t100\t123',
    'App Two\t1\t7\t456'
  ].join('\n');

  assert.deepEqual(parseAppleSalesReport(report, ['123', '456']), { 123: 25, 456: 7 });
});

test('a store that could not be read keeps its last figure and the others still update', () => {
  const app = { slug: 'usajobs', appleId: '6771679907' };
  const previous = { googlePlayMinimum: 5_000, appStoreDownloads: 2_100, galaxyStoreDownloads: null, updatedAt: '2026-10-04' };

  const appleFailed = nextAppCount({ app, previous, googlePlay: 10_000, appStore: null, checkedAt: '2026-12-07' });
  assert.equal(appleFailed.appStoreDownloads, 2_100);
  assert.equal(appleFailed.googlePlayMinimum, 10_000);
  assert.equal(appleFailed.combinedMinimum, 12_100);
  assert.equal(appleFailed.updatedAt, '2026-12-07');

  const googleFailed = nextAppCount({ app, previous, googlePlay: null, appStore: 2_400, checkedAt: '2026-12-07' });
  assert.equal(googleFailed.googlePlayMinimum, 5_000);
  assert.equal(googleFailed.appStoreDownloads, 2_400);
});

test('adds a Galaxy Store figure copied from Seller Portal, and an app without an Apple ID has no App Store figure', () => {
  const count = nextAppCount({
    app: { slug: 'gsa-auction-finder', galaxyStoreDownloads: 40 },
    previous: { googlePlayMinimum: 10, appStoreDownloads: null, updatedAt: '2026-10-17' },
    googlePlay: 10,
    appStore: 99,
    checkedAt: '2026-12-07'
  });
  assert.equal(count.appStoreDownloads, null);
  assert.equal(count.galaxyStoreDownloads, 40);
  assert.equal(count.combinedMinimum, 50);
  assert.equal(count.display, '50+');
  assert.equal(count.updatedAt, '2026-12-07');
});

test('nothing new keeps the last update date', () => {
  const previous = { googlePlayMinimum: 1_000, appStoreDownloads: null, galaxyStoreDownloads: null, updatedAt: '2026-10-04' };
  const count = nextAppCount({ app: { slug: 'gsa-per-diem' }, previous, googlePlay: 1_000, appStore: null, checkedAt: '2026-12-07' });
  assert.equal(count.updatedAt, '2026-10-04');
});

test('Galaxy Store periods are calendar years ending on the given day', () => {
  assert.deepEqual(samsungPeriods(2025, '2026-12-07'), [
    { startDate: '2025-01-01', endDate: '2025-12-31' },
    { startDate: '2026-01-01', endDate: '2026-12-07' }
  ]);
});

test('reads Galaxy Store downloads per app across periods from a sellerMetric response', () => {
  const response = {
    data: {
      periods: [
        { startDate: '2025-01-01', endDate: '2025-12-31', contentMetrics: { '000001234567': { total_unique_installs_filter: { value: 30 } } } },
        { startDate: '2026-01-01', endDate: '2026-12-07', contentMetrics: { '000001234567': { total_unique_installs_filter: 12 } } }
      ],
      content: [{ content: '000001234567', content_name: 'Pgnify' }]
    }
  };
  assert.deepEqual(parseSamsungSellerMetric(response), { '000001234567': { name: 'Pgnify', downloads: 42 } });
});

test('an app with a Galaxy content ID uses the API figure, and keeps its last one when Samsung fails', () => {
  const app = { slug: 'pgnify', galaxyStoreContentId: '000001234567' };
  const previous = { googlePlayMinimum: 50, appStoreDownloads: null, galaxyStoreDownloads: 20, updatedAt: '2026-12-01' };
  const fresh = nextAppCount({ app, previous, googlePlay: 50, appStore: null, galaxyStore: 42, checkedAt: '2026-12-07' });
  assert.equal(fresh.galaxyStoreDownloads, 42);
  assert.equal(fresh.combinedMinimum, 92);
  const failed = nextAppCount({ app, previous, googlePlay: 50, appStore: null, galaxyStore: null, checkedAt: '2026-12-07' });
  assert.equal(failed.galaxyStoreDownloads, 20);
});
