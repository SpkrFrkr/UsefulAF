const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,'site-content',n),'utf8');
const data=JSON.parse(read('data.json')),app=read('app.js'),lib=read('game-library.js');
const extract=(s,n)=>s.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'))[0];
const ctx=vm.createContext({URL,data});
vm.runInContext(read('game-banners.js')+'\n'+['clean','safeUrl','websiteLinks','isUrl','isSection','gameGroups'].map(n=>extract(app,n)).join('\n')+'\n'+app.match(/^const isGameHeading=.*$/m)[0]+'\n'+extract(lib,'libSectionNames')+'\n'+extract(lib,'libLinks'),ctx);
const result=JSON.parse(vm.runInContext(`(()=>{const sheet=data.sheets.find(s=>s.name==='ROMHACKS & FAN GAMES'),groups=[...gameGroups(sheet).values()];return JSON.stringify({sections:libSectionNames(groups),groups:groups.map(g=>({title:g.title,section:g.section,urls:g.rows.flatMap(i=>libLinks(sheet.rows[i])),art:!!(GAME_BANNERS.steamAppIds[g.title]||GAME_BANNERS.customUrls[g.title]?.length||GAME_BANNERS.romArtwork[g.title]?.length||GAME_BANNERS.localFallbacks[g.title]||GAME_BANNERS.coverStrips[g.title]?.length||GAME_BANNERS.pcKeyArt[g.title]?.length)})),rows:groups.flatMap(g=>g.rows)})})()`,ctx));
assert.deepEqual(result.sections,['ROMHACKS','FAN GAMES','OPEN SOURCE GAMES','RESOURCES']);
const byTitle=new Map(result.groups.map(g=>[g.title,g]));assert.equal(byTitle.size,result.groups.length);
for(const [title,section] of [['Super Mario 64','ROMHACKS'],['Pokémon Emerald Version','ROMHACKS'],['Sonic','FAN GAMES'],['Doom II','FAN GAMES'],['Simutrans','OPEN SOURCE GAMES'],['Unvanquished','OPEN SOURCE GAMES'],['Stone Kingdoms ( Stronghold )','OPEN SOURCE GAMES'],['OSGL','RESOURCES'],['OpenMW Modding Resources','RESOURCES']])assert.equal(byTitle.get(title).section,section,title);
const links=result.groups.flatMap(g=>g.urls.map(u=>u.replace(/\/$/,'')));assert.equal(new Set(links).size,links.length,'Duplicate ROM project URLs');
for(const g of result.groups){assert.ok(g.urls.length,g.title);assert.ok(g.art,g.title+' has no configured artwork');}
const rows=data.sheets.find(s=>s.name==='ROMHACKS & FAN GAMES').rows;for(let i=0;i<rows.length;i++)if(rows[i].length>1)assert.ok(result.rows.includes(i),'Unassociated resource row '+i);
console.log(`PASS: ${result.groups.length} unique ROM collections, ${links.length} unique links, four category tabs, configured artwork and all resource rows attached.`);
