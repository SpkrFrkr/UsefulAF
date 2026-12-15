// Verify the actual preview renderer keeps each source and its description together.
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const read=n=>fs.readFileSync(path.join(__dirname,'..','site-content',n),'utf8');
const app=read('app.js'),lib=read('game-library.js'),hb=read('hobby-browser.js');
function element(tag){return {tag,children:[],textContent:'',append(...items){for(const child of items){if(child.parent){child.parent.children=child.parent.children.filter(x=>x!==child)}child.parent=this;this.children.push(child)}},replaceChildren(){this.children=[]},querySelector(selector){for(const child of this.children){if(selector==='.'+child.className)return child;const found=child.querySelector?.(selector);if(found)return found}return null}}}
const root=element('aside');const ctx=vm.createContext({URL,libResources:root,document:{createElement:element,createTextNode:text=>({textContent:text})}});
const extract=(s,name)=>{const m=s.match(new RegExp('^function '+name+'\\(.*?(?=^function |^const |^let |^async function )','ms'));assert(m,name);return m[0]};
vm.runInContext(['clean','safeUrl','websiteLinks','isUrl','isSection','appendWebsiteLinks'].map(n=>extract(app,n)).join('\n')+'\n'+['libEl','libLinks','libSortedResourceRows','libRenderResources'].map(n=>extract(lib,n)).join('\n')+'\n'+hb.match(/^function hbPreviewSources\(.*$/m)[0],ctx);
const sheet={headers:['Resource','Link','Details'],rows:[['Game','https://example.com/first','First detail'],['','https://example.com/second','Second detail'],['','https://example.com/third\nhttps://example.com/alt','Third detail shared'],['','https://example.com/second','Additional second detail']]};
ctx.libRenderResources({title:'Game',count:4,rows:[0,1,2,3]},sheet);
const entry=root.children[1], list=entry.querySelector('.resource-link-list');
const flattened=e=>e.textContent+(e.children||[]).map(flattened).join('');
assert.deepEqual(list.children.map(li=>li.children[0].href),['https://example.com/first','https://example.com/second','https://example.com/third','https://example.com/alt']);
assert.deepEqual(list.children.map(li=>li.children.slice(1).map(flattened)),[['Details: First detail'],['Details: Second detail','Details: Additional second detail'],['Details (shared with alternatives): Third detail shared'],[]]);
assert.equal(entry.children.filter(c=>c.className==='lib-resource-detail').length,0);
const hobby=element('aside');const target=ctx.hbPreviewSources(hobby,{url:'https://example.com/primary',urls:['https://example.com/primary','https://example.com/alt']});assert.equal(target,hobby.children[0].children[0]);
console.log('PASS: each preview detail stays beneath the matching source; shared alternatives and repeated URLs are handled without duplicate links.');

// Only repeated collection names are hidden. Distinct resource titles survive,
// and the duplicate-title block keeps every link and description.
assert.equal(entry.children.some(c=>c.tag==='strong'),false);
const separate={headers:sheet.headers,rows:[['GAME','https://example.com/game','Game detail'],['Game VR Mod','https://example.com/mod','Mod detail'],['Game Enhanced','https://example.com/enhanced','Enhanced detail']]};
ctx.libRenderResources({title:'Game',count:3,rows:[0,1,2]},separate);
const blocks=root.children.slice(1);
assert.deepEqual(blocks.map(b=>b.children.filter(c=>c.tag==='strong').map(c=>c.textContent)),[[],['Game Enhanced'],['Game VR Mod']]);
assert.deepEqual(blocks.map(b=>b.querySelector('.resource-link-list').children[0].children[0].href),['https://example.com/game','https://example.com/enhanced','https://example.com/mod']);
assert.deepEqual(blocks.map(b=>flattened(b.querySelector('.resource-link-list').children[0].children[1])),['Details: Game detail','Details: Enhanced detail','Details: Mod detail']);
console.log('PASS: duplicate game headings hidden, distinct mod names and all associated links/details retained.');
