import {validateCases} from './cases.mjs';
export const limits=Object.freeze({names:2000,addresses:4000,emails:2000,phones:2000,usernames:2000});
export const fields=Object.keys(limits);
export function validateProfile(value){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid profile');
 if(Object.keys(value).some(k=>!fields.includes(k)&&k!=='cases'))throw Error('Unknown profile fields');
 const profile=Object.fromEntries(fields.map(k=>{const v=value[k]??'';if(typeof v!=='string'||v.length>limits[k])throw Error('Invalid profile field');return [k,v]}));
 if(value.cases!==undefined)profile.cases=validateCases(value.cases);return profile;
}
export function parseBackup(text){
 if(typeof text!=='string'||text.length>132000)throw Error('Invalid backup size');
 const r=JSON.parse(text);
 if(!r||r.version!==1||Object.keys(r).sort().join(',')!=='cipher,iv,salt,version')throw Error('Invalid backup format');
 for(const [k,n] of [['salt',32],['iv',24]])if(typeof r[k]!=='string'||r[k].length!==n||!/^[a-f0-9]+$/.test(r[k]))throw Error('Invalid backup metadata');
 if(typeof r.cipher!=='string'||r.cipher.length<32||r.cipher.length>131104||r.cipher.length%2||!/^[a-f0-9]+$/.test(r.cipher))throw Error('Invalid backup ciphertext');
 return r;
}
