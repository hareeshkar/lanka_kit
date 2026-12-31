import test from 'node:test';
import assert from 'node:assert/strict';

// The other tests import single files, so they did not catch a root import that Node could not load.
test('the package root loads in Node ESM', async () => {
  const root = await import('../lib/index.js');
  assert.equal(root.lookupPostalCode('11500')?.city, 'Negambo');
  assert.equal(typeof root.validateNic, 'function');
});
