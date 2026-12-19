import test from 'node:test';
import assert from 'node:assert/strict';
import catalog from '../vault/catalog.mjs';
import {validateDirectory,searchDirectory} from '../vault/directory.mjs';
test('pinned directory validates and searches locally',()=>{const rows=validateDirectory(catalog);assert.equal(rows.length,851);assert.ok(searchDirectory(rows,'whitepages').length>0);assert.ok(searchDirectory(rows,'','background-checks').length>0);assert.equal(searchDirectory(rows,'zzzz-no-such-broker').length,0)});
test('reject unsafe links and invalid records',()=>{for(const url of ['javascript:alert(1)','http://example.com','https://a:b@example.com'])assert.throws(()=>validateDirectory([['Example','test',url,'manual']]));assert.throws(()=>validateDirectory([['name']]))});
