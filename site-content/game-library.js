// Game collection grid and optional true 3D shelf-style game-case view.
const libraryPages=new Set(['MODLISTS & TOTAL CONVERSION MODS','ROMHACKS & FREE FAN MADE GAMES','1ST PERSON MODS','CO-OP & MULTIPLAYER MODS','CONSOLE MODDING','VR MODS']);
const carouselPages=new Set([...libraryPages].filter(name=>name!=='CONSOLE MODDING').concat('PREMIUM GAMES'));
let carouselMode=false;
try{carouselMode=localStorage.getItem('usefulaf-box-shelf-view')==='1'}catch{}
function carouselGroups(sheet){
 if(sheet.name!=='PREMIUM GAMES')return [...gameGroups(sheet).values()];
 let section='';const groups=[];for(const [ri,row] of sheet.rows.entries()){
  if(isSection(row)){section=clean(row[0]);continue}
  groups.push({title:clean(row[0])||'Additional resource',start:ri,rows:[ri],count:1,section});
 }return groups;
}
// The carousel never uses community edits, generated placeholders, or arbitrary
// image-search results. Steam library capsules are official developer/publisher assets.
const officialAliases={'Total War: Rome II':'Total War: Rome II – Emperor Edition','OpenRCT2 ( Rollercoaster Tycoon 2 )':'RollerCoaster Tycoon 2'};
const officialExtraIds={'RollerCoaster Tycoon 2':285330};
const officialDirect={
 'Bloodborne':['https://image.api.playstation.com/vulcan/img/rnd/202010/2614/O2Z66UWrZH8zcejxopwWxhGu.png'],
 'Pokémon Brilliant Diamond / Shining Pearl':['https://diamondpearl.pokemon.com/en-us/assets/boxart_bd.png','https://diamondpearl.pokemon.com/en-us/assets/boxart_sp.png']
};
function officialCoverUrls(title){
 const name=officialAliases[title]||title,id=officialExtraIds[name]||GAME_BANNERS.steamAppIds[name];
 const direct=officialDirect[title]||[];
 const bases=['https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/','https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/','https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/','https://cdn.cloudflare.steamstatic.com/steam/apps/'];
 const stems=id?bases.map(base=>base+id+'/'):[];
 if(id)for(const u of GAME_BANNERS.pcKeyArt?.[name]||[]){
  if(/^https:\/\/shared\.(?:fastly|cloudflare|akamai)\.steamstatic\.com\//.test(u)&&u.includes('/apps/'+id+'/')&&/\/[a-f0-9]{40}\/header\.jpg/.test(u))stems.unshift(u.slice(0,u.lastIndexOf('/')+1));
 }
 return [...new Set([...stems.map(stem=>stem+'library_600x900.jpg'),...stems.map(stem=>stem+'library_600x900_2x.jpg'),...stems.slice(0,2).flatMap(stem=>[stem+'library_capsule.jpg',stem+'library_capsule.png']),...direct])];
}
// VR project names are sourced from their own pages. Local name covers are custom, not official box art.
const vrProjectCovers={
  "Flat2VR": {
    "cover": "./site-content/assets/library/vr/flat2vr.svg",
    "name": "Flat2VR",
    "source": "https://beacons.ai/flat2vr",
    "color": "#29d9e8",
    "images": [
      "https://pbs.twimg.com/profile_images/1541434532485906434/gCu4cEuY_400x400.jpg"
    ],
    "artSource": "https://x.com/Flat2VR",
    "credit": "Official community avatar",
    "fit": "contain"
  },
  "UEVR ( 6DOF VR for thousands of games )": {
    "cover": "./site-content/assets/library/vr/uevr.svg",
    "name": "UEVR",
    "source": "https://uevr.io/",
    "color": "#a586ff",
    "images": [
      "https://storage.ghost.io/c/2a/2f/2a2f38f0-4b71-407a-9c7e-18a9e2541980/content/images/size/w1200/2024/01/UEVR-feature-1.png"
    ],
    "artSource": "https://www.uploadvr.com/praydogs-uevr-mod/",
    "credit": "Editorial UEVR illustration (UploadVR)",
    "fit": "contain"
  },
  "Team Beef VR ( PC games installable on headset for VR play )": {
    "cover": "./site-content/assets/library/vr/team-beef.svg",
    "name": "Team Beef",
    "source": "https://www.patreon.com/c/teambeef/home",
    "color": "#fa795e",
    "images": [
      "https://pbs.twimg.com/profile_images/1899211149700194304/n9ga2s03_400x400.jpg"
    ],
    "artSource": "https://x.com/TeamBeefVR",
    "credit": "Official team avatar",
    "fit": "contain"
  },
  "Lambda1VR ( Half-Life )": {
    "cover": "./site-content/assets/library/vr/lambda1vr.svg",
    "name": "Lambda1VR",
    "source": "https://www.lambda1vr.com/",
    "color": "#ffa64c",
    "images": [
      "https://www.lambda1vr.com/img/banner2.jpg"
    ],
    "artSource": "https://www.lambda1vr.com/",
    "credit": "Official project banner",
    "fit": "contain"
  },
  "Lambda2VR ( Half-Life2 )": {
    "cover": "./site-content/assets/library/vr/lambda2vr.svg",
    "name": "Lambda2VR",
    "source": "https://halflife2vr.com/",
    "color": "#f5bd59",
    "images": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/658920/library_600x900.jpg",
      "https://clan.steamstatic.com/images/42865058/c4876490f0f29f425165e4ade5d957770f90684b.png"
    ],
    "artSource": "https://store.steampowered.com/app/658920/HalfLife_2_VR_Mod/",
    "credit": "Project Steam artwork",
    "fit": "contain"
  },
  "QuestCraft ( Minecraft running natively )": {
    "cover": "./site-content/assets/library/vr/questcraft.svg",
    "name": "QuestCraft",
    "source": "https://questcraft.org/",
    "color": "#6ddc98",
    "images": [
      "https://cdn.mos.cms.futurecdn.net/WgY3yQmFBFZ6bsWXLCHk6m.jpg",
      "https://cdn.sidequestvr.com/file/171106/export202201240623549660.png"
    ],
    "artSource": "https://www.pcgamer.com/questcraft-makes-minecraft-java-edition-playable-on-quest-2/",
    "credit": "Project promotional image or SideQuest icon",
    "fit": "contain"
  },
  "REAL VR by Luke Ross ( premium Patreon project )": {
    "cover": "./site-content/assets/library/vr/real-vr.svg",
    "name": "R.E.A.L. VR",
    "source": "https://www.patreon.com/c/realvr/home",
    "color": "#f18cce",
    "images": [
      "https://pbs.twimg.com/profile_banners/955584274463363072/1657312270/1500x500"
    ],
    "artSource": "https://x.com/LukeRoss_00",
    "credit": "Creator profile banner",
    "fit": "contain"
  },
  "ViveCraft ( Minecraft )": {
    "cover": "./site-content/assets/library/vr/vivecraft.svg",
    "name": "Vivecraft",
    "source": "https://www.vivecraft.org/",
    "color": "#5bb1ff",
    "images": [
      "https://i0.wp.com/www.vivecraft.org/wp-content/uploads/2016/07/vivecraft-logo-1.png?fit=512%2C512"
    ],
    "artSource": "https://www.vivecraft.org/vivecraft-logo-2/",
    "credit": "Official project logo",
    "fit": "contain"
  }
};
// LaunchBox community media, kept separate from the publisher cover list.
const shelfMedia = {
  "Cyberpunk 2077": {
    "spine": "https://images.launchbox-app.com/00b6cebc-b841-473c-bd65-babb2eb369c2.jpg",
    "render": "https://images.launchbox-app.com/14885213-9818-4386-9bbf-f9c29b64b107.png",
    "source": "https://gamesdb.launchbox-app.com/games/images/14037-cyberpunk-2077"
  },
  "Dragon Age: Origins": {
    "front": "https://images.launchbox-app.com/939585e9-480f-4b20-a4e8-f0d355b904c1.png",
    "render": "https://images.launchbox-app.com/28109b2b-cc39-41fe-a79e-2aab54f1067a.png",
    "source": "https://gamesdb.launchbox-app.com/games/images/843-dragon-age-origins"
  },
  "The Elder Scrolls: Skyrim": {
    "spine": "https://images.launchbox-app.com/r2_5aecf2c2-f61b-465b-86d7-422f7b679626.png",
    "front": "https://images.launchbox-app.com/58116330-d0fb-4165-8e92-29dc2a9d9465.jpg",
    "render": "https://images.launchbox-app.com/8e4f94a5-2b7a-45fe-96ca-1e87196e7e14.png",
    "source": "https://gamesdb.launchbox-app.com/games/images/2382-the-elder-scrolls-v-skyrim"
  }
};
const officialCoverCache=new Map();
async function officialPicture(img,title,valid,explicit=null){
 const urls=explicit||[...officialCoverUrls(title),...(shelfMedia[title]?.front?[shelfMedia[title].front]:[])];const key=urls.join('|');
 if(!urls.length){if(valid())img.dataset.ready='false';return}
 let promise=officialCoverCache.get(key);
 if(!promise){promise=(async()=>{let square=null;for(let i=0;i<urls.length;i+=3){const found=(await Promise.all(urls.slice(i,i+3).map(artworkImage))).filter(Boolean);const tall=found.find(a=>a.naturalWidth/a.naturalHeight<=.9);if(tall)return tall.src;if(!square)square=found.find(a=>a.naturalWidth/a.naturalHeight<=1.13)?.src||null;}return square})();officialCoverCache.set(key,promise)}
 const url=await promise;if(!valid())return;if(url){img.src=url;img.dataset.source=url;img.dataset.ready='true'}else img.dataset.ready='false';
}
function officialCoverSlot(title,explicit=null){const slot=libEl('div','lib-cover-slot');const image=libEl('img','lib-cover');image.alt='';image.dataset.ready='pending';slot.append(libEl('span','lib-cover-placeholder','NO OFFICIAL COVER AVAILABLE'),image);return {slot,image,title,explicit}}
function vrCoverSlot(title){const project=vrProjectCovers[title];const result=officialCoverSlot(title);result.slot.classList.add('vr-project-cover');result.image.src=project.cover;result.image.dataset.ready='true';result.image.dataset.source=project.cover;result.image.alt=project.name+' project cover';return result;}
// Fit original project images into portrait cases at runtime. The local title cover
// is retained until a remote image has actually loaded; never stretch the logo.
const vrOfficialArtCache=new Map();
function vrPicture(img,title,valid){const project=vrProjectCovers[title];if(!project||!valid())return;
 if(!vrOfficialArtCache.has(title)){vrOfficialArtCache.set(title,(async()=>{for(const url of project.images){const image=await artworkImage(url);if(image)return {url:image.src,ratio:image.naturalWidth/image.naturalHeight};}return null;})());}
 vrOfficialArtCache.get(title).then(result=>{if(!result||!valid())return;const slot=img.closest('.vr-project-cover');if(!slot)return;
  img.src=result.url;img.dataset.source=result.url;img.dataset.ready='true';slot.classList.add('vr-sourced-art');slot.classList.toggle('vr-native-portrait',result.ratio<=.8);slot.style.setProperty('--vr-backdrop','url('+JSON.stringify(result.url)+')');slot.dataset.projectName=project.name;
  img.title=project.credit;img.addEventListener('error',()=>{if(!valid())return;slot.classList.remove('vr-sourced-art','vr-native-portrait');img.src=project.cover;img.dataset.source=project.cover;},{once:true});
 });
}
const romLibrary='ROMHACKS & FREE FAN MADE GAMES';
let libraryEpoch=0, previewEpoch=0, previewTimer, videoTimer, chosenGame=null;
const libraryGalleryCache=new Map();
function libEl(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function libLinks(row){return [...new Set(row.flatMap(v=>websiteLinks(v).length?websiteLinks(v):(String(v??'').match(/https?:\/\/[^\s<>"']+/g)||[]).map(s=>safeUrl(s.replace(/[),.;]+$/,''))).filter(Boolean)))]}
function libVideo(u){try{const a=new URL(u),h=a.hostname.replace(/^www\./,'');let id=h==='youtu.be'?a.pathname.split('/')[1]:(h==='youtube.com'||h==='m.youtube.com')?(a.searchParams.get('v')||a.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1]):null;return /^[\w-]{11}$/.test(id||'')?id:null}catch{return null}}
function libModrinth(u){try{const a=new URL(u);return a.hostname.replace(/^www\./,'')==='modrinth.com'?a.pathname.match(/^\/(?:modpack|mod|resourcepack|shader|plugin|datapack|project)\/([\w-]+)/)?.[1]:null}catch{return null}}
// Keep the restricted PC artwork policy on Modlists. ROMhacks can use their original edition art.
function libArtworkUrls(title,portrait,rom){
 const special=GAME_BANNERS.libraryIcons?.[title]||GAME_BANNERS.hardwareArtwork?.[title];
 if(special)return special;
 const pc=pcArtworkUrls(title,portrait);
 if(portrait&&GAME_BANNERS.portraitArtwork?.[title])return [...new Set([...GAME_BANNERS.portraitArtwork[title],...pc])];
 return rom?[...new Set([...pc,...bannerUrls(title)])]:pc;
}
// Single Modlists covers prefer real portrait images. A landscape image is retained
// only as a crop-safe fallback, while the loader continues searching for a portrait.
async function libPicture(img,title,portrait,valid,rom=false,explicit=null){
 const sources=explicit||libArtworkUrls(title,portrait,rom);
 const normalize=portrait&&img.closest('.lib-portrait-fit')!==null;
 const local=sources.find(u=>u.startsWith('./site-content/assets/library/'));
 if(local&&valid()){img.src=local;img.dataset.ready='true';img.dataset.source=local;}
 const ratio=image=>image.naturalWidth/image.naturalHeight;
 const isTall=image=>ratio(image)<=0.85;
 function apply(first){img.src=first.src;img.dataset.ready='true';img.dataset.shape=isTall(first)?'portrait':ratio(first)>1?'wide':'square';img.dataset.source=first.src;}
 let backup=null;
 for(let i=0;i<sources.length;i+=3){
  const result=await Promise.all(sources.slice(i,i+3).map(artworkImage));if(!valid())return;
  if(!normalize){const first=result.find(Boolean);if(first){apply(first);return}continue}
  const tall=result.find(image=>image&&isTall(image));if(tall){apply(tall);return}
  const first=result.find(Boolean);if(first&&!backup){backup=first;apply(first)}
 }
 if(backup)return;
 if(rom&&!explicit&&valid()){const url=await coverBackup(title);if(!valid())return;if(url){const image=await artworkImage(url);if(!valid())return;if(image){apply(image);return}}}
 if(valid()&&!local)img.dataset.ready='false';
}
function libCoverSlot(title,explicit=null){const slot=libEl('div','lib-cover-slot');if(title==='Bloodborne')slot.classList.add('lib-normalized-portrait');if(GAME_BANNERS.hardwareArtwork?.[title])slot.classList.add('lib-hardware-cover');const image=libEl('img','lib-cover');image.alt='';image.dataset.ready='pending';const fallback=(GAME_BANNERS.libraryIcons?.[title]||GAME_BANNERS.hardwareArtwork?.[title]||[]).find(u=>u.startsWith('./site-content/assets/library/'));if(fallback&&!explicit){image.src=fallback;image.dataset.ready='true';image.dataset.source=fallback;}slot.append(libEl('span','lib-cover-placeholder','ARTWORK UNAVAILABLE'),image);return {slot,image,title,explicit}}
const libView=libEl('section','game-library');libView.hidden=true;libView.setAttribute('aria-label','Game box library');
const libGrid=libEl('div','lib-grid');const libDetail=libEl('aside','lib-detail');libDetail.setAttribute('aria-label','Game preview');
const libTitle=libEl('h2','lib-title','Choose a collection');const libInfo=libEl('p','lib-info','Hover or focus a box to see all resources. Click to select.');
const libMedia=libEl('div','lib-media');const libMediaLabel=libEl('p','lib-media-label');const libResources=libEl('div','lib-resources');const libCredit=libEl('p','lib-art-credit');
libDetail.append(libTitle,libInfo,libMedia,libMediaLabel,libCredit,libResources);libView.append(libGrid,libDetail);
libGrid.id='gameCoverTrack';
const carouselControls=libEl('div','lib-carousel-controls');carouselControls.hidden=true;
const previousCover=libEl('button','lib-carousel-arrow','‹');previousCover.type='button';previousCover.setAttribute('aria-label','Scroll covers left');previousCover.setAttribute('aria-controls','gameCoverTrack');
const nextCover=libEl('button','lib-carousel-arrow','›');nextCover.type='button';nextCover.setAttribute('aria-label','Scroll covers right');nextCover.setAttribute('aria-controls','gameCoverTrack');
const carouselStatus=libEl('span','lib-carousel-status');carouselControls.append(previousCover,carouselStatus,nextCover);libView.prepend(carouselControls);
function shelfCards(){return [...libGrid.querySelectorAll('.lib-card')]}
function shelfActiveIndex(){return Math.max(0,shelfCards().findIndex(card=>card.classList.contains('is-shelf-active')))}
function shelfEnabled(){return libView.classList.contains('is-carousel')&&!libView.hidden}
let shelfRAF=0,shelfSettle=0;
function updateShelfLayout(){
 if(!shelfEnabled())return;
 const cards=shelfCards();if(!cards.length)return;
 const middle=libGrid.scrollLeft+libGrid.clientWidth/2;
 let closest=0,best=Infinity;
 for(let i=0;i<cards.length;i++){const card=cards[i],d=card.offsetLeft+card.offsetWidth/2-middle;if(Math.abs(d)<best){closest=i;best=Math.abs(d)}
  const r=d/Math.max(1,card.offsetWidth),abs=Math.abs(r);
  card.style.setProperty('--shelf-angle',Math.max(-72,Math.min(72,-r*62-10))+'deg');
  card.style.setProperty('--shelf-z',Math.max(-70,26-abs*29)+'px');
  card.style.zIndex=String(500-Math.round(abs*10));
 }
 for(let i=0;i<cards.length;i++){cards[i].classList.toggle('is-shelf-active',i===closest);cards[i].setAttribute('aria-pressed',String(i===closest))}
 previousCover.disabled=closest===0;nextCover.disabled=closest===cards.length-1;
 carouselStatus.textContent=(closest+1)+' / '+cards.length+' · '+cards[closest].libraryGroup.title;
 return cards[closest];
}
function shelfPreview(){const card=updateShelfLayout();if(card&&chosenGame!==card.libraryGroup.title){chosenGame=card.libraryGroup.title;libPreview(card.libraryGroup,card.librarySheet,false)}}
function queueShelfLayout(){if(!shelfEnabled())return;cancelAnimationFrame(shelfRAF);shelfRAF=requestAnimationFrame(updateShelfLayout);clearTimeout(shelfSettle);shelfSettle=setTimeout(shelfPreview,130)}
function centerShelfCard(card,{behavior='smooth'}={}){if(!card||!shelfEnabled())return;const target=card.offsetLeft+card.offsetWidth/2-libGrid.clientWidth/2;libGrid.scrollTo({left:Math.max(0,target),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':behavior});queueShelfLayout()}
function setShelfActive(card,{scroll=true,focus=false,preview=false,group=null,sheet=null}={}){if(!card)return;if(scroll)centerShelfCard(card);if(focus)card.focus({preventScroll:true});if(preview&&group&&sheet){chosenGame=group.title;libPreview(group,sheet,false)}}
function moveShelf(direction){const cards=shelfCards();const i=Math.max(0,Math.min(cards.length-1,shelfActiveIndex()+direction));const card=cards[i];if(card)setShelfActive(card,{scroll:true,preview:true,group:card.libraryGroup,sheet:card.librarySheet})}
previousCover.onclick=()=>moveShelf(-1);nextCover.onclick=()=>moveShelf(1);
libGrid.addEventListener('scroll',queueShelfLayout,{passive:true});window.addEventListener('resize',queueShelfLayout);
libGrid.addEventListener('wheel',e=>{if(!shelfEnabled()||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;if((e.deltaY<0&&libGrid.scrollLeft<=0)||(e.deltaY>0&&libGrid.scrollLeft+libGrid.clientWidth>=libGrid.scrollWidth-2))return;e.preventDefault();libGrid.scrollLeft+=e.deltaY*(e.deltaMode===1?24:1)},{passive:false});
libGrid.addEventListener('keydown',e=>{if(!shelfEnabled()||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;const cards=shelfCards();if(!cards.length)return;e.preventDefault();const i=e.key==='Home'?0:e.key==='End'?cards.length-1:Math.max(0,Math.min(cards.length-1,shelfActiveIndex()+(e.key==='ArrowRight'?1:-1)));const card=cards[i];setShelfActive(card,{scroll:true,focus:true,preview:true,group:card.libraryGroup,sheet:card.librarySheet})});
const viewToggle=document.getElementById('coverViewToggle');
viewToggle.onclick=()=>{carouselMode=!carouselMode;try{localStorage.setItem('usefulaf-box-shelf-view',carouselMode?'1':'0')}catch{}renderAtTop()};
const tableShell=document.querySelector('.table-shell');tableShell.before(libView);
const controls=document.getElementById('gameControls');
function libStop(){libMedia.classList.remove('vr-preview-media');previewEpoch++;clearTimeout(previewTimer);clearTimeout(videoTimer);libMedia.replaceChildren();libMediaLabel.textContent='';libCredit.replaceChildren();}
function libProject(slug){if(!libraryGalleryCache.has(slug))libraryGalleryCache.set(slug,fetch('https://api.modrinth.com/v2/project/'+encodeURIComponent(slug),{credentials:'omit',signal:AbortSignal.timeout(7000)}).then(r=>r.ok?r.json():null).catch(()=>null));return libraryGalleryCache.get(slug)}
function libSource(label,url){libMediaLabel.replaceChildren(document.createTextNode(label+' · '));const a=libEl('a','','Original source ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';libMediaLabel.append(a)}
function libVideoPreview(id,url,name,token,auto){if(token!==previewEpoch)return;const frame=libEl('iframe','lib-video');frame.title=name+' video preview';frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay='+(auto?'1':'0')+'&mute=1&playsinline=1&rel=0';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';libMedia.replaceChildren(frame);libSource('Linked video: '+name,url)}
async function libPreview(group,sheet,auto){libStop();const token=previewEpoch;const valid=()=>token===previewEpoch&&!libView.hidden;
 libTitle.textContent=group.title;libInfo.textContent=group.count+' '+(group.count===1?'resource':'resources');libRenderResources(group,sheet);
 if(sheet.name==='VR MODS'&&vrProjectCovers[group.title]){const project=vrProjectCovers[group.title];const frame=libEl('div','lib-cover-frame vr-preview-cover');const cover=vrCoverSlot(group.title);frame.append(cover.slot);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);vrPicture(cover.image,group.title,valid);libSource('Artwork / project: '+project.name,project.artSource||project.source);return;}
 if(carouselMode&&carouselPages.has(sheet.name)){const frame=libEl('div','lib-official-preview');const titles=group.title==='Fallout 3 / Fallout: New Vegas'?['Fallout 3','Fallout: New Vegas']:[group.title];const direct=group.title==='Pokémon Brilliant Diamond / Shining Pearl'?officialDirect[group.title]:null;const covers=direct?direct.map(url=>officialCoverSlot(group.title,[url])):titles.map(t=>officialCoverSlot(t));for(const {slot,image,title,explicit} of covers){frame.append(slot);officialPicture(image,title,valid,explicit)}libMedia.replaceChildren(frame);const media=shelfMedia[group.title];if(media){const render=libEl('img','lib-launchbox-render');render.alt=group.title+' — LaunchBox 3D box';render.referrerPolicy='no-referrer';artworkImage(media.render).then(loaded=>{if(loaded&&valid()){render.src=loaded.src;libMedia.replaceChildren(render)}});const a=libEl('a','','LaunchBox 3D box artwork ↗');a.href=media.render;a.target='_blank';a.rel='noopener noreferrer';libCredit.append(a);libCredit.append(document.createTextNode(' · '));const source=libEl('a','','Artwork database');source.href=media.source;source.target='_blank';source.rel='noopener noreferrer';libCredit.append(source)}return;}
 const rows=group.rows.map(i=>sheet.rows[i]).filter(r=>!isSection(r));const entries=rows.flatMap(row=>libLinks(row).map(url=>({url,name:clean(row[0])||'Resource'})));
 const picture=libEl('img','lib-preview-image');picture.alt='Game artwork for '+group.title;picture.src=makeFallbackBanner(group.title);libMedia.replaceChildren(picture);libPicture(picture,group.title==='Fallout 3 / Fallout: New Vegas'?'Fallout 3':group.title,false,valid,(sheet.name===romLibrary||sheet.name==='CONSOLE MODDING'||group.title==='Super Mario 64'),GAME_BANNERS.coverStrips?.[group.title]&&sheet.name===romLibrary?GAME_BANNERS.coverStrips[group.title]:null).then(()=>{const c=GAME_BANNERS.hardwareCredits?.[group.title];if(valid()&&c&&picture.dataset.source?.startsWith('https://')){const a=libEl('a','',c.author+' · '+c.license);a.href=c.url;a.target='_blank';a.rel='noopener noreferrer';libCredit.replaceChildren(document.createTextNode('Console photo: '),a);}});
 // Actual media from existing project URLs, not scraped from arbitrary third-party HTML.
 const direct=entries.find(e=>libVideo(e.url));if(direct){const id=libVideo(direct.url);const play=libEl('button','lib-play','▶ Play linked video');play.type='button';play.onclick=()=>libVideoPreview(id,direct.url,direct.name,token,true);libMedia.append(play);libSource('Video available: '+direct.name,direct.url);if(auto&&!matchMedia('(prefers-reduced-motion: reduce)').matches)videoTimer=setTimeout(()=>libVideoPreview(id,direct.url,direct.name,token,true),1200);return}
 for(const entry of entries.filter(e=>libModrinth(e.url)).slice(0,3)){const project=await libProject(libModrinth(entry.url));if(!valid())return;const images=(project?.gallery||[]).map(g=>g.url).filter(u=>typeof u==='string'&&u.startsWith('https://cdn.modrinth.com/'));if(!images.length)continue;let index=0;const img=libEl('img','lib-preview-image');img.alt=entry.name+' project screenshot';img.src=images[0];img.onerror=()=>{if(valid()){libMedia.replaceChildren(picture);libMediaLabel.replaceChildren()}};libMedia.replaceChildren(img);libSource('Project gallery: '+entry.name,entry.url);if(images.length>1){const next=libEl('button','lib-play','Next screenshot ›');next.type='button';next.onclick=()=>{index=(index+1)%images.length;img.src=images[index]};libMedia.append(next)}return}
}
function libRenderResources(group,sheet){
 libResources.replaceChildren();libResources.scrollTop=0;
 libResources.append(libEl('h3','','Resources · '+group.count));
 let previous=null;
 for(const ri of group.rows){
  const row=sheet.rows[ri];
  if(isSection(row)){libResources.append(libEl('h4','',clean(row[0])));previous=null;continue}
  const name=clean(row[0]);
  const entry=!name&&previous?previous:libEl('div','lib-resource');
  if(entry!==previous){entry.append(libEl('strong','',name||'Additional resource'));libResources.append(entry)}
  const existing=[...entry.querySelectorAll('a')];
  const urls=[...new Set([...existing.map(a=>a.href),...libLinks(row)])];
  if(urls.length!==existing.length){
   const oldList=entry.querySelector('.resource-link-list');
   if(oldList)oldList.remove();else existing.forEach(a=>a.remove());
   const links=libEl('div','lib-link-group');appendWebsiteLinks(links,urls);
   const previousGroup=entry.querySelector('.lib-link-group');if(previousGroup)previousGroup.replaceWith(links);else entry.querySelector('strong').after(links);
  }
  for(let i=1;i<row.length;i++){
   const value=clean(row[i]);if(!value||websiteLinks(value).length)continue;
   const detail=value.replace(/https?:\/\/[^\s<>"']+/g,'').trim();if(!detail)continue;
   const field=libEl('p','lib-resource-detail');
   const label=sheet.headers?.[i];if(i>=2&&label){field.append(libEl('span','lib-field-label',label+': '))}field.append(document.createTextNode(detail));entry.append(field);
  }
  previous=entry;
 }
}
function libSelect(group,sheet,card){chosenGame=group.title;for(const b of libGrid.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===card));if(libView.classList.contains('is-carousel'))setShelfActive(card,{scroll:true});libPreview(group,sheet,false);if(matchMedia('(max-width: 900px)').matches)libDetail.scrollIntoView({block:'start',behavior:'auto'});}
let libBuilt=null, libObserver=null;
function syncGameLibrary(global){
 const sheet=db.sheets[activeSheet];const eligible=!global&&carouselPages.has(sheet?.name);const sideways=eligible&&carouselMode;const on=!global&&(libraryPages.has(sheet?.name)||sideways);
 viewToggle.disabled=!eligible;viewToggle.setAttribute('aria-pressed',String(carouselMode));viewToggle.querySelector('.view-mode-label').textContent=sideways?'Shelf':libraryPages.has(sheet?.name)&&!global?'Grid':'Table';viewToggle.title=eligible?'Switch between the existing view and 3D shelf-style game boxes':'Shelf view is available in game categories; global search remains a table';
 libView.classList.toggle('is-carousel',sideways);carouselControls.hidden=!sideways;
 libView.hidden=!on;tableShell.hidden=on;if(on)controls.hidden=true;
 const buildKey=sheet.name+':'+sideways;if(on&&libBuilt===buildKey)return;
 // A category change must cancel previous media requests and rebuild the grid.
 clearTimeout(shelfSettle);cancelAnimationFrame(shelfRAF);libStop();libraryEpoch++;libObserver?.disconnect();libObserver=null;libBuilt=null;libGrid.replaceChildren();libResources.replaceChildren();
 if(!on)return;
 libBuilt=buildKey;const epoch=libraryEpoch;const rom=sheet.name===romLibrary||sheet.name==='CONSOLE MODDING';const groups=sideways?carouselGroups(sheet):[...gameGroups(sheet).values()];carouselStatus.textContent=groups.length+' collections · Swipe or use arrows';
 libGrid.scrollTop=0;libGrid.scrollLeft=0;libTitle.textContent=sideways?'Choose a game box':'Choose a collection';libInfo.textContent=sideways?groups.length+' collections · Hover for details, click to center and select':groups.length+' collections · Hover for full details, click to select';chosenGame=null;
 const valid=card=>epoch===libraryEpoch&&!libView.hidden&&card.isConnected;
 const load=card=>{if(sideways&&card.shelfSpine){const src=shelfMedia[card.libraryGroup.title]?.spine;if(src){artworkImage(src).then(img=>{if(img&&valid(card)){const spine=card.shelfSpine;const art=libEl('img','case-spine-art');art.src=img.src;art.alt='';spine.replaceChildren(art)}})}}for(const {image,title,explicit} of card.libraryArtwork){if(sheet.name==='VR MODS'&&vrProjectCovers[title])vrPicture(image,title,()=>valid(card));else if(sideways)officialPicture(image,title,()=>valid(card),explicit);else libPicture(image,title,true,()=>valid(card),rom||title==='Super Mario 64',explicit)}};
 const io=libObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){io.unobserve(e.target);load(e.target)}},{root:libGrid,rootMargin:'250px'}):null;
 let lastSection=null;
 for(const group of groups){
  if(!sideways&&group.section&&group.section!==lastSection){libGrid.append(libEl('div','lib-section-label',group.section));lastSection=group.section;}
  const card=libEl('button','lib-card');card.type='button';card.setAttribute('aria-pressed','false');
  const frame=libEl('div','lib-cover-frame');
  const strip=sideways?(group.title==='Pokémon Brilliant Diamond / Shining Pearl'?officialDirect[group.title]:null):(rom?GAME_BANNERS.coverStrips?.[group.title]:null);
  const vrProject=sheet.name==='VR MODS'?vrProjectCovers[group.title]:null;const slotMaker=vrProject?vrCoverSlot:sideways?officialCoverSlot:libCoverSlot;const covers=strip?.length?strip.map(url=>slotMaker(group.title,[url])):(group.title==='Fallout 3 / Fallout: New Vegas'?['Fallout 3','Fallout: New Vegas']:[group.title]).map(t=>slotMaker(t));
  if(covers.length>1){frame.classList.add('lib-multi-cover');frame.style.setProperty('--cover-count',covers.length)}
  else if(!sideways&&sheet.name==='MODLISTS & TOTAL CONVERSION MODS')frame.classList.add('lib-portrait-fit');
  for(const {slot} of covers)frame.append(slot);
  let displayFrame=frame;
  if(sideways){
   card.classList.add('shelf-case-card');
   const scene=libEl('div','shelf-scene');const cube=libEl('div','shelf-cube');
   frame.classList.add('case-front');cube.append(frame);
   const name=vrProject?.name||group.title;
   const makeFace=(cls,label='')=>{const f=libEl('div','case-face '+cls);f.setAttribute('aria-hidden','true');if(label)f.append(libEl('span','case-face-title',label));cube.append(f);return f};
   const spine=makeFace('case-left',name);card.shelfSpine=spine;
   makeFace('case-right',name);makeFace('case-back',name);makeFace('case-top');makeFace('case-bottom');
   scene.append(cube);displayFrame=scene;
   card.style.setProperty('--case-color',vrProject?.color||'#30343c');
   card.setAttribute('aria-label',group.title+' — '+group.count+' resources');
  }
  if(vrProject){card.classList.add('vr-project-card');frame.style.setProperty('--vr-case-color',vrProject.color);frame.dataset.spine=vrProject.name;}
  card.libraryArtwork=covers;card.libraryGroup=group;card.librarySheet=sheet;if(sideways&&group.section)card.append(libEl('span','lib-carousel-section',group.section));card.append(displayFrame,libEl('span','lib-card-title',group.title),libEl('span','lib-card-count',group.count+' '+(group.count===1?'resource':'resources')));
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(previewTimer);previewTimer=setTimeout(()=>{if(!sideways)libPreview(group,sheet,true)},140)});
  card.addEventListener('pointerleave',()=>{clearTimeout(previewTimer);clearTimeout(videoTimer)});
  card.addEventListener('focus',()=>{clearTimeout(previewTimer);previewTimer=setTimeout(()=>{if(!sideways)libPreview(group,sheet,false)},160)});
  card.addEventListener('blur',()=>clearTimeout(previewTimer));card.onclick=()=>{clearTimeout(previewTimer);if(sideways)setShelfActive(card,{scroll:true,preview:true,group,sheet});else libSelect(group,sheet,card)};
  libGrid.append(card);if(io)io.observe(card);else load(card);
 }
 if(sideways){const initial=shelfCards().find(card=>card.libraryGroup?.title===chosenGame)||shelfCards()[0];if(initial){initial.setAttribute('aria-pressed','true');setShelfActive(initial,{scroll:false,preview:true,group:initial.libraryGroup,sheet});}requestAnimationFrame(shelfPreview);}
}
// app.js initializes before this module.
syncGameLibrary(!!$('searchInput').value.trim());
