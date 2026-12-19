// Verify independent resource rendering and view isolation with the actual source data.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const app=read('site-content/app.js'),lib=read('site-content/game-library.js'),css=read('site-content/styles.css');
const extract=(s,n)=>{const m=s.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'));assert(m,n);return m[0]};
class Element{constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.hidden=false;}append(...nodes){this.children.push(...nodes)}replaceChildren(...nodes){this.children=nodes}}
const ctx=vm.createContext({URL,document:{createElement:tag=>new Element(tag)},bridgeSourceList:new Element('section'),libGrid:new Element('div'),libDetail:new Element('aside')});
vm.runInContext(['clean','isUrl','websiteLinks','safeUrl','isSection','gameGroups','appendWebsiteLinks'].map(n=>extract(app,n)).join('\n')+'\n'+app.match(/^const isGameHeading=.*$/m)[0]+'\n'+['libEl','libLinks','bridgeSourceEntries','renderBridgeSourceList','setBridgeSourceMode'].map(n=>extract(lib,n)).join('\n')+'\nthis.groupsFor=gameGroups;this.entriesFor=bridgeSourceEntries;this.render=renderBridgeSourceList;this.mode=setBridgeSourceMode;',ctx);
const sheet=JSON.parse(read('site-content/data.json')).sheets.find(s=>s.name==='PASSTHROUGH / BRIDGE MODS');
const groups=[...ctx.groupsFor(sheet).values()],sources=groups.filter(g=>g.section==='RESOURCES');
const entries=JSON.parse(JSON.stringify(ctx.entriesFor(sources,sheet)));
const names=['Awesome Game Mashups','Awesome LibSM64','Game Mashups','LibSM64','Merging Games','Mineplus','Passthrough Mod Toolkit','Recomp.gg','Rewrite Bridge','SMOG','Universal Modder'];
assert.deepEqual(entries.map(e=>e.title),names);assert.ok(entries.every(e=>e.description&&e.url.startsWith('https://')));
assert.equal(new Set(entries.map(e=>e.url)).size,11);assert.deepEqual(entries.map(e=>e.url).sort(),sources.flatMap(g=>g.rows.map(i=>sheet.rows[i][1])).sort());
ctx.render(sources,sheet);const table=ctx.bridgeSourceList.children[0];assert.equal(table.tag,'table');const rows=table.children[1].children;assert.equal(rows.length,11);
for(let i=0;i<rows.length;i++){const [title,link,detail]=rows[i].children;assert.equal(title.textContent,entries[i].title);assert.equal(link.children[0].href,entries[i].url);assert.equal(detail.textContent,entries[i].description);}
ctx.mode(true);assert.equal(ctx.bridgeSourceList.hidden,false);assert.equal(ctx.libGrid.hidden,true);assert.equal(ctx.libDetail.hidden,true);
ctx.mode(false);assert.equal(ctx.bridgeSourceList.hidden,true);assert.equal(ctx.libGrid.hidden,false);assert.equal(ctx.libDetail.hidden,false);
assert.ok(lib.includes("setBridgeSourceMode(bridgeOn&&bridgeCategory==='SOURCES')"));assert.ok(lib.includes("if(bridgeCategory==='SOURCES'){renderBridgeSourceList(sources,sheet);return;}"));assert.ok(css.includes('.bridge-source-list[hidden]'));
console.log('PASS: 11 individually named, alphabetized source rows with exact URLs and descriptions; source mode hides game cards/preview and restores them on exit.');
