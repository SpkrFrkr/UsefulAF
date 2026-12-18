// Resources belong to their reviewed parent by stable name/URL, never by row position.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,'site-content',n),'utf8');
const data=JSON.parse(read('data.json')),hb=read('hobby-browser.js'),app=read('app.js');
function element(tag){return {tag,children:[],textContent:'',append(...items){this.children.push(...items)}}}
const ctx=vm.createContext({URL,document:{createElement:element,createTextNode:text=>({textContent:text})}});
const extract=(s,n)=>s.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'))[0];
vm.runInContext(hb.match(/^const hbEl=.*$/m)[0]+'\n'+['hbGroupEmuResources','hbRelatedResourcePreview','hbPreviewSources'].map(n=>extract(hb,n)).join('\n')+'\n'+['clean','safeUrl','websiteLinks','isUrl','appendWebsiteLinks'].map(n=>extract(app,n)).join('\n'),ctx);
let cat='';const entries=data.sheets.find(s=>s.name==='EMULATION').rows.flatMap(r=>{if(r.length===1){cat=r[0].replace(/ & /g,' / ');return [];}return [{name:r[0],url:r[1],urls:r[1].split('\n'),spec:r[2],category:cat}];});
const result=ctx.hbGroupEmuResources(entries);const es=result.find(e=>e.name==='ES-DE'),retro=result.find(e=>e.name==='RetroArch');
assert.deepEqual(Array.from(es.relatedResources,e=>e.name),['EmuDeck']);
assert.deepEqual(Array.from(retro.relatedResources,e=>e.name),['EmulatorJS','Libretro Documentation','RetroAchievements']);
assert.equal(result.length,entries.length-4);
for(const child of [...es.relatedResources,...retro.relatedResources]){assert.ok(!result.includes(child));assert.equal(child.category,'FRONTENDS / ALL-IN-ONE SYSTEMS');}
const preview=element('aside');ctx.hbRelatedResourcePreview(preview,retro);assert.equal(preview.children[0].textContent,'Resources');
for(const [i,child] of retro.relatedResources.entries()){const block=preview.children[i+1];assert.equal(block.children[0].textContent,child.name);const li=block.children[1].children[0];assert.equal(li.children[0].href,child.url);assert.equal(li.children[1].textContent,child.spec);}
const orphan={name:'EmuDeck',urls:['https://www.emudeck.com/'],category:'FRONTENDS / ALL-IN-ONE SYSTEMS'};assert.equal(ctx.hbGroupEmuResources([orphan])[0],orphan);
const publicNames=entries.filter(e=>e.category==='EMULATOR RESOURCES').map(e=>e.name);assert.deepEqual(publicNames,['DoomWorld','Emulation General Wiki','Emulation King','Emulator Zone','ROM Hack Plaza','RomHacking']);
const secret=JSON.parse(read('secret-data.js').replace(/^window\.UAF_SECRET_ARCHIVE\s*=\s*/,'').trim().replace(/;$/,''));
assert.ok(!secret.sheets[0].rows.some(r=>['ROMHACKS / DOOM WADS','DoomWorld','ROM Hack Plaza','RomHacking'].includes(r[0])));
console.log('PASS: four related resources grouped, links/details stay beneath their own titles, three directories moved to public resources; no orphan rows lost.');
