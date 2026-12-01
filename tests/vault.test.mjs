import test from 'node:test';
import assert from 'node:assert/strict';
import {seal,openVault} from '../vault/crypto.mjs';
const p='synthetic test passphrase only', profile={names:'Fictional Person',emails:'example@example.invalid'};
test('round trip and randomized records',async()=>{const a=await seal(profile,p),b=await seal(profile,p);assert.deepEqual(await openVault(a,p),profile);assert.notEqual(a.salt,b.salt);assert.notEqual(a.iv,b.iv);assert.notEqual(a.cipher,b.cipher);assert.ok(!JSON.stringify(a).includes(profile.names));});
test('wrong password and tampered ciphertext rejected',async()=>{const a=await seal(profile,p);await assert.rejects(openVault(a,'incorrect passphrase'));a.cipher=(a.cipher[0]==='0'?'1':'0')+a.cipher.slice(1);await assert.rejects(openVault(a,p));});
test('invalid metadata and short password rejected',async()=>{await assert.rejects(seal(profile,'short'));await assert.rejects(openVault({version:2},p));await assert.rejects(openVault({version:1,salt:'aa',iv:'bb',cipher:'cc'},p));});
