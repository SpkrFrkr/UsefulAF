// Protect the dedicated arcade tabs and the white-by-default appearance.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=n=>fs.readFileSync(path.join(__dirname,'..','site-content',n),'utf8');
const data=JSON.parse(read('data.json')),hb=read('hobby-browser.js');
const mapping=JSON.parse(hb.match(/^const HB_ARCADE_CATS=(.*);$/m)[1]);
const arcade=data.sheets.find(s=>s.name==='ARCADE & PINBALL & JUKEBOX & LIGHTGUNS');
const ids=arcade.rows.flatMap((r,i)=>/^https?:\/\//i.test(r[1]||'')?[String(i)]:[]);
assert.deepEqual(Object.keys(mapping).sort(),ids.sort(),'Every arcade link must have its own category');
assert.ok(Object.values(mapping).every(c=>c&&c.toLowerCase()!=='all categories'));
assert.ok(!hb.includes("catNames.unshift('All categories')"));
const mod=data.sheets.find(s=>s.name==='MOD WEBSITES & MOD MANAGERS').rows;
assert.equal(mod.filter(r=>r[0]==='Modrinth').length,1);
assert.ok(mod.findIndex(r=>r[0]==='Modrinth')>mod.findIndex(r=>r[0]==='MOD LAUNCHERS & MANAGERS'));
console.log(`PASS: ${ids.length} arcade resources in ${new Set(Object.values(mapping)).size} specific categories; Modrinth listed once, under launchers.`);
function appearance(saved){
 const props={},root={dataset:{},style:{setProperty:(k,v)=>props[k]=v}},window={addEventListener(){}};
 const context={document:{documentElement:root,addEventListener(){}},window,localStorage:{getItem:()=>saved},performance:{now:()=>0},matchMedia:()=>({matches:false}),requestAnimationFrame(){}};
 vm.runInNewContext(read('rgb-settings.js'),context);
 return {root,props,prefs:window.UAFRGB.preferences};
}
for(const saved of [null,'{}','null','invalid']){
 const {root,props,prefs}=appearance(saved);assert.equal(prefs.enabled,false);assert.equal(root.dataset.uaRgb,'off');assert.equal(props['--ua-static-color'],'#ffffff');assert.equal(prefs.speed,4);
}
assert.equal(appearance('{"enabled":true,"speed":2,"staticColor":0}').root.dataset.uaRgb,'on');
assert.equal(appearance('{"enabled":false,"speed":3,"staticColor":120}').root.dataset.uaStatic,'color');
console.log('PASS: fresh or missing settings default to white; saved RGB and static color choices are respected.');
