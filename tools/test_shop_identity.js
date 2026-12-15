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
