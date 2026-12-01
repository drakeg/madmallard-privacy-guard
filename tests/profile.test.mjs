import test from 'node:test';
import assert from 'node:assert/strict';
import {seal,openVault} from '../vault/crypto.mjs';
import {parseBackup,validateProfile} from '../vault/profile.mjs';
test('encrypted export can be restored',async()=>{const p='synthetic backup passphrase',data=validateProfile({names:'Example Person'});const backup=JSON.stringify(await seal(data,p));assert.deepEqual(validateProfile(await openVault(parseBackup(backup),p)),data)});
test('rejects invalid or oversized profile and backup',()=>{for(const v of [null,[],{unknown:'x'},{names:7},{names:'x'.repeat(2001)}])assert.throws(()=>validateProfile(v));for(const v of ['{}','null','x'.repeat(132001),JSON.stringify({version:1,salt:'a',iv:'b',cipher:'c'})])assert.throws(()=>parseBackup(v))});
