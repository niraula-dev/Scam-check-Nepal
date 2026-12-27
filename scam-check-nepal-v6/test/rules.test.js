import test from 'node:test'; import assert from 'node:assert';
import { decide } from '../src/services/matching.service.js';
const fields = { reference: 'A1', amountMinor: 100, minute: '2026-12-27 10:00' };
const record = { amount_minor: '100', receiver: 'me', txn_minute: fields.minute, status: 'success' };
const s = o => decide({ fields, record, receiver: 'me', confidence: 90, ...o }).status;
test('safety rules', () => {
  assert.equal(s({}), 'verified');
  assert.equal(s({ record: undefined }), 'unverified');
  assert.equal(s({ record: { ...record, status: 'pending' } }), 'pending');
  assert.equal(s({ record: { ...record, status: 'reversed' } }), 'failed');
  assert.equal(s({ flags: ['reference_reused'] }), 'suspicious');
  assert.equal(s({ confidence: 20 }), 'pending');
});
