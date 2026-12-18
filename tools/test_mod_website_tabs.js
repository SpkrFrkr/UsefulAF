// Preserve the original resource records while splitting launchers by support scope.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=n=>fs.readFileSync(path.join(__dirname,'..','site-content',n),'utf8');
const data=JSON.parse(read('data.json')),app=read('app.js');
const sheet=data.sheets.find(s=>s.name==='MOD WEBSITES & MOD MANAGERS');
const extract=n=>app.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'))[0];
const ctx=vm.createContext({URL,sheet});
vm.runInContext(['clean','safeUrl','websiteLinks','isUrl','isSection'].map(extract).join('\n')+'\n'+app.slice(app.indexOf('const MOD_WEBSITES_SHEET='),app.indexOf('function modWebsiteRecords('))+'\nthis.groups=modWebsiteGroups(sheet);this.tabs=MOD_WEBSITE_TABS;',ctx);
const tabs=Array.from(ctx.tabs), groups=ctx.groups;
const indices=tabs.flatMap(tab=>Array.from(groups.get(tab)));
const resourceIndices=sheet.rows.flatMap((r,i)=>r[1]?[i]:[]);
assert.deepEqual(indices.slice().sort((a,b)=>a-b),resourceIndices,'Every original resource row appears in exactly one tab');
const popular=Array.from(groups.get(tabs[0]),i=>sheet.rows[i][0]);
assert.deepEqual(popular,['GameBanana','GameFront','Hexium','Mod.IO','ModDB','NexusMods','Thunderstore']);
const multi=Array.from(groups.get(tabs[1]),i=>sheet.rows[i][0]);
const single=Array.from(groups.get(tabs[2]),i=>sheet.rows[i][0]);
for(const name of ['Curseforge','Frosty','Irony','Mod Organizer 2','Vortex','Wabbajack'])assert.ok(multi.includes(name),name);
for(const name of ['ATLauncher','Modrinth','Prism Launcher','Elden Mod Loader','Primal Mod Installer','SLAM','ModSync','Sonic Adventure Mod Manager'])assert.ok(single.includes(name),name);
assert.equal(sheet.rows.filter(r=>r[0]==='OpenModMan').length,1,'OpenModMan must have exactly one resource entry');
assert.equal(multi.filter(n=>n==='OpenModMan').length,1);
assert.deepEqual(sheet.rows.find(r=>r[0]==='OpenModMan'),['OpenModMan','https://github.com/iquercorb/OpenModMan','Multi-Game']);
for(const names of [multi,single])assert.deepEqual(names,names.slice().sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base',numeric:true})));
console.log('PASS: Mod website tab membership, preservation and sorting — '+tabs.map(t=>`${t}: ${groups.get(t).length}`).join('; '));
for(const i of groups.get(tabs[0]))assert.ok(!/\bmulti[- ]game\b/i.test(sheet.rows[i][2]||''),'Popular source must not have redundant multi-game tag: '+sheet.rows[i][0]);
assert.ok(sheet.rows.some(r=>r[0]==='Vortex'&&/\bmulti[- ]game\b/i.test(r[2]||'')),'Launcher tags remain available');
console.log('PASS: Popular source tags omitted; launcher tags retained');

assert.ok(sheet.rows.some(r=>r[0]==='Gale'&&/Thunderstore and Hexium without Overwolf, Multi-game/.test(r[2])));assert.ok(multi.includes('Gale'));
console.log('PASS: game-series managers are game-specific and Gale supports both sources');
