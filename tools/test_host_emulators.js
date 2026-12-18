const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,'site-content',n),'utf8');
const data=JSON.parse(read('data.json')),hb=read('hobby-browser.js'),app=read('app.js');
const ctx=vm.createContext({data,URL});const extract=(s,n)=>s.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'))[0];
vm.runInContext(hb.match(/^const HB_EMU_ART = .*;$/m)[0]+'\n'+hb.match(/^const HB_PLATFORM_NAMES=.*;$/m)[0]+'\nconst hbNorm=s=>String(s??\'\').toLowerCase();\n'+['hbSinglePlatformGroups','hbHostConsoleGroups','hbHostMatch'].map(n=>extract(hb,n)).join('\n')+'\n'+['clean','safeUrl','websiteLinks','isUrl'].map(n=>extract(app,n)).join('\n'),ctx);
const result=JSON.parse(vm.runInContext(`(()=>{const sheet=data.sheets.find(s=>s.name==='EMULATION');let category='';const entries=[];for(const r of sheet.rows){if(r.length===1){category=r[0];continue;}entries.push({category,name:r[0],spec:r[2],tags:[],urls:websiteLinks(r[1])});}const hosts=hbHostConsoleGroups(entries),single=hbSinglePlatformGroups(entries);return JSON.stringify({hosts,single,entries,ps3:entries.filter(e=>e.category==='EMULATORS ON CONSOLES'&&hbHostMatch(e,'ps3')).map(e=>e.name)});})()`,ctx));
const {hosts,single,entries,ps3}=result;const members=hosts.flatMap(g=>g.members);
assert.equal(hosts.length,20);assert.equal(members.length,127);assert.equal(members.length,entries.filter(e=>e.category==='EMULATORS ON CONSOLES').length);
assert.equal(new Set(members.map(e=>e.name)).size,members.length);for(const h of hosts){assert.ok(h.members.every(m=>m.name.startsWith(h.name+' — ')&&m.spec.startsWith('Host: '+h.name+'. ')&&m.urls.length));}
assert.deepEqual(single.find(g=>g.name==='Nintendo 64').members.map(m=>m.name),['Gopher64','Mupen 64 Plus','Project 64','Rosalie’s Mupen']);
assert.ok(ps3.includes('PlayStation 3 — RetroArch'));assert.ok(entries.some(e=>e.name==='Dolphin'&&e.category==='MULTI-PLATFORM EMULATORS'));assert.ok(entries.some(e=>e.name==='PlayStation 5 — PSXS5'&&e.category==='EMULATORS ON CONSOLES'));
const reviewed=JSON.parse(fs.readFileSync(path.join(root,'tools','host-emulator-links.json'),'utf8'));
assert.deepEqual(Object.fromEntries(members.map(m=>[m.name,m.urls[0]])),reviewed);
for(const m of members){assert.equal(m.urls.length,1);assert.ok(!/reference only|not an emulator|not full emulation|not a general emulator download|legacy|abandoned|discontinued/i.test(m.spec));assert.ok(!/gametechwiki|consolemods|N64FlashcartMenu|nds-bootstrap|open_agb_firm|Nintendont|Adrenaline/i.test(m.urls[0]));assert.ok(!/reference|compatibility|guide|nds-bootstrap|open_agb_firm|Nintendont|Adrenaline/i.test(m.name));}
console.log(`PASS: ${hosts.length} distinct host consoles; ${members.length} independently linked resources; N64 desktop grouping, host aliases and source association verified.`);
