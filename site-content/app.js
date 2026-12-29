const DATA_URL='./site-content/data.json';
const SETTINGS_KEY='usefulaf-display-v2';
const $=id=>document.getElementById(id);
let db, activeSheet=0, searchTimer=null;
const directoryTitle=name=>name==='CONSOLE MODDING'?'CUSTOM FIRMWARE / CONSOLE MODDING':String(name).replace(/\s*&\s*/g,' / ');
// Navigation resets content scroll without changing directory focus or artwork selection behavior.
let topResetFrame=0;
function resetContentScroll(){
 for(const panel of document.querySelectorAll('.workspace,.table-shell,.table-scroll,.game-library,.lib-grid,.lib-detail,.lib-resources,.hb-scroll,.hb-preview')){
  panel.scrollTo({top:0,left:0,behavior:'instant'});
 }
 window.scrollTo({top:0,left:0,behavior:'instant'});
}
function resetNavigationScroll(){
 cancelAnimationFrame(topResetFrame);
 resetContentScroll();
 // Repeat after mobile directory collapse and layout changes have settled.
 topResetFrame=requestAnimationFrame(resetContentScroll);
}
function renderAtTop(){render();resetNavigationScroll();}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('pageshow',resetNavigationScroll);

let prefs=loadPrefs();
const expandedGames=new Set();
const ACCORDION_SHEETS=new Set(['MODLISTS & TOTAL CONVERSION MODS','FAN GAMES & ROMHACKS','1ST PERSON MODS','CO-OP & MULTIPLAYER MODS','CONSOLE MODDING','VR MODS','PASSTHROUGH / BRIDGE MODS']);
const isAccordionSheet=s=>ACCORDION_SHEETS.has(s.name.toUpperCase());
const isGameHeading=(row)=>isSection(row)&&!GAME_BANNERS.inlineHeadings.includes(clean(row[0]));
function gameGroups(sheet){
 if(sheet.name==='FAN GAMES & ROMHACKS'){
  const sections=new Set(['ROMHACKS','FAN GAMES','OPEN SOURCE GAMES','RESOURCES']);
  const groups=new Map();let group=null,section='';
  for(const [ri,row] of sheet.rows.entries()){
   const title=clean(row[0]);
   if(isGameHeading(row)){
    if(sections.has(title)){section=title;group=null;continue;}
    group={title,start:ri,count:0,rows:[],section};groups.set(ri,group);
   }else if(group){group.rows.push(ri);if(!isSection(row))group.count++;}
  }
  return groups;
 }
 const mode=sheet.name==='CONSOLE MODDING'?'headings':['1ST PERSON MODS','CO-OP & MULTIPLAYER MODS','VR MODS','PASSTHROUGH / BRIDGE MODS'].includes(sheet.name)?'named':'original';
 if(mode==='named'){
  const groups=new Map();let group=null,section='';
  for(const [ri,row] of sheet.rows.entries()){
   const title=clean(row[0]);
   if(isSection(row)){
    section=title;group=null;
    // Section-only labels are not games; a standalone directory with links below is.
    if(title.toUpperCase()==='MULTIPLAYER MOD MEGALIST'){group={title,start:ri,count:0,rows:[],section:'RESOURCES'};groups.set(ri,group)}
    continue;
   }
   if(title||!group){group={title:title||section||'Additional resources',start:ri,count:0,rows:[],section};groups.set(ri,group)}
   group.rows.push(ri);group.count++;
  }
  return groups;
 }
 const groups=new Map();let group=null;sheet.rows.forEach((row,ri)=>{if(isGameHeading(row)){group={title:clean(row[0]),start:ri,count:0,rows:[]};groups.set(ri,group)}else if(group){group.rows.push(ri);if(!isSection(row))group.count++}});return groups;}
const bannerSuccess=new Map();
function bannerUrls(title){
 const custom=GAME_BANNERS.customUrls[title]||[];
 const vrArt=GAME_BANNERS.vrGameArt?.[title]||[];
 const vrFallback=GAME_BANNERS.vrGameFallbacks?.[title];
 const id=GAME_BANNERS.steamAppIds[title];
 const bases=['https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/','https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/','https://cdn.cloudflare.steamstatic.com/steam/apps/','https://cdn.akamai.steamstatic.com/steam/apps/','https://cdn.fastly.steamstatic.com/steam/apps/'];
 const steam=id?[...bases.map(base=>base+id+'/header.jpg'),...bases.slice(0,3).map(base=>base+id+'/capsule_616x353.jpg')]:[];
 return [...new Set([bannerSuccess.get(title),...custom,...vrArt,...(vrFallback?[vrFallback]:[]),...steam].filter(Boolean))];
}
// PC game artwork only: no retail cover lookups or console packaging on Modlists.
function pcArtworkUrls(title,portrait=false){
 const id=GAME_BANNERS.steamAppIds[title];
 const curated=GAME_BANNERS.pcKeyArt?.[title]||[];
 const bases=['https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/','https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/','https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/','https://cdn.cloudflare.steamstatic.com/steam/apps/'];
 const stems=id?bases.map(base=>base+id+'/'):[];
 // Hash-qualified store paths are tried only for the same mapped game.
 for(const u of curated){if(id&&u.includes('/apps/'+id+'/')&&/\/[a-f0-9]{40}\/header\.jpg/.test(u))stems.push(u.slice(0,u.lastIndexOf('/')+1))}
 const tall=stems.map(stem=>stem+'library_600x900.jpg');
 const wide=stems.map(stem=>stem+'header.jpg');
 return [...new Set((portrait?[...tall,...curated,...wide]:[...curated,...wide,...tall]).filter(Boolean))];
}
async function coverBackup(title){
 const page=GAME_BANNERS.coverPages[title];if(!page)return null;
 const params=new URLSearchParams({action:'query',titles:page,prop:'pageimages',pithumbsize:'640',pilicense:'any',redirects:'1',format:'json',formatversion:'2',origin:'*'});
 try{const res=await fetch('https://en.wikipedia.org/w/api.php?'+params,{signal:AbortSignal.timeout(7000),credentials:'omit'});if(!res.ok)return null;const json=await res.json();const result=json.query?.pages?.[0];const url=result?.thumbnail?.source;return typeof url==='string'&&url.startsWith('https://upload.wikimedia.org/')?url:null}catch{return null}
}
function makeFallbackBanner(title){
 const str=String(title);let hash=2166136261;for(const ch of str)hash=Math.imul(hash^ch.codePointAt(0),16777619)>>>0;
 const a=hash%360,b=(a+55+(hash>>>12)%110)%360;const words=str.split(/\s+/);const lines=[];let line='';for(const w of words){if(line&&(line+' '+w).length>26){lines.push(line);line=w}else line+=(line?' ':'')+w}if(line)lines.push(line);
 const visible=lines.slice(0,5);const fs=Math.min(42,Math.floor(680/Math.max(14,...visible.map(s=>s.length))*1.6));const text=visible.map((s,i)=>`<tspan x="40" dy="${i?fs*1.23:0}">${escapeText(s)}</tspan>`).join('');
 const shape=Array.from({length:11},(_,i)=>{const x=590+((hash>>>((i%4)*8))+i*79)%310,y=30+((hash>>>((i%3)*9))+i*53)%370;return `<circle cx="${x}" cy="${y}" r="${16+(hash+i*13)%53}" fill="none" stroke="hsl(${i%2?a:b},85%,65%)" stroke-opacity=".23" stroke-width="2"/>`}).join('');
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 430"><defs><linearGradient id="bg"><stop stop-color="#13111e"/><stop offset="1" stop-color="hsl(${a},40%,18%)"/></linearGradient></defs><rect width="920" height="430" rx="12" fill="url(#bg)"/>${shape}<path d="M0 360L920 70M0 394L920 104" stroke="hsl(${b},90%,62%)" stroke-opacity=".18" stroke-width="8"/><rect x="15" y="15" width="890" height="400" rx="12" fill="none" stroke="hsl(${a},90%,60%)" stroke-opacity=".6" stroke-width="3"/><text x="40" y="${Math.max(72,210-(visible.length-1)*fs*.6)}" fill="#ffe66d" font-family="Arial,sans-serif" font-size="${fs}" font-weight="800">${text}</text><text x="42" y="385" fill="hsl(${b},90%,70%)" font-size="18" font-family="monospace">USEFULAF / ARTWORK BACKUP</text></svg>`;
 return 'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(svg);
}
const bannerObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){bannerObserver.unobserve(entry.target);entry.target.startArtwork?.()}}},{rootMargin:'500px 0px'}):null;
function artworkImage(url){return new Promise(resolve=>{const img=new Image();img.className='game-banner-art';img.alt='';img.decoding='async';img.referrerPolicy='no-referrer';let done=false;const timer=setTimeout(()=>finish(false),6500);function finish(ok){if(done)return;done=true;clearTimeout(timer);img.onload=img.onerror=null;if(!ok)img.removeAttribute('src');resolve(ok&&img.naturalWidth>=100&&img.naturalHeight>=40?img:null)}img.onload=()=>finish(true);img.onerror=()=>finish(false);img.src=url})}
function loadBannerArt(title,b,art,pcOnly=false){
 const fallback=document.createElement('img');fallback.className='game-banner-art';fallback.alt='';fallback.src=makeFallbackBanner(title);art.replaceChildren(fallback);art.hidden=false;b.dataset.artworkState='pending';
 const local=GAME_BANNERS.localFallbacks?.[title]||GAME_BANNERS.vrGameFallbacks?.[title];if(local){artworkImage(local).then(img=>{if(img&&b.isConnected&&b.dataset.artworkState!=='loaded'&&b.dataset.artworkState!=='partial')art.replaceChildren(img)})}
 function show(images,partial=false){if(!b.isConnected)return;art.classList.toggle('cover-strip',images.length>1);art.classList.toggle('landscape-strip',images.length>1&&['Fallout 3 / Fallout: New Vegas','Star Wars Battlefront 1 & 2'].includes(title));art.replaceChildren(...images);b.dataset.artworkState=partial?'partial':'loaded'}
 b.startArtwork=async()=>{if(b.dataset.artworkState!=='pending')return;b.dataset.artworkState='loading';
  const strip=(!pcOnly||['Fallout 3 / Fallout: New Vegas','Star Wars Battlefront 1 & 2'].includes(title))?GAME_BANNERS.coverStrips?.[title]:null;if(strip?.length){const images=(await Promise.all(strip.map(artworkImage))).filter(Boolean);if(!b.isConnected)return;if(images.length){show(images,images.length<strip.length);return}}
  // Try the known sources in parallel batches, respecting their order, then an exact-title cover lookup.
  const urls=pcOnly?pcArtworkUrls(title):bannerUrls(title);for(let i=0;i<urls.length;i+=3){const batch=urls.slice(i,i+3);const images=await Promise.all(batch.map(artworkImage));if(!b.isConnected)return;const index=images.findIndex(Boolean);if(index>=0){bannerSuccess.set(title,batch[index]);show([images[index]]);return}}
  const url=pcOnly?null:await coverBackup(title);if(!b.isConnected)return;if(url){const image=await artworkImage(url);if(!b.isConnected)return;if(image){show([image]);return}}b.dataset.artworkState='fallback';
 };
 if(bannerObserver)bannerObserver.observe(b);else queueMicrotask(b.startArtwork);
}
function gameBanner(title,group,si){
 const b=document.createElement('button');b.type='button';b.className='game-banner';const key=si+':'+title;let open=expandedGames.has(key);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-controls','game-content-'+si+'-'+group.start);
 const art=document.createElement('span');art.className='game-banner-art-panel';art.setAttribute('aria-hidden','true');
 const content=document.createElement('span');content.className='game-banner-content';const name=document.createElement('span');name.className='game-banner-name';name.textContent=title;const count=document.createElement('span');count.className='game-banner-count';count.textContent=group.count+' '+(group.count===1?'resource':'resources');const chevron=document.createElement('span');chevron.className='game-banner-chevron';chevron.setAttribute('aria-hidden','true');chevron.textContent='⌄';content.append(name,count);b.append(art,content,chevron);loadBannerArt(title,b,art,db.sheets[si].name==='MODLISTS & TOTAL CONVERSION MODS');
 b.addEventListener('click',()=>{open=!open;if(open)expandedGames.add(key);else expandedGames.delete(key);b.setAttribute('aria-expanded',String(open));const panel=document.getElementById('game-content-'+si+'-'+group.start);if(panel)panel.hidden=!open;});return b;
}

const palette=['#37e8ff','#ff69cf','#72ffad','#ffe66d','#b58cff','#ff9b62'];
function loadPrefs(){try{const p=JSON.parse(localStorage.getItem(SETTINGS_KEY))||{};return {widths:p.widths||{},orders:p.orders||{}}}catch{return {widths:{},orders:{}}}}
function savePrefs(){localStorage.setItem(SETTINGS_KEY,JSON.stringify(prefs))}
function safeUrl(value){try{const u=new URL(value);return ['http:','https:'].includes(u.protocol)?u.href:null}catch{return null}}
function isUrl(v){return websiteLinks(v).length>0}
function clean(v){return String(v??'').trim()}
function websiteLinks(v){const parts=clean(v).split(/\s+(?:or(?:\s+alternatively|\s+the\s+alternative\s*:)?|and)\s+(?=https?:\/\/)|\r?\n/i).map(s=>s.trim()).filter(Boolean);return parts.length&&parts.every(s=>/^https?:\/\/[^\s<>"']+$/i.test(s)&&safeUrl(s))?[...new Set(parts.map(safeUrl))]:[]}
function appendWebsiteLinks(parent,urls,alwaysList=false){if(!urls.length)return;const list=(alwaysList||urls.length>1)?document.createElement('ul'):null;if(list){list.className='resource-link-list';parent.append(list)}for(const url of urls){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=url;a.title=url;if(list){const li=document.createElement('li');li.append(a);list.append(li)}else parent.append(a)}return list}
function isSection(row){const title=clean(row[0]).toUpperCase();return (title.startsWith('VARIOUS SHOPS') || (!row.some(isUrl) && !!title && row.slice(1).every(v=>!clean(v)||['SPECIALTIES','SHIPPING','PLATFORMS','DETAILS','DESCRIPTION'].includes(clean(v).toUpperCase()))))}
function keyFor(sheetIndex,rowIndex,row){return `${sheetIndex}:${rowIndex}:${clean(row[0]).toLowerCase()}`}
function domainIcon(url){try{return `https://www.google.com/s2/favicons?domain_url=${encodeURIComponent(url)}&sz=128`}catch{return ''}}
function escapeText(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function allRows(){const out=[];db.sheets.forEach((s,si)=>s.rows.forEach((r,ri)=>out.push({sheet:s,si,ri,row:r})));return out}
function renderNav(){const nav=$('sheetNav');nav.replaceChildren();db.sheets.map((s,i)=>({s,i})).sort((a,b)=>directoryTitle(a.s.name).localeCompare(directoryTitle(b.s.name),'en',{sensitivity:'base',numeric:true})).forEach(({s,i})=>{const b=document.createElement('button');b.className='nav-item'+(i===activeSheet?' active':'');b.style.setProperty('--category-color',palette[i%palette.length]);const name=document.createElement('span');name.textContent=directoryTitle(s.name);name.style.color=palette[i%palette.length];const n=document.createElement('span');n.className='nav-count';n.textContent=s.name==='PASSTHROUGH / BRIDGE MODS'?s.rows.filter(r=>!isSection(r)).length:s.rows.length;b.append(name,n);b.addEventListener('click',()=>{clearTimeout(searchTimer);activeSheet=i;$('searchInput').value='';renderAtTop()});nav.append(b)})}
function createLogoCell(row,sheetIndex,rowIndex,url){const wrap=document.createElement('div');wrap.className='resource-name';const extra=db.sheets[sheetIndex]?.previewDetails?.[rowIndex];if(extra)wrap.title=extra;const title=clean(row[0]);if(url){const img=document.createElement('img');img.className='resource-logo';img.alt='';img.loading='lazy';img.src=domainIcon(url);img.onerror=()=>img.remove();wrap.append(img)}const label=document.createElement('span');label.textContent=title;wrap.append(label);return wrap}
function getDisplayCells(row){const cells=row.map(clean);const urls=[...new Set(cells.flatMap(websiteLinks))];const rest=cells.map(v=>isUrl(v)?'':v);return {title:rest[0]||'',url:urls[0]||'',urls,rest}}
function makeTextCell(value){const td=document.createElement('td');td.textContent=value;return td}
function makeContinuationCell(){const td=document.createElement('td');td.className='continuation-cell';const mark=document.createElement('span');mark.textContent='↳';mark.setAttribute('aria-label','Continuation of the resource above');td.append(mark);return td}
function makeSectionCell(title,si,ri,row){const td=document.createElement('td');td.colSpan=headersLength();td.className='section-heading-cell';const wrap=document.createElement('div');wrap.className='section-heading';const label=document.createElement('span');label.className='section-title-text';label.textContent=title;wrap.append(label);td.append(wrap);return td}
function headersLength(){return document.getElementById('tableHead').children.length}
// Mod Websites only: display tabs without rewriting or moving any source data.
const MOD_WEBSITES_SHEET='MOD WEBSITES & MOD MANAGERS';
const MOD_WEBSITE_TABS=['POPULAR SITES / SOURCES','MULTI-GAME MOD LAUNCHERS / MANAGERS','GAME-SPECIFIC MOD LAUNCHERS / MANAGERS'];
// Game-series-specific tools belong with game-specific managers; broad engine/platform managers remain multi-game.
const MOD_MULTI_GAME_NAMES=new Set(['Frosty','Irony','OpenModMan']);
const modWebsiteDisplayTabs=()=>MOD_WEBSITE_TABS.slice().sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base',numeric:true}));
let modWebsiteTab=modWebsiteDisplayTabs()[0];
let modWebsiteNav=null;
function modWebsiteGroups(sheet){
 const groups=new Map(MOD_WEBSITE_TABS.map(title=>[title,[]]));
 let section=MOD_WEBSITE_TABS[0];
 for(const [ri,row] of sheet.rows.entries()){
  if(isSection(row)){
   if(clean(row[0])==='MOD LAUNCHERS & MANAGERS')section='launchers';
   continue;
  }
  const tab=section===MOD_WEBSITE_TABS[0]?section:
   (MOD_MULTI_GAME_NAMES.has(clean(row[0]))||/\bmulti[- ]game\b/i.test(clean(row[2]))?MOD_WEBSITE_TABS[1]:MOD_WEBSITE_TABS[2]);
  groups.get(tab).push(ri);
 }
 // The popular sources retain their original order; launcher tabs are alphabetized.
 for(const tab of MOD_WEBSITE_TABS.slice(1))groups.get(tab).sort((a,b)=>clean(sheet.rows[a][0]).localeCompare(clean(sheet.rows[b][0]),'en',{sensitivity:'base',numeric:true}));
 return groups;
}
function modWebsiteRecords(records,global){
 const sheet=db.sheets[activeSheet];
 if(sheet.name!==MOD_WEBSITES_SHEET){modWebsiteTab=modWebsiteDisplayTabs()[0];if(modWebsiteNav)modWebsiteNav.hidden=true;return records;}
 if(global){if(modWebsiteNav)modWebsiteNav.hidden=true;return records;}
 if(!modWebsiteNav){
  modWebsiteNav=document.createElement('div');modWebsiteNav.className='hb-categories mod-website-section-nav';
  modWebsiteNav.setAttribute('aria-label','Mod website categories');
  document.querySelector('.table-shell').before(modWebsiteNav);
 }
 const groups=modWebsiteGroups(sheet);
 modWebsiteNav.hidden=false;modWebsiteNav.replaceChildren();
 for(const tab of modWebsiteDisplayTabs()){
  const indices=groups.get(tab);
  const button=document.createElement('button');button.type='button';button.className='hb-category';
  button.setAttribute('aria-pressed',String(tab===modWebsiteTab));
  const label=document.createElement('span');label.textContent=tab;
  const count=document.createElement('span');count.className='hb-count';count.textContent=String(indices.length);
  button.append(label,count);button.onclick=()=>{modWebsiteTab=tab;renderAtTop();};modWebsiteNav.append(button);
 }
 return groups.get(modWebsiteTab).map(ri=>({sheet,si:activeSheet,ri,row:sheet.rows[ri]}));
}
function render(){bannerObserver?.disconnect();renderNav();const q=$('searchInput').value.trim().toLowerCase();const global=!!q;const gameContext=new Map();if(global){db.sheets.forEach((s,si)=>{if(isAccordionSheet(s))for(const g of gameGroups(s).values())for(const ri of g.rows)gameContext.set(si+':'+ri,g.title)})}let records=global?allRows().filter(x=>x.sheet.name==='ARCADE & PINBALL & JUKEBOX & LIGHTGUNS'&&typeof hbGlobalArcadeMatch==='function'?hbGlobalArcadeMatch(x.sheet,x.ri,q):(x.sheet.name+' '+directoryTitle(x.sheet.name)+' '+(gameContext.get(x.si+':'+x.ri)||'')+' '+x.row.join(' ')).toLowerCase().includes(q)):db.sheets[activeSheet].rows.map((row,ri)=>({sheet:db.sheets[activeSheet],si:activeSheet,ri,row}));
 records=modWebsiteRecords(records,global);
 document.querySelector('.workspace').setAttribute('aria-label',global?'Search results':directoryTitle(db.sheets[activeSheet].name));$('versionLabel').textContent=db.version;
 const maxCols=Math.max(2,...records.map(x=>x.row.length));const headers=global?['Category','Name','Website',...Array.from({length:Math.max(0,maxCols-2)},(_,i)=>`Field ${i+3}`)]:['Name','Website',...Array.from({length:Math.max(0,maxCols-2)},(_,i)=>{const raw=db.sheets[activeSheet].headers?.[i+2]||`Field ${i+3}`;return raw==='Details'?'Description':raw})];
 prefs.orders=prefs.orders||{};prefs.widths=prefs.widths||{};let order=prefs.orders[global?'global':activeSheet]||headers.map((_,i)=>i);order=order.filter(i=>i<headers.length);headers.forEach((_,i)=>{if(!order.includes(i))order.push(i)});
 const cg=$('tableCols'),head=$('tableHead'),body=$('tableBody');cg.replaceChildren();head.replaceChildren();document.querySelectorAll('#resourceTable > tbody.game-content, #resourceTable > tbody.game-header-body').forEach(el=>el.remove());body.replaceChildren();const libraryOnly=!global&&isAccordionSheet(db.sheets[activeSheet])&&typeof syncGameLibrary==='function';const accordion=!global&&!libraryOnly&&isAccordionSheet(db.sheets[activeSheet]);const groups=accordion?gameGroups(db.sheets[activeSheet]):new Map();let target=body;$('resourceTable').classList.toggle('game-accordion-table',accordion);$('gameControls').hidden=!accordion;
 order.forEach((colIndex,position)=>{const col=document.createElement('col');col.dataset.col=colIndex;col.style.width=(prefs.widths[(global?'g':'s'+activeSheet)+'-'+colIndex]|| (colIndex===0?'270px':colIndex===1?'300px':'210px'));cg.append(col);
 const th=document.createElement('th');th.textContent=headers[colIndex]||`Field ${colIndex+1}`;th.draggable=true;th.dataset.col=colIndex;th.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',String(colIndex));th.classList.add('dragging')});th.addEventListener('dragend',()=>th.classList.remove('dragging'));th.addEventListener('dragover',e=>{e.preventDefault();th.classList.add('drag-over')});th.addEventListener('dragleave',()=>th.classList.remove('drag-over'));th.addEventListener('drop',e=>{e.preventDefault();th.classList.remove('drag-over');const from=Number(e.dataTransfer.getData('text/plain'));const arr=[...order];const a=arr.indexOf(from),b=arr.indexOf(colIndex);if(a>=0&&b>=0){arr.splice(a,1);arr.splice(b,0,from);prefs.orders[global?'global':activeSheet]=arr;savePrefs();render()}});
 const handle=document.createElement('span');handle.className='resize-handle';handle.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const startX=e.clientX,startWidth=cg.children[position].getBoundingClientRect().width;document.body.classList.add('dragging-cols');handle.setPointerCapture(e.pointerId);const move=ev=>{const w=Math.max(100,Math.min(900,startWidth+ev.clientX-startX));cg.children[position].style.width=w+'px';prefs.widths[(global?'g':'s'+activeSheet)+'-'+colIndex]=w+'px'};const up=()=>{document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.body.classList.remove('dragging-cols');savePrefs()};document.addEventListener('pointermove',move);document.addEventListener('pointerup',up,{once:true})});th.append(handle);head.append(th)});
 if(!libraryOnly)records.forEach(({sheet,si,ri,row})=>{const tr=document.createElement('tr');const section=isSection(row);if(section)tr.className='section-row';const info=getDisplayCells(row);let cells=[];if(global)cells.push(directoryTitle(sheet.name));cells.push(info.title,info.url,...info.rest.slice(1));while(cells.length<headers.length)cells.push('');cells=cells.slice(0,headers.length);
 if(section){const title=clean(row.find(v=>clean(v)))||'SECTION';if(accordion&&groups.has(ri)){const group=groups.get(ri);const heading=document.createElement('tbody');heading.className='game-header-body';tr.classList.add('game-banner-row');const td=document.createElement('td');td.colSpan=headers.length;td.className='game-banner-cell';td.append(gameBanner(title,group,si));tr.append(td);heading.append(tr);$('resourceTable').append(heading);target=document.createElement('tbody');target.className='game-content';target.id='game-content-'+si+'-'+ri;target.hidden=!expandedGames.has(si+':'+title);$('resourceTable').append(target);return}const td=makeSectionCell(title,si,ri,row);td.colSpan=headers.length;tr.append(td);target.append(tr);return}
 order.forEach(index=>{if(global&&index===0){const cat=makeTextCell(directoryTitle(sheet.name)+(sheet.name==='ARCADE & PINBALL & JUKEBOX & LIGHTGUNS'&&typeof HB_ARCADE_CATS!=='undefined'&&HB_ARCADE_CATS[ri]?' / '+HB_ARCADE_CATS[ri]:''));cat.style.color=palette[si%palette.length];cat.style.fontWeight='700';cat.style.fontFamily='Consolas,monospace';tr.append(cat);return}const logical=global?index-1:index; if(logical===0){if(!info.title&&info.url){tr.append(makeContinuationCell())}else{const td=document.createElement('td');td.append(createLogoCell(row,si,ri,info.url));tr.append(td)}}else if(logical===1){const td=document.createElement('td');td.className='link-cell';appendWebsiteLinks(td,info.urls);tr.append(td)}else{const value=clean(row[logical]);const profile=global&&logical===2&&sheet.name==='ARCADE & PINBALL & JUKEBOX & LIGHTGUNS'&&typeof HB_ARCADE_PROFILES!=='undefined'?HB_ARCADE_PROFILES[ri]:null;tr.append(makeTextCell(isUrl(value)?'':value+(profile?' · '+profile.tags.join(' · '):'')))}});target.append(tr)});
 $('emptyState').hidden=records.length!==0;
 if(typeof syncGameLibrary==='function')syncGameLibrary(global);
 if(typeof syncHobbyBrowser==='function')syncHobbyBrowser(global);
}
function applyPrefs(){document.body.classList.remove('comfortable')}
$('expandGames').addEventListener('click',()=>{for(const b of document.querySelectorAll('.game-banner[aria-expanded=false]'))b.click()});
$('collapseGames').addEventListener('click',()=>{for(const b of document.querySelectorAll('.game-banner[aria-expanded=true]'))b.click()});
$('searchInput').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(renderAtTop,90)});
async function start(){try{db=JSON.parse(document.getElementById('embeddedData').textContent);applyPrefs();render()}catch(e){console.error(e);$('emptyState').textContent='UNABLE TO LOAD DATABASE // Try refreshing the page.';$('emptyState').hidden=false;}}
start();

;(()=>{
  const c=document.getElementById('matrixRain');if(!c)return;
  const ctx=c.getContext('2d');
  const glyphs=Array.from(new Set('ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ光電雨漢字한글ΩΣЖЯאבمرحअकไทย字∞+-<>'));
  const pick=()=>glyphs[Math.floor(Math.random()*glyphs.length)];
  // Original UsefulAF neon accent palette; each glyph changes independently.
  const neon=[190,318,275,145,60];
  const makeGlyph=()=>({char:pick(),colorIndex:Math.floor(Math.random()*neon.length),next:null,phase:Math.random()*1000});
  function switchGlyph(g,t){
    if(g.next===null)g.next=t+g.phase;
    if(t<g.next)return;
    const i=glyphs.indexOf(g.char);
    // Exclude the current character and color.
    g.char=glyphs[(i+1+Math.floor(Math.random()*(glyphs.length-1)))%glyphs.length];
    g.colorIndex=(g.colorIndex+1+Math.floor(Math.random()*(neon.length-1)))%neon.length;
    g.next+=1000*(1+Math.floor((t-g.next)/1000));
  }
  let w,h,streams=[];
  function resize(){
    w=innerWidth;h=Math.max(innerHeight,document.documentElement.clientHeight);
    const d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;
    ctx.setTransform(d,0,0,d,0,0);
    streams=Array.from({length:Math.ceil(w/35)},(_,i)=>({
      x:i*35+12,y:Math.random()*(h+560),s:12+Math.random()*19,
      n:8+Math.floor(Math.random()*19),g:Array.from({length:28},makeGlyph)
    }));
  }
  resize();addEventListener('resize',resize);
  if(window.visualViewport)visualViewport.addEventListener('resize',resize);
  let last=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function draw(t){
    const dt=last?Math.min((t-last)/1000,.1):0;last=t;
    ctx.fillStyle='#020306';ctx.fillRect(0,0,w,h);
    ctx.font='16px monospace';ctx.textAlign='center';
    for(const a of streams){
      if(!reduced){
        a.y+=a.s*dt;
        if(a.y-a.n*21>h)a.y=-Math.random()*100;
      }
      for(let j=a.n-1;j>=0;j--){
        const g=a.g[j];
        if(!reduced)switchGlyph(g,window.UAFRGB?.elapsed() ?? t);
        const y=a.y-j*21;if(y<0||y>h+20)continue;
        const fade=Math.pow(1-j/a.n,1.7),color=window.UAFRGB?.matrixColor(neon[g.colorIndex]) || "#fff";
        ctx.globalAlpha=j===0?.95:fade*.72;
        ctx.fillStyle=color;
        ctx.shadowColor=color;
        ctx.shadowBlur=j===0?9:3;ctx.fillText(g.char,a.x,y);
      }
    }
    ctx.globalAlpha=1;ctx.shadowBlur=0;
    if(!reduced)requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  if(reduced)window.addEventListener("uaf:rgb-change",()=>requestAnimationFrame(draw));
})();

;(()=>{const input=document.getElementById('searchInput');const code=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let pos=0;input.addEventListener('blur',()=>pos=0);input.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;const key=e.key.length===1?e.key.toLowerCase():e.key;if(key===code[pos]){e.preventDefault();pos++;if(pos===code.length){pos=0;location.href='./site-content/secret.html#konami';}}else{pos=key===code[0]?1:0;if(pos)e.preventDefault();}});})();

// Discreet direct shortcut; preserve the keyboard and ten-tap access methods.
document.getElementById('konamiShortcut')?.addEventListener('click', function(){try{sessionStorage.setItem('ua-secret','1');}catch{}});

// Clicking the logo returns the current view to the top without changing its selection or search.
document.querySelector('.topbar .brand-logo-link')?.addEventListener('click', event => {
 if(event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
 event.preventDefault();
 resetNavigationScroll();
 for(const panel of document.querySelectorAll('.sidebar,.directory-contents,#sheetNav')){
  panel.scrollTo({top:0,left:0,behavior:'instant'});
 }
});
