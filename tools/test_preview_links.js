// Verify shared link renderer leaves ordinary tables unchanged but gives every preview link a bullet.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,'site-content',name),'utf8');
const app=read('app.js'), library=read('game-library.js');
function element(tag){return {tag,children:[],append(child){this.children.push(child)}}}
const ctx=vm.createContext({document:{createElement:element}});
vm.runInContext(app.match(/^function appendWebsiteLinks\(.*$/m)[0],ctx);
const urls=['https://example.com/primary','https://example.com/alternative'];
for(const count of [0,1,2])for(const preview of [false,true]){
 const parent=element('div');ctx.appendWebsiteLinks(parent,urls.slice(0,count),preview);
 if(!count){assert.equal(parent.children.length,0);continue;}
 const list=preview||count>1;
 assert.equal(parent.children.length,1);
 const child=parent.children[0];assert.equal(child.tag,list?'ul':'a');
 if(list){assert.equal(child.className,'resource-link-list');assert.equal(child.children.length,count);}
 const anchors=list?child.children.map(li=>{assert.equal(li.tag,'li');return li.children[0]}):[child];
 anchors.forEach((a,i)=>{assert.equal(a.tag,'a');assert.equal(a.href,urls[i]);assert.equal(a.textContent,urls[i]);assert.equal(a.rel,'noopener noreferrer');});
}
assert.match(library,/appendWebsiteLinks\(links,urls,true\)/);
console.log('PASS: all preview links use bullets; ordinary table link rendering unchanged.');
const art=vm.createContext({});vm.runInContext(read('game-banners.js')+'\nthis.peak=GAME_BANNERS.vrGameArt.PEAK;this.fallback=GAME_BANNERS.vrGameFallbacks.PEAK;',art);
assert.equal(art.peak.length,3);
assert.ok(art.peak.every(url=>url.includes('/3527290/480bd879ac737921bfa2529a6fea15961267ad21/library_600x900.jpg')));
assert.ok(fs.existsSync(path.resolve(root,art.fallback)));
console.log('PASS: PEAK portrait sources and local artwork fallback configured.');
// The second preview system (store, software, emulation, Magic, etc.) must
// use the exact same list renderer, including one-link and catalog cases.
const hobby=read('hobby-browser.js');
vm.runInContext(app.match(/^function safeUrl\(.*$/m)[0],ctx);
ctx.URL=URL;
vm.runInContext(hobby.match(/^function hbPreviewSources\(.*$/m)[0],ctx);
for(const [entry,expected] of [
 [{url:urls[0],urls:[urls[0]]},[urls[0]]],
 [{url:urls[0],urls:[urls[0],urls[1]],research:{catalogSource:urls[1]}},urls],
 [{url:urls[0],urls:[urls[0]],research:{catalogSource:urls[1]}},[urls[0]]],
 [{url:'javascript:alert(1)',urls:[],research:{catalogSource:'invalid'}},[]]
]){
 const parent=element('aside');ctx.hbPreviewSources(parent,entry);
 if(!expected.length){assert.equal(parent.children.length,0);continue;}
 const list=parent.children[0];assert.equal(parent.children.length,1);assert.equal(list.tag,'ul');
 assert.equal(list.className,'resource-link-list');assert.deepEqual(list.children.map(li=>{assert.equal(li.tag,'li');return li.children[0].href}),expected);
}
assert.match(hobby,/hbPreviewSources\(preview,e\)/);
assert.match(library,/function libSource\([^\n]*appendWebsiteLinks\(libMediaLabel,\[url\],true\)/);
console.log('PASS: hobby previews and game video source captions share the Modlists bullet renderer.');
