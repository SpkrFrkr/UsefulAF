// Verify matching on the real data, including either game and multi-game collections.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'), read=p=>fs.readFileSync(path.join(root,p),'utf8');
const app=read('site-content/app.js'),lib=read('site-content/game-library.js');
const extract=(s,n)=>{const m=s.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'));assert(m,n);return m[0]};
const ctx=vm.createContext({});vm.runInContext(['clean','isUrl','websiteLinks','safeUrl','isSection','gameGroups'].map(n=>extract(app,n)).join('\n')+'\n'+app.match(/^const isGameHeading=.*$/m)[0]+'\n'+lib.match(/^const bridgePairs=.*$/m)[0]+'\n'+lib.match(/^const bridgeSearchAliases=.*$/m)[0]+'\n'+['bridgeSearchNormalize','bridgeSearchMatch'].map(n=>extract(lib,n)).join('\n')+'\nthis.match=bridgeSearchMatch;this.groupsFor=gameGroups;',ctx);
const sheet=JSON.parse(read('site-content/data.json')).sheets.find(s=>s.name==='PASSTHROUGH / BRIDGE MODS');const groups=[...ctx.groupsFor(sheet).values()];
const matching=q=>groups.filter(g=>ctx.match(g,q));const titles=q=>matching(q).map(g=>g.title);
assert.equal(groups.length,104);assert.equal(matching('').length,104);assert.equal(matching('  ').length,104);
for(const query of ['Minecraft','Skyrim','Super Mario 64','Skate 3','Elden Ring']){
 const expected=groups.filter(g=>g.section!=='RESOURCES'&&g.title.toLowerCase().includes(query.toLowerCase())).map(g=>g.title);
 assert.deepEqual(titles(query),expected);assert.ok(expected.length>1);console.log(query+': '+expected.length+' pairings');
}
assert.deepEqual(titles('SM64'),titles('Super Mario 64'));assert.deepEqual(titles('CK3'),titles('Crusader Kings III'));assert.deepEqual(titles('Grand Theft Auto'),titles('GTA'));assert.deepEqual(titles('Garry’s Mod'),titles("Garry's Mod"));
assert.deepEqual(titles('minecraft skyrim'),['Skyrim × Minecraft']);assert.ok(titles('minecraft skate 3').includes('Call of Duty: Modern Warfare 2 × Skate 3 × Minecraft'));
assert.equal(matching('nonexistent-qwerty').length,0);assert.equal(matching('Bridge discovery').length,0);
assert.ok(lib.includes('const bridgeOn=on&&sheet.name===bridgeLibrary;bridgeSearchBar.hidden=!bridgeOn;'));assert.ok(lib.includes("if(!bridgeOn){bridgeSearchInput.value='';"));assert.ok(lib.includes('if(bridgeOn){\n  const query=bridgeSearchInput.value.trim();'));
console.log('PASS: bridge-only search matching, abbreviations, multiple terms, resource exclusion, no matches and scope guards.');
