import assert from 'node:assert/strict';

// Internal source QA and published-artifact QA are different security boundaries.
// Do not print the source URL on failure. The default is the public boundary.
export function assertSourceArchiveVisibility(href, phase = 'public') {
  assert.ok(phase === 'internal' || phase === 'public', 'Invalid source archive QA phase');
  if (phase === 'internal') {
    assert.ok(typeof href === 'string' && /^https:\/\/drive\.google\.com\/file\/d\/[A-Za-z0-9_-]+\/view(?:\?[^\s]*)?$/.test(href),
      'Internal build must retain a valid original archive reference');
  } else {
    assert.ok(href === null || href === '', 'Private archive target must not be published');
  }
}
