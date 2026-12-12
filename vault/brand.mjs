// Deployer configuration: no remote assets, secrets or personal data.
export const configuration=Object.freeze({name:'Privacy Guard',palette:'wetland'});
export function validateBrand(value){if(!value||typeof value.name!=='string'||!value.name.trim()||value.name.length>80||!['wetland','slate','plum'].includes(value.palette))throw Error('Invalid brand');return {name:value.name.trim(),palette:value.palette}}
export function applyBrand(doc,value=configuration){const brand=validateBrand(value);doc.documentElement.dataset.palette=brand.palette;doc.title=brand.name+' | Personal vault';doc.getElementById('brand').textContent=brand.name}
