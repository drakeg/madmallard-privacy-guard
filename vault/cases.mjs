export const states=['suspected','confirmed','drafted','submitted','responded','verified','reappeared','not-mine'];
const text=(v,n)=>{if(typeof v!=='string'||v.length>n)throw Error('Invalid case field');return v};
export function validateCases(value=[]){
 if(!Array.isArray(value)||value.length>80)throw Error('Case limit exceeded');
 const ids=new Set();
 return value.map(c=>{
  if(!c||typeof c!=='object'||Array.isArray(c))throw Error('Invalid case');
  const id=text(c.id,80),broker=text(c.broker,150),status=text(c.status,20),evidence=text(c.evidence??'',300),minutes=c.minutes??0;
  if(!id||!broker.trim()||ids.has(id)||!states.includes(status)||!Number.isInteger(minutes)||minutes<0||minutes>100000)throw Error('Invalid case');
  ids.add(id);return {id,broker,status,evidence,minutes};
 });
}
export function metrics(cases){const c=validateCases(cases);const confirmed=c.filter(x=>['confirmed','drafted','submitted','responded','verified','reappeared'].includes(x.status)).length;const verified=c.filter(x=>x.status==='verified').length;return {confirmed,verified,minutes:c.reduce((n,x)=>n+x.minutes,0)}}
export function draft(broker){return 'To '+text(broker,150)+' privacy team:\nI am requesting removal of the listing I have identified as my own. Please provide your applicable opt-out process and confirm completion. I will supply only the information necessary to verify the specific listing through your official channel. Thank you.'}
