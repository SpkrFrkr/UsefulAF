// Exercise the actual display-only sorter without network or DOM dependencies.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const app=fs.readFileSync(path.join(root,'site-content/app.js'),'utf8');
const lib=fs.readFileSync(path.join(root,'site-content/game-library.js'),'utf8');
const banners=fs.readFileSync(path.join(root,'site-content/game-banners.js'),'utf8');
const extract=(s,name)=>{const match=s.match(new RegExp('^function '+name+'\\(.*?(?=^function |^const |^let |^async function )','ms'));assert(match,name);return match[0];};
const ctx=vm.createContext({});
vm.runInContext(banners+'\n'+['clean','isUrl','websiteLinks','safeUrl','isSection','gameGroups'].map(n=>extract(app,n)).join('\n')+'\n'+app.match(/^const isGameHeading=.*$/m)[0]+'\n'+extract(lib,'libSortedResourceRows'),ctx);
const data=JSON.parse(fs.readFileSync(path.join(root,'site-content/data.json'),'utf8'));
ctx.data=data;
const result=vm.runInContext(`(()=>{
 const collator=new Intl.Collator('en',{sensitivity:'base',numeric:true});
 let groups=0, resources=0;
 const sheets=data.sheets.filter(s=>['MODLISTS & TOTAL CONVERSION MODS','FAN GAMES & ROMHACKS','1ST PERSON MODS','CO-OP & MULTIPLAYER MODS','CONSOLE MODDING','VR MODS','PASSTHROUGH / BRIDGE MODS'].includes(s.name));
 for(const sheet of sheets)for(const group of gameGroups(sheet).values()){
  const original=group.rows.slice(), sorted=libSortedResourceRows(group,sheet);
  const fail=msg=>{throw Error(sheet.name+' / '+group.title+': '+msg)};
  if(JSON.stringify(original)!==JSON.stringify(group.rows))fail('mutated source');
  if(JSON.stringify(original.slice().sort((a,b)=>a-b))!==JSON.stringify(sorted.slice().sort((a,b)=>a-b)))fail('rows lost or duplicated');
  const describe=indices=>{const sections=[];let items=[],block=null;for(const i of indices){const r=sheet.rows[i];if(isSection(r)){sections.push({items,heading:i});items=[];block=null;}else if(!clean(r[0])&&block){block.push(i);}else{block=[i];items.push(block);}}sections.push({items,heading:null});return sections;};
  const before=describe(original),after=describe(sorted);
  if(before.length!==after.length)fail('section changed');
  for(let i=0;i<before.length;i++){
   if(before[i].heading!==after[i].heading)fail('heading moved');
   const expected=before[i].items.slice().sort((a,b)=>collator.compare(clean(sheet.rows[a[0]][0]),clean(sheet.rows[b[0]][0])));
   if(JSON.stringify(expected)!==JSON.stringify(after[i].items))fail('sort or continuation attachment incorrect');
   resources+=expected.length;
  }
  groups++;
 }
 return {groups,resources};
})()`,ctx);
console.log('PASS: alphabetized '+result.resources+' resource blocks across '+result.groups+' game collections; preserved rows, headings and continuation links.');
