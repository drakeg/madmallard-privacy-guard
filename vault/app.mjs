import catalog from './catalog.mjs';
import {validateDirectory,mountDirectory} from './directory.mjs';
import {states,validateCases,metrics,draft} from './cases.mjs';
import {applyBrand} from './brand.mjs';
import {seal,openVault} from './crypto.mjs';
import {fields,validateProfile,parseBackup} from './profile.mjs';
const $=id=>document.getElementById(id), key='privacy-guard-vault-v1';
let password=null,epoch=0,busy=false,timer,cases=[],editing=null,baseline=null;
applyBrand(document);
mountDirectory(document,validateDirectory(catalog));
for(const state of states){const option=document.createElement('option');option.value=state;option.textContent=state;$('case-status').append(option)}
function clearEditor(){editing=null;$('case-form').reset();$('draft').value=''}
function renderCases(){const m=metrics(cases);$('metrics').textContent=m.confirmed+' confirmed · '+m.verified+' verified removed · '+m.minutes+' manual minutes';$('case-list').replaceChildren();for(const c of cases){const row=document.createElement('article'),label=document.createElement('p');label.textContent=c.broker+' — '+c.status;row.append(label);for(const [name,action] of [['Edit',()=>{editing=c.id;$('broker').value=c.broker;$('case-status').value=c.status;$('evidence').value=c.evidence;$('minutes').value=c.minutes}],['Preview draft',()=>{$('draft').value=draft(c.broker)}],['Delete case',()=>{if(confirm('Delete this case? Save workspace to persist.')){cases=cases.filter(x=>x.id!==c.id);clearEditor();renderCases()}}]]){const btn=document.createElement('button');btn.type='button';btn.textContent=name;btn.onclick=action;row.append(btn)}$('case-list').append(row)}}
$('cancel-edit').onclick=clearEditor;
$('case-form').onsubmit=e=>{e.preventDefault();if(!password||busy)return;try{const c={id:editing??crypto.randomUUID(),broker:$('broker').value,status:$('case-status').value,evidence:$('evidence').value,minutes:Number($('minutes').value)};cases=validateCases([...cases.filter(x=>x.id!==c.id),c]);clearEditor();renderCases();status('Case updated in memory. Encrypt and save to persist.')}catch{status('Invalid case or case limit reached.')}};
$('save-all').onclick=()=>$('form').requestSubmit();
const status=s=>{$('status').textContent=s};
function lock(){epoch++;password=null;baseline=null;cases=[];$('directory-search').value='';$('directory-search').dispatchEvent(new Event('input'));clearEditor();renderCases();clearTimeout(timer);$('password').value='';$('backup').value='';fields.forEach(f=>$(f).value='');$('profile').hidden=true;$('gate').hidden=false;status('Vault locked. Unsaved edits discarded.')}
function activity(){if(password){clearTimeout(timer);timer=setTimeout(lock,300000)}}
function show(data,p){password=p;cases=validateCases(data.cases??[]);clearEditor();renderCases();baseline=localStorage.getItem(key);fields.forEach(f=>$(f).value=data[f]);$('gate').hidden=true;$('profile').hidden=false;activity()}
function available(){if(!isSecureContext||!crypto.subtle)throw Error('Secure context required')}
async function unlock(restore){if(busy)return;busy=true;const generation=++epoch,p=$('password').value; $('password').value='';try{available();if(p.length<16||p.length>256)throw Error();const existing=localStorage.getItem(key);let data;
if(restore){if(existing!==null)throw Error();const file=$('backup').files[0];if(!file||file.size>132000)throw Error();const record=parseBackup(await file.text());data=validateProfile(await openVault(record,p));if(epoch!==generation||localStorage.getItem(key)!==null)return;localStorage.setItem(key,JSON.stringify(record))}
else{data=existing===null?validateProfile({}):validateProfile(await openVault(parseBackup(existing),p))}
if(epoch!==generation)return;show(data,p);status(restore?'Encrypted backup restored.':existing===null?'New vault: encrypt and save to persist.':'Vault unlocked.')}
catch{if(epoch===generation)status('Unable to unlock or restore. Check passphrase, backup and storage. Restore requires an empty vault.')}finally{busy=false;$('backup').value=''}}
$('unlock').onclick=()=>unlock(false);$('restore').onclick=()=>unlock(true);$('lock').onclick=lock;
$('form').onsubmit=async e=>{e.preventDefault();if(!password||busy)return;busy=true;const generation=epoch;try{const data=validateProfile({...Object.fromEntries(fields.map(f=>[f,$(f).value])),cases});const record=await seal(data,password);if(epoch!==generation)return;if(localStorage.getItem(key)!==baseline){lock();status('Vault changed in another tab. Unlock again.');return}const encoded=JSON.stringify(record);localStorage.setItem(key,encoded);baseline=encoded;status('Encrypted workspace saved on this device.');activity()}catch{if(epoch===generation)status('Save failed. Previous saved vault unchanged.')}finally{busy=false}};
$('export').onclick=()=>{if(!password||busy)return;try{const saved=localStorage.getItem(key);if(saved===null){status('Save first.');return}const url=URL.createObjectURL(new Blob([JSON.stringify(parseBackup(saved))],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='privacy-guard-encrypted.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status('Export contains saved encrypted data only.')}catch{status('Unable to export backup.')}};
$('delete').onclick=()=>{if(!password||busy)return;if(confirm('Delete this device’s saved vault? Exported copies are unaffected.')){try{localStorage.removeItem(key);lock();status('Local vault deleted.')}catch{status('Delete failed.')}}};
document.addEventListener('input',activity);document.addEventListener('pointerdown',activity);document.addEventListener('keydown',activity);
document.addEventListener('visibilitychange',()=>{if(document.hidden)lock()});window.addEventListener('pagehide',lock);window.addEventListener('storage',e=>{if(e.key===key||e.key===null)lock()});
