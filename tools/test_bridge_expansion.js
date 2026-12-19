// Keep cross-game pairings, alternative implementations and resource links correctly attached.
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const root=path.resolve(__dirname,'..'), read=p=>fs.readFileSync(path.join(root,p),'utf8');
const app=read('site-content/app.js'),lib=read('site-content/game-library.js');
const extract=(s,n)=>{const m=s.match(new RegExp('^function '+n+'\\(.*?(?=^function |^const |^let |^async function )','ms'));assert(m,n);return m[0]};
const ctx=vm.createContext({});vm.runInContext(['clean','isUrl','websiteLinks','safeUrl','isSection','gameGroups'].map(n=>extract(app,n)).join('\n')+'\n'+app.match(/^const isGameHeading=.*$/m)[0]+'\n'+lib.match(/^const bridgePairs=.*$/m)[0]+'\n'+lib.match(/^const bridgeArtwork=.*$/m)[0]+'\nthis.pairs=bridgePairs;this.art=bridgeArtwork;this.groupsFor=gameGroups;',ctx);
const sheet=JSON.parse(read('site-content/data.json')).sheets.find(s=>s.name==='PASSTHROUGH / BRIDGE MODS');
const groups=[...ctx.groupsFor(sheet).values()];const byTitle=new Map(groups.map(g=>[g.title,g]));assert.equal(groups.length,byTitle.size);assert.ok(groups.length>=104);assert.ok(sheet.rows.filter(r=>r[1]).length>=125);
const urls=sheet.rows.filter(r=>r[1]).map(r=>r[1].replace(/\/$/,'').toLowerCase());assert.equal(new Set(urls).size,urls.length);
for(const g of groups){assert.ok(ctx.pairs[g.title],g.title);for(const game of ctx.pairs[g.title]){const a=ctx.art[game];assert.ok(a,game);assert.ok(fs.existsSync(path.resolve(root,a.fallback)),game);}}
for(const [title,count,details] of [['Crusader Kings III × Mount & Blade II: Bannerlord',4,['KingsBlade','CrusadeKnightRedux']],['Minecraft × PEAK',2,['MinePeak','PeakCraft']],['ULTRAKILL × Minecraft',2,['MINEKILL']],['Minecraft × Hytale',2,['HyCraft','hytale2mc']],['Bridge discovery & development',11,['LibSM64','Recomp.gg']]]){const g=byTitle.get(title);assert.ok(g,title);assert.ok(g.count>=count,title);const text=g.rows.map(i=>sheet.rows[i][2]).join('\n');for(const t of details)assert.ok(text.includes(t),t);}
assert.equal(byTitle.get('Bridge discovery & development').section,'RESOURCES');
console.log(`PASS: ${groups.length} unique bridge collections, ${urls.length} unique links, correct alternative grouping and artwork fallback paths.`);
