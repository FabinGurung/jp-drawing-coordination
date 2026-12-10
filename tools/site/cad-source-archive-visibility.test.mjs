import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertSourceArchiveVisibility as verify } from './cad-source-archive-visibility.mjs';

const sample = 'https://drive.google.com/file/d/SYNTHETIC_ARCHIVE_ID/view';
test('internal original reference is accepted', () => verify(sample, 'internal'));
test('internal archive query suffix is accepted', () => verify(sample + '?usp=sharing', 'internal'));
test('internal missing reference rejected', () => assert.throws(() => verify('', 'internal')));
test('internal external host rejected', () => assert.throws(() => verify('https://example.com/file/d/SYNTHETIC_ARCHIVE_ID/view', 'internal')));
test('public absent reference accepted', () => verify(null, 'public'));
test('public empty reference accepted', () => verify('', 'public'));
test('public original reference rejected', () => assert.throws(() => verify(sample, 'public')));
test('public placeholder is rejected', () => assert.throws(() => verify('#', 'public')));
test('public unexpected host rejected', () => assert.throws(() => verify('https://example.com/', 'public')));
test('default is public and fails closed', () => assert.throws(() => verify(sample)));
test('unknown phase fails closed', () => assert.throws(() => verify('', 'unknown')));
