import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { assets, codes, records, recordPaths } from '../src/catalog.js';

test('only data for this release tier is present', async () => {
  assert.equal(codes.size, 0);
  assert.deepEqual(Object.keys(recordPaths), records.map(({ id }) => id));
  for (const record of records) {
    assert.ok((record.minLevel ?? 0) <= 0);
    const data = JSON.parse(await readFile(recordPaths[record.id], 'utf8'));
    assert.equal(data.id, record.id);
    for (const section of data.sections) {
      assert.ok((section.level ?? 0) <= 0);
      if (section.type === 'modules') assert.ok(section.items.every(({ level = 0 }) => level <= 0));
    }
  }
  for (const { src } of Object.values(assets)) assert.ok((await readFile(src)).length);
});
