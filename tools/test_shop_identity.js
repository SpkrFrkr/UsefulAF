// Prevent catalog evidence or stale positional metadata from leaking between stores.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=n=>fs.readFileSync(path.join(__dirname,'..','site-content',n),'utf8');
const hb=read('hobby-browser.js'),app=read('app.js'),data=JSON.parse(read('data.json'));
const extract=(s,name)=>{const m=s.match(new RegExp('^function '+name+'\\(.*?(?=^function |^const |^let |^async function )','ms'));assert(m,name);return m[0]};
function element(tag){return {tag,children:[],append(...xs){this.children.push(...xs)}}}
const ctx=vm.createContext({URL,document:{createElement:element},data});
const constants=['HB_RESEARCH','HB_COUNTRIES','HB_LOCATIONS','HB_EXT_COUNTRIES','HB_ARCADE_CATS','hbTagRules','hbNames','HB_MTG_DEFAULT','hbNorm'];
vm.runInContext(constants.map(n=>hb.match(new RegExp('^const '+n+'\\s*=.*;$','m'))[0]).join('\n')+'\n'+hb.match(/^const HB_SHEET=.*;$/m)[0]+'\n'+hb.match(/^const HB_ARCADE=.*;$/m)[0]+'\n'+hb.match(/^const HB_EMU=.*;$/m)[0]+'\n'+['clean','safeUrl','websiteLinks','appendWebsiteLinks'].map(n=>extract(app,n)).join('\n')+'\n'+['hbShortCategory','hbClass','hbRules','hbStoreKey','hbEntries','hbPreviewSources'].map(n=>extract(hb,n)).join('\n')+'\nthis.entries=hbEntries(data.sheets.find(s=>s.name===HB_SHEET));this.research=HB_RESEARCH;this.countries=HB_COUNTRIES;',ctx);
const shops=ctx.entries, research=JSON.parse(read('hobby-research.json')), countries=JSON.parse(read('hobby-countries.json'));
assert.deepEqual(JSON.parse(JSON.stringify(ctx.research)),research);assert.deepEqual(JSON.parse(JSON.stringify(ctx.countries)),countries);
for(const e of shops){const key=JSON.stringify([e.name,e.url]);assert.ok(research[key],e.name);assert.ok(countries[key],e.name);assert.equal(e.research.catalogSource,research[key].catalogSource);assert.equal(e.base.country,countries[key].country);const parent=element('aside');ctx.hbPreviewSources(parent,e);assert.equal(parent.children.length,1,e.name);assert.equal(parent.children[0].children.length,1,e.name);assert.equal(parent.children[0].children[0].children[0].href,new URL(e.url).href,e.name);}
const a=shops.find(e=>e.name==='1001Hobbies UK'),b=shops.find(e=>e.name==='1999 HobbySearch');assert.equal(a.base.country,'United Kingdom');assert.equal(b.base.country,'Japan');assert.equal(a.research.catalogSource,'https://www.1001hobbies.co.uk/');assert.equal(b.research.catalogSource,'https://www.1999.co.jp/eng/');
const reordered=vm.runInContext(`(()=>{const s=data.sheets.find(s=>s.name===HB_SHEET);return hbEntries({...s,rows:[['NEW HEADER'],['New shop','https://unreviewed.example/','Test','Test'],...s.rows.slice().reverse()]});})()`,ctx);
for(const e of reordered){const old=shops.find(x=>x.name===e.name&&x.url===e.url);if(old){assert.equal(e.research,old.research);assert.equal(e.base,old.base)}else{assert.equal(e.research,undefined);assert.equal(e.base,undefined)}}
console.log(`PASS: ${shops.length} RC resource previews each show only their own URL; location and audit metadata remain attached after insertions/reordering.`);
// Only the former Collectibles and Various shops tabs may share a display category.
// Every other existing specialty category must keep its original membership and name.
const originalLabels={
 'AIRCRAFT FOCUSED':'Aircraft', 'Building Bricks/ Blocks':'Building Bricks/ Blocks',
 'TOY / COLLECTIBLE / POP CULTURE FOCUSED':'Multi-Focus Hobby and Collectible',
 'VARIOUS SHOPS':'Multi-Focus Hobby and Collectible', 'COSPLAY':'Cosplay',
 'DECALS (Many of the links above also offer decals but these are decal focused)':'Decals',
 'DIECAST FOCUSED':'Diecast','DRONES':'Drones / FPV','GAME TABLES':'Game tables',
 'Review model kits before you buy here':'Kit reviews','LARGE MODEL KITS / STATUES':'Large models',
 'LIGHTSABERS':'Lightsabers','MECHA REPLACEMENT PARTS & KITBASHING':'Mecha parts / kitbashing',
 '3D METAL / WOODEN KITS':'Metal / wood kits','RC ( RemoteControl ) FOCUSED':'RC',
 'TOOL & MATERIAL FOCUSED':'Tools & materials','WARHAMMER & GENERAL GAMES WORKSHOP':'Warhammer',
 'Wooden Ships (some offer other models)':'Wooden ships'
};
const rcRows=data.sheets.find(s=>s.name==='RC & SCALE MODELS & COLLECTIBLES').rows;
let heading='';
for(const [i,row] of rcRows.entries()){
 if(!row[1]){heading=row[0];continue;}
 const expected=originalLabels[heading];
 if(!expected)continue; // Future, explicitly added categories are not restricted by this mapping.
 const e=shops.find(x=>x.id===i);assert.ok(e,row[0]);assert.equal(e.category,expected,row[0]);
 assert.equal(e.name,row[0]);assert.equal(e.url,row[1]);assert.equal(e.spec,row[2]||'Specialties not recorded');assert.equal(e.shipping,row[3]||'Destination coverage not recorded');
}
console.log('PASS: RC display categories preserve original specialty memberships; only Collectibles and Various shops are merged.');

// Simulation country records must also survive additions, category moves, and reordering.
const sim=data.sheets.find(s=>s.name==='SIMULATION GAMING');
const simShops=ctx.hbEntries(sim), simMeta=JSON.parse(read('extended-browser-data.json')).countries[sim.name];
for(const e of simShops){
 const k=JSON.stringify([e.name,e.url]);assert.ok(simMeta[k],e.name);assert.deepEqual(JSON.parse(JSON.stringify(e.base)),simMeta[k],e.name);
 const preview=element('aside');ctx.hbPreviewSources(preview,e);assert.equal(preview.children[0].children.length,1,e.name);assert.equal(preview.children[0].children[0].children[0].href,new URL(e.url).href,e.name);
}
const swapped=ctx.hbEntries({...sim,rows:[['NEW HEADER'],['Test sim','https://unreviewed.example/','Test','Test'],...sim.rows.slice().reverse()]});
for(const e of swapped){const prior=simShops.find(x=>x.name===e.name&&x.url===e.url);assert.equal(e.base,prior?.base,e.name);}
for(const [name,url] of [['Honeycomb','https://flyhoneycomb.com/'],['RedBird','https://simulators.redbirdflight.com/']]){
 const found=simShops.filter(e=>e.url===url);assert.equal(found.length,1);assert.equal(found[0].name,name);assert.equal(found[0].category,'PERIPHERAL SPECIFIC');
}
console.log(`PASS: ${simShops.length} simulation entries keep their own source and country information even after reordering.`);
