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
 const props={},root={dataset:{},style:{setProperty:(k,v)=>props[k]=v}},listeners={},window={addEventListener:(name,fn)=>listeners[name]=fn,dispatchEvent(){}};
 const elements={},handlers={},storage={getItem:()=>saved,setItem:(k,v)=>{saved=v}};
 const document={documentElement:root,addEventListener:(name,fn)=>{if(name==='DOMContentLoaded')handlers.mount=fn;},getElementById:id=>elements[id]??=( {addEventListener:(name,fn)=>handlers[id+':'+name]=fn,setAttribute(){}} )};
 const context={document,window,localStorage:storage,performance:{now:()=>0},matchMedia:()=>({matches:false}),requestAnimationFrame(){},Event:class{}};
 vm.runInNewContext(read('rgb-settings.js'),context);handlers.mount();
 return {root,props,get prefs(){return window.UAFRGB.preferences},handlers,listeners,elements,get saved(){return saved}};
}
for(const saved of [null,'{}','null','invalid','{"enabled":true,"speed":2,"staticColor":0}','{"enabled":false,"speed":3,"staticColor":120}','{"enabled":true,"staticColor":250}']){
 const {root,props,prefs,elements}=appearance(saved);assert.equal(prefs.enabled,false);assert.equal(root.dataset.uaRgb,'off');assert.equal(root.dataset.uaStatic,'white');assert.equal(props['--ua-static-color'],'#ffffff');assert.equal(elements.uaRGBToggle.checked,false);assert.equal(elements.uaRGBModeLabel.textContent,'WHITE');
}
const a=appearance('{"enabled":true,"speed":2,"staticColor":120}');assert.equal(a.prefs.speed,2);
a.handlers['uaRGBToggle:change']({target:{checked:true}});assert.equal(a.root.dataset.uaRgb,'on');assert.equal(a.elements.uaRGBModeLabel.textContent,'RGB');
assert.deepEqual(JSON.parse(a.saved),{speed:2});assert.equal(appearance(a.saved).root.dataset.uaRgb,'off');
a.handlers['uaRGBToggle:change']({target:{checked:false}});a.handlers['uaStaticColor:input']({target:{value:'120'}});assert.equal(a.root.dataset.uaStatic,'color');assert.equal(appearance(a.saved).root.dataset.uaStatic,'white');
a.listeners.storage({key:'usefulaf.appearance.v1',newValue:'{"enabled":true,"speed":3,"staticColor":20}'});assert.equal(a.prefs.enabled,false);assert.equal(a.prefs.staticColor,120);assert.equal(a.prefs.speed,3);
a.handlers['uaSettingsReset:click']();assert.equal(a.root.dataset.uaStatic,'white');assert.equal(a.prefs.speed,4);
for(const page of ['index.html','site-content/secret.html'])assert.match(fs.readFileSync(path.join(__dirname,'..',page),'utf8'),/<html lang="en" data-ua-rgb="off" data-ua-static="white">/);
console.log('PASS: fresh, legacy saved and refreshed settings start white; RGB and static color toggles work during the visit; only speed persists; both HTML entrypoints start white.');
