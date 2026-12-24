const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,'site-content',n),'utf8');
const data=JSON.parse(read('data.json')),app=read('app.js'),lib=read('game-library.js');
const extract=(s,n)=>s.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'))[0];
const ctx=vm.createContext({URL,data});
vm.runInContext(read('game-banners.js')+'\n'+['clean','safeUrl','websiteLinks','isUrl','isSection','gameGroups'].map(n=>extract(app,n)).join('\n')+'\n'+app.match(/^const isGameHeading=.*$/m)[0]+'\n'+extract(lib,'libSectionNames')+'\n'+extract(lib,'libLinks'),ctx);
const result=JSON.parse(vm.runInContext(`(()=>{const sheet=data.sheets.find(s=>s.name==='FAN GAMES & ROMHACKS'),groups=[...gameGroups(sheet).values()];return JSON.stringify({sections:libSectionNames(groups),groups:groups.map(g=>({title:g.title,section:g.section,urls:g.rows.flatMap(i=>libLinks(sheet.rows[i])),art:!!(GAME_BANNERS.steamAppIds[g.title]||GAME_BANNERS.customUrls[g.title]?.length||GAME_BANNERS.romArtwork[g.title]?.length||GAME_BANNERS.localFallbacks[g.title]||GAME_BANNERS.coverStrips[g.title]?.length||GAME_BANNERS.pcKeyArt[g.title]?.length)})),rows:groups.flatMap(g=>g.rows)})})()`,ctx));
assert.deepEqual(result.sections,['FAN GAMES','OPEN SOURCE GAMES','RESOURCES','ROMHACKS']);
assert.ok(!data.sheets.some(s=>s.name==='ROMHACKS & FAN GAMES'),'old category name remains');
const byTitle=new Map(result.groups.map(g=>[g.title,g]));assert.equal(byTitle.size,result.groups.length);
for(const [title,section] of [['Super Mario 64','ROMHACKS'],['Pokémon Emerald Version','ROMHACKS'],['Sonic','FAN GAMES'],['Doom II','FAN GAMES'],['Simutrans','OPEN SOURCE GAMES'],['Unvanquished','OPEN SOURCE GAMES'],['Stone Kingdoms ( Stronghold )','OPEN SOURCE GAMES'],['OSGL','RESOURCES'],['DoomWorld','RESOURCES'],['ROM Hack Plaza','RESOURCES'],['RomHacking','RESOURCES'],['OpenMW Modding Resources','RESOURCES']])assert.equal(byTitle.get(title).section,section,title);
for(const [title,url] of [['DoomWorld','https://www.doomworld.com/'],['ROM Hack Plaza','https://romhackplaza.org/'],['RomHacking','https://www.romhacking.net/']])assert.deepEqual(byTitle.get(title).urls,[url]);
for(const [title,url] of [['Black Dawn','https://totemarts.games/games/black-dawn/'],['Firestorm','https://totemarts.games/games/firestorm/'],['Renegade X','https://totemarts.games/games/renegade-x/']])assert.deepEqual(byTitle.get(title).urls,[url]);
assert.ok(!result.groups.some(g=>/command & conquer.*renegade|renegade x black dawn/i.test(g.title)),'old Command & Conquer: Renegade collection remains');
const links=result.groups.flatMap(g=>g.urls.map(u=>u.replace(/\/$/,'')));assert.equal(new Set(links).size,links.length,'Duplicate ROM project URLs');
for(const g of result.groups){assert.ok(g.urls.length,g.title);assert.ok(g.art,g.title+' has no configured artwork');}
const rows=data.sheets.find(s=>s.name==='FAN GAMES & ROMHACKS').rows;for(let i=0;i<rows.length;i++)if(rows[i].length>1)assert.ok(result.rows.includes(i),'Unassociated resource row '+i);
console.log(`PASS: ${result.groups.length} unique ROM collections, ${links.length} unique links, four category tabs, configured artwork and all resource rows attached.`);
// The three reviewed game collections must remain together; their resources
// may not silently become separate cards again.
const grouped=JSON.parse(vm.runInContext(`(()=>{const sheet=data.sheets.find(s=>s.name==='FAN GAMES & ROMHACKS');return JSON.stringify([...gameGroups(sheet).values()].filter(g=>['Clone Hero','Richard Burns Rally','The Battle for Middle Earth – Reforged'].includes(g.title)).map(g=>({title:g.title,section:g.section,rows:g.rows.map(i=>sheet.rows[i])})))})()`,ctx));
const clone=grouped.find(g=>g.title==='Clone Hero'),rally=grouped.find(g=>g.title==='Richard Burns Rally'),bfme=grouped.find(g=>g.title==='The Battle for Middle Earth – Reforged');
assert.ok(!byTitle.has('Clone Hero Song Resources'));
assert.ok(!byTitle.has('The Lord of the Rings The Battle for Middle Earth 1 & 2 + The Rise of the Witch King'));
for(const g of grouped)assert.equal(g.section,'FAN GAMES');
assert.deepEqual(clone.rows.slice(1,2),[['Clone Hero Song Resources']]);
assert.deepEqual(bfme.rows.slice(1,2),[['Resources — BFME I, II & Rise of the Witch King']]);
assert.equal(rally.rows.length,4);assert.ok(rally.rows.every(r=>r.length>1));
assert.equal(byTitle.get('Clone Hero').urls.length,4);
assert.equal(byTitle.get('The Battle for Middle Earth – Reforged').urls.length,4);
assert.equal(byTitle.get('Richard Burns Rally').urls.length,4);
console.log('PASS: Clone Hero and BFME resource dividers are inside their game cards; Richard Burns Rally has four game links and no divider.');
