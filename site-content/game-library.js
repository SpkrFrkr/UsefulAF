// Both game collection pages use the permanent game-box library.
const libraryPages=new Set(['MODLISTS & TOTAL CONVERSION MODS','ROMHACKS & FREE FAN MADE GAMES','1ST PERSON MODS','CO-OP & MULTIPLAYER MODS','CONSOLE MODDING','VR MODS']);
// VR project names are sourced from their own pages. Local name covers are custom, not official box art.
const vrProjectCovers={
"REFramework":{"cover": "./site-content/assets/library/vr/reframework.jpg", "name": "REFramework", "source": "https://github.com/praydog/REFramework", "color": "#ae2935", "images": [], "credit": "UsefulAF custom multi-game illustration (not official artwork)", "fit": "cover"},
"GZDoomVR":{"cover": "./site-content/assets/library/vr/gzdoomvr.jpg", "name": "GZDoomVR", "source": "https://github.com/hh79/gzdoomvr", "color": "#e16b3c", "images": [], "credit": "UsefulAF custom multi-game illustration (not official artwork)", "fit": "cover"},

  "VR4ALL": {
    "cover": "./site-content/assets/library/vr/vr4all.svg",
    "name": "VR4ALL",
    "source": "https://github.com/vr4all-standalone/vr4all-standalone",
    "color": "#38e4ff",
    "images": [],
    "credit": "UsefulAF project title card (not official artwork)",
    "fit": "cover"
},
"Raicuparta": {
    "cover": "./site-content/assets/library/vr/raicuparta.svg",
    "name": "Raicuparta",
    "source": "https://raicuparta.com/",
    "color": "#a586ff",
    "images": [],
    "credit": "UsefulAF project title card (not official artwork)",
    "fit": "cover"
  },
  "UUVR": {
    "cover": "./site-content/assets/library/vr/uuvr.svg",
    "name": "UUVR",
    "source": "https://github.com/raicuparta/uuvr",
    "color": "#38e4ff",
    "images": [],
    "credit": "UsefulAF project title card (not official artwork)",
    "fit": "cover"
  },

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
    "fit": "cover"
  },
  "UEVR": {
    "cover": "./site-content/assets/library/vr/uevr.svg",
    "name": "UEVR",
    "source": "https://uevr.io/",
    "color": "#a586ff",
    "images": [
      "https://storage.ghost.io/c/2a/2f/2a2f38f0-4b71-407a-9c7e-18a9e2541980/content/images/size/w1200/2024/01/UEVR-feature-1.png"
    ],
    "artSource": "https://www.uploadvr.com/praydogs-uevr-mod/",
    "credit": "Editorial UEVR illustration (UploadVR)",
    "fit": "cover"
  },
  "Team Beef VR": {
    "cover": "./site-content/assets/library/vr/team-beef.svg",
    "name": "Team Beef",
    "source": "https://www.patreon.com/c/teambeef/home",
    "color": "#fa795e",
    "images": [
      "https://pbs.twimg.com/profile_images/1899211149700194304/n9ga2s03_400x400.jpg"
    ],
    "artSource": "https://x.com/TeamBeefVR",
    "credit": "Official team avatar",
    "fit": "cover"
  },
  "Lambda1VR ( Half-Life )": {
    "cover": "./site-content/assets/library/vr/lambda1vr.svg",
    "name": "Lambda1VR",
    "source": "https://www.lambda1vr.com/",
    "color": "#ffa64c",
    "images": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/70/library_600x900.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/70/library_600x900.jpg",
      "https://www.lambda1vr.com/img/banner2.jpg"
    ],
    "artSource": "https://store.steampowered.com/app/70/HalfLife/",
    "credit": "Valve Half-Life base game artwork; Lambda1VR is a separate project.",
    "fit": "cover"
  },
  "Lambda2VR ( Half-Life2 )": {
    "cover": "./site-content/assets/library/vr/lambda2vr.svg",
    "name": "Lambda2VR",
    "source": "https://halflife2vr.com/",
    "color": "#f5bd59",
    "images": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/658920/library_600x900.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/658920/library_600x900_2x.jpg",
      "https://clan.steamstatic.com/images/42865058/c4876490f0f29f425165e4ade5d957770f90684b.png"
    ],
    "artSource": "https://store.steampowered.com/app/658920/HalfLife_2_VR_Mod/",
    "credit": "Project Steam artwork",
    "fit": "cover"
  },
  "QuestCraft ( Minecraft running natively )": {
    "cover": "./site-content/assets/library/vr/questcraft.svg",
    "name": "QuestCraft",
    "source": "https://questcraft.org/",
    "color": "#6ddc98",
    "images": [
      "https://questcraft.org/_next/image?q=75&url=%2Fimage%2Fmc-w-shader.png&w=2048",
      "https://cdn.mos.cms.futurecdn.net/WgY3yQmFBFZ6bsWXLCHk6m.jpg",
      "https://cdn.sidequestvr.com/file/171106/export202201240623549660.png"
    ],
    "artSource": "https://questcraft.org/",
    "credit": "QuestCraft project website screenshot",
    "fit": "cover"
  },
  "R.E.A.L. VR": {
    "cover": "./site-content/assets/library/vr/real-vr.svg",
    "name": "R.E.A.L. VR",
    "source": "https://www.patreon.com/c/realvr/home",
    "color": "#f18cce",
    "images": [
      "https://pbs.twimg.com/profile_banners/955584274463363072/1657312270/1500x500"
    ],
    "artSource": "https://x.com/LukeRoss_00",
    "credit": "Creator profile banner",
    "fit": "cover"
  },
  "ViveCraft ( Minecraft )": {
    "cover": "./site-content/assets/library/vr/vivecraft.svg",
    "name": "Vivecraft",
    "source": "https://www.vivecraft.org/",
    "color": "#5bb1ff",
    "images": [
      "https://www.minecraft.net/content/dam/minecraftnet/franchise/experiments/1346877/Bento_Slot-1_Vanilla_1920x1080.jpg",
      "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/OV_PMP_GameModeCarousel_Art_Slide3_Desktop1.png?v=1720768804191",
      "https://i0.wp.com/www.vivecraft.org/wp-content/uploads/2016/07/vivecraft-logo-1.png?fit=512%2C512"
    ],
    "artSource": "https://www.minecraft.net/",
    "credit": "Minecraft base-game key artwork; Vivecraft is a separate project.",
    "fit": "cover"
  },
  "OFXR-Bridge": {
    "cover": "./site-content/assets/library/vr/ofxr-bridge.svg",
    "name": "OFXR-Bridge",
    "source": "https://github.com/tig3rmast3r/OFXR-Bridge",
    "color": "#38e4ff",
    "images": [],
    "credit": "UsefulAF project title card (not official artwork)",
    "fit": "cover"
  },
  "Neural-VR": {
    "cover": "./site-content/assets/library/vr/neural-vr.svg",
    "name": "Neural-VR",
    "source": "https://github.com/BerZerker96/Neural-VR",
    "color": "#bf8aff",
    "images": [],
    "credit": "UsefulAF project title card (not official artwork)",
    "fit": "cover"
  },
  "VorpX": {
    "cover": "./site-content/assets/library/vr/vorpx.svg",
    "name": "VorpX",
    "source": "https://www.vorpx.com/",
    "color": "#38e4ff",
    "images": [
      "https://www.vorpx.com/wp-content/uploads/2023/08/slider2023-2-1024x380.jpg"
    ],
    "credit": "Official vorpX promotional banner",
    "fit": "cover",
    "artSource": "https://www.vorpx.com/"
  },
  "PCVR": {
    "cover": "./site-content/assets/library/vr/pcvr.svg",
    "name": "PCVR",
    "source": "https://github.com/Mr-Nlce/PCVR-Mods-Installer-Hub",
    "color": "#a586ff",
    "images": [],
    "credit": "UsefulAF project title card (not official artwork)",
    "fit": "cover"
  }
};
function vrCoverSlot(title){const project=vrProjectCovers[title];const result=libCoverSlot(title);result.slot.classList.add('vr-project-cover');result.image.src=project.cover;result.image.dataset.ready='true';result.image.dataset.source=project.cover;result.image.alt=project.name+' project cover';return result;}
// Fit original project images into portrait cases at runtime. The local title cover
// is retained until a remote image has actually loaded; never stretch the logo.
const vrOfficialArtCache=new Map();
function vrPicture(img,title,valid){const project=vrProjectCovers[title];if(!project||!valid())return;
 if(!vrOfficialArtCache.has(title)){vrOfficialArtCache.set(title,(async()=>{for(const url of project.images){const image=await artworkImage(url);if(image)return {url:image.src,ratio:image.naturalWidth/image.naturalHeight};}return null;})());}
 vrOfficialArtCache.get(title).then(result=>{if(!result||!valid())return;const slot=img.closest('.vr-project-cover');if(!slot)return;
  img.src=result.url;img.dataset.source=result.url;img.dataset.ready='true';slot.classList.add('vr-sourced-art');slot.classList.toggle('vr-native-portrait',result.ratio<=.8);slot.style.setProperty('--vr-backdrop','url('+JSON.stringify(result.url)+')');slot.dataset.projectName=project.name;slot.style.setProperty('--vr-project-color',project.color||'#15171e');
  img.addEventListener('error',()=>{if(!valid())return;slot.classList.remove('vr-sourced-art','vr-native-portrait');img.src=project.cover;img.dataset.source=project.cover;},{once:true});
 });
}
const vrGameTitles=new Set(["Call of Duty: Modern Warfare 2", "Elden Ring", "Zelda: Breath of the Wild", "SOMA", "Doom Eternal", "Alien: Isolation", "Doom (2016)", "Resident Evil 7: Biohazard", "Spider-Man Remastered", "F.E.A.R.", "Max Payne 2", "Outer Wilds", "Portal 2", "Subnautica", "Far Cry", "Far Cry 2", "Far Cry 5", "Cyberpunk 2077", "Metro 2033", "Metro Exodus", "Helldivers 2", "Black Mesa", "Dying Light", "Grand Theft Auto V", "Halo: Combat Evolved", "The Witcher 3", "Mirror's Edge", "Gears of War: E-Day", "Dishonored", "Metal Gear Solid V: The Phantom Pain", "Bioshock Remastered", "Earth Defense Force 6", "Virtua Cop 2", "Star Wars: Episode 1 Racer", "S.T.A.L.K.E.R. Anomaly", "Sons of the Forest", "Resident Evil 9: Requiem", "Resident Evil 4", "Resident Evil 3", "Resident Evil 2", "R.E.P.O.", "Ready or Not", "Raft", "My Friendly Neighborhood", "Mass Effect Legendary Edition Trilogy", "Left 4 Dead 2", "Hytale", "Half Life", "Grand Theft Auto: Vice City", "F.E.A.R. 2: Project Origin", "Escape From Tarkov", "Call of Duty: World at War", "Call of Duty 4: Modern Warfare", "Bioshock Remastered Trilogy", "7 Days to Die"]);
function vrGameArtwork(title){if(GAME_BANNERS.vrGameArt?.[title])return GAME_BANNERS.vrGameArt[title];return title==='Halo: Combat Evolved'?GAME_BANNERS.pcKeyArt[title]:[...new Set([...pcArtworkUrls(title,true),...(GAME_BANNERS.portraitArtwork?.[title]||[])])];}
const vrDualTitles=['Big Walk','Titanfall 2'];
const vrDualCollections={'CircuitLordVR':vrDualTitles,'VRMod':['Forza Horizon 5','Forza Horizon 6']};
const vrForzaCustomArt={'Forza Horizon 5':'./site-content/assets/library/vr/forza-horizon-5-vrmod.svg','Forza Horizon 6':'./site-content/assets/library/vr/forza-horizon-6-vrmod.svg'};
function vrDualCover(frame,collection='CircuitLordVR'){frame.classList.add('lib-multi-cover','vr-dual-cover');frame.style.setProperty('--cover-count',2);return vrDualCollections[collection].map(title=>{const sources=collection==='VRMod'&&vrForzaCustomArt[title]?[vrForzaCustomArt[title]]:pcArtworkUrls(title,false);const cover=libCoverSlot(title,sources);cover.slot.querySelector('.lib-cover-placeholder').textContent=title;cover.slot.append(libEl('span','vr-dual-name',title));if(collection==='VRMod'){cover.image.alt=title+' custom artwork';}frame.append(cover.slot);return cover;});}
const romLibrary='ROMHACKS & FREE FAN MADE GAMES';
let libraryEpoch=0, previewEpoch=0, previewTimer, videoTimer, chosenGame=null, displayedGame=null;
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
 const vrFallback=explicit&&GAME_BANNERS.vrGameFallbacks?.[title];
 if(vrFallback&&valid()){img.src=vrFallback;img.dataset.ready="true";img.dataset.source=vrFallback;}
 const normalize=portrait&&img.closest('.lib-portrait-fit')!==null;
 const local=sources.find(u=>u.startsWith('./site-content/assets/library/'));
 if(local&&valid()){img.src=local;img.dataset.ready='true';img.dataset.source=local;}
 const ratio=image=>image.naturalWidth/image.naturalHeight;
 const isTall=image=>ratio(image)<=0.85;
 function apply(first){if(vrFallback&&GAME_BANNERS.vrGameArt?.[title]&&ratio(first)>.85)img.style.objectFit='contain';img.src=first.src;img.dataset.ready='true';img.dataset.shape=isTall(first)?'portrait':ratio(first)>1?'wide':'square';img.dataset.source=first.src;}
 let backup=null;
 for(let i=0;i<sources.length;i+=3){
  const result=await Promise.all(sources.slice(i,i+3).map(artworkImage));if(!valid())return;
  if(!normalize){const first=result.find(Boolean);if(first){apply(first);return}continue}
  const tall=result.find(image=>image&&isTall(image));if(tall){apply(tall);return}
  const first=result.find(Boolean);if(first&&!backup){backup=first;apply(first)}
 }
 if(backup)return;
 if(rom&&!explicit&&valid()){const url=await coverBackup(title);if(!valid())return;if(url){const image=await artworkImage(url);if(!valid())return;if(image){apply(image);return}}}
 if(valid()&&!local&&!vrFallback)img.dataset.ready='false';
}
// ROMhacks: retry original cover sources without depending on a Wikipedia API request.
function romMirror(url){
 const match=url.match(/^https:\/\/raw\.githubusercontent\.com\/libretro-thumbnails\/([^/]+)\/master\/(.+)$/);
 return match?'https://thumbnails.libretro.com/'+match[1]+'/'+match[2]:null;
}
function romCoverUrls(title,explicit=null){
 const urls=explicit||[...(GAME_BANNERS.romArtwork?.[title]||[]),...(GAME_BANNERS.portraitArtwork?.[title]||[]),...libArtworkUrls(title,true,true)];
 return [...new Set(urls.flatMap(url=>[url,romMirror(url)]).filter(Boolean))];
}
const romTitledCovers=new Set(["YARG","OpenTOMB ( Tomb Raider 1-5 )"]);
const romArtCache=new Map();
// Run independent hosts concurrently. A slow/broken host must not block a working image.
async function firstRomArtwork(urls){
 if(!urls.length)return null;
 return new Promise(resolve=>{let remaining=urls.length, settled=false;
  for(const url of urls)artworkImage(url).then(im=>{if(settled)return;if(im){settled=true;resolve(im.src);return}if(!--remaining){settled=true;resolve(null)}}).catch(()=>{if(!settled&&!--remaining){settled=true;resolve(null)}});
 });
}
async function loadRomImage(image,title,valid,explicit=null){
 const urls=romCoverUrls(title,explicit);const key=title+'|'+urls.join('|');
 if(!explicit&&GAME_BANNERS.localFallbacks?.[title]&&valid()){
  image.src=GAME_BANNERS.localFallbacks[title];image.dataset.ready='true';image.dataset.source=image.src;
 }
 let job=romArtCache.get(key);
 if(!job){job=(async()=>{
  // Try the curated sources first, including independent mirrors, before generic lookups.
  const preferred=explicit?urls:romCoverUrls(title,GAME_BANNERS.romArtwork?.[title]||GAME_BANNERS.portraitArtwork?.[title]||[]);
  let url=await firstRomArtwork(preferred);
  if(!url&&!romTitledCovers.has(title))url=await firstRomArtwork(urls.filter(u=>!preferred.includes(u)));
  if(!url&&!explicit&&!romTitledCovers.has(title)){const backup=await coverBackup(title);if(backup)url=await firstRomArtwork([backup]);}
  return url;
 })();romArtCache.set(key,job);job.then(url=>{if(!url)romArtCache.delete(key)});}
 const url=await job;if(!valid())return false;
 if(url){image.src=url;image.dataset.source=url;image.dataset.ready='true';image.style.objectPosition=GAME_BANNERS.romCropPositions?.[title]||'center';return true;}
 if(!explicit&&GAME_BANNERS.localFallbacks?.[title])return true;
 image.dataset.ready='false';return false;
}
async function loadRomCollection(frame,covers,title,valid){
 const results=await Promise.all(covers.map(({image,title,explicit})=>loadRomImage(image,title,valid,explicit)));
 if(!valid())return;
 // Keep successful edition art even when another edition is missing.
 if(results.some(Boolean)){for(let i=0;i<results.length;i++)if(!results[i])covers[i].slot.remove();frame.style.setProperty('--cover-count',results.filter(Boolean).length);return;}
 const local=GAME_BANNERS.localFallbacks?.[title];
 if(local){const image=libEl('img','lib-cover');image.alt=title+' backup title card';image.src=local;image.dataset.ready='true';image.dataset.source=local;frame.classList.remove('lib-multi-cover');frame.replaceChildren(image);frame.classList.add('rom-local-backup');}
}
function libCoverSlot(title,explicit=null){const slot=libEl('div','lib-cover-slot');if(title==='Bloodborne')slot.classList.add('lib-normalized-portrait');if(GAME_BANNERS.hardwareArtwork?.[title])slot.classList.add('lib-hardware-cover');if(romTitledCovers.has(title)){slot.classList.add(title==='YARG'?'rom-yarg-title':'rom-opentomb-title');} const image=libEl('img','lib-cover');image.alt='';image.referrerPolicy='no-referrer';image.dataset.ready='pending';const fallback=(GAME_BANNERS.libraryIcons?.[title]||GAME_BANNERS.hardwareArtwork?.[title]||[]).find(u=>u.startsWith('./site-content/assets/library/'));if(fallback&&!explicit){image.src=fallback;image.dataset.ready='true';image.dataset.source=fallback;}slot.append(libEl('span','lib-cover-placeholder','ARTWORK UNAVAILABLE'),image);return {slot,image,title,explicit}}
const libView=libEl('section','game-library');libView.hidden=true;libView.setAttribute('aria-label','Game box library');
const libGrid=libEl('div','lib-grid');const libDetail=libEl('aside','lib-detail');libDetail.setAttribute('aria-label','Game preview');
const libTitle=libEl('h2','lib-title','Choose a collection');const libInfo=libEl('p','lib-info','Hover or focus a box to see all resources. Click to select.');
const libMedia=libEl('div','lib-media');const libMediaLabel=libEl('p','lib-media-label');const libResources=libEl('div','lib-resources');
libDetail.append(libTitle,libInfo,libMedia,libMediaLabel,libResources);libView.append(libGrid,libDetail);
const tableShell=document.querySelector('.table-shell');tableShell.before(libView);
const controls=document.getElementById('gameControls');
libDetail.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||libView.hidden)return;const sheet=db.sheets[activeSheet];if(sheet?.name===libBuilt)libRestoreSelection(sheet,libGrid.querySelectorAll('.lib-card').length)});
function libStop(){libMedia.classList.remove('vr-preview-media');previewEpoch++;clearTimeout(previewTimer);clearTimeout(videoTimer);libMedia.replaceChildren();libMediaLabel.textContent='';}
function libProject(slug){if(!libraryGalleryCache.has(slug))libraryGalleryCache.set(slug,fetch('https://api.modrinth.com/v2/project/'+encodeURIComponent(slug),{credentials:'omit',signal:AbortSignal.timeout(7000)}).then(r=>r.ok?r.json():null).catch(()=>null));return libraryGalleryCache.get(slug)}
function libSource(label,url){libMediaLabel.replaceChildren(document.createTextNode(label+' · '));const a=libEl('a','',url);a.href=url;a.target='_blank';a.rel='noopener noreferrer';libMediaLabel.append(a)}
function libVideoPreview(id,url,name,token,auto){if(token!==previewEpoch)return;const frame=libEl('iframe','lib-video');frame.title=name+' video preview';frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay='+(auto?'1':'0')+'&mute=1&playsinline=1&rel=0';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';libMedia.replaceChildren(frame);libSource('Linked video: '+name,url)}
async function libPreview(group,sheet,auto){libStop();displayedGame=group;const token=previewEpoch;const valid=()=>token===previewEpoch&&!libView.hidden;
 libTitle.textContent=group.title;libInfo.classList.add('is-resource-count');libInfo.textContent=group.count+' '+(group.count===1?'resource':'resources');libRenderResources(group,sheet);
 if(sheet.name==='VR MODS'&&Object.hasOwn(vrDualCollections,group.title)){const frame=libEl('div','lib-cover-frame vr-preview-cover');const covers=vrDualCover(frame,group.title);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);for(const {image,title,explicit} of covers)libPicture(image,title,false,valid,false,explicit);return;}
 if(sheet.name==='VR MODS'&&vrProjectCovers[group.title]){const project=vrProjectCovers[group.title];const frame=libEl('div','lib-cover-frame vr-preview-cover');const cover=vrCoverSlot(group.title);frame.append(cover.slot);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);vrPicture(cover.image,group.title,valid);return;}
 if(sheet.name==='VR MODS'&&vrGameTitles.has(group.title)){const frame=libEl('div','lib-cover-frame lib-portrait-fit vr-preview-cover');const cover=libCoverSlot(group.title);frame.append(cover.slot);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);libPicture(cover.image,group.title,true,valid,false,vrGameArtwork(group.title));return;}
 if(sheet.name==='VR MODS'&&group.section==='RESOURCES'){return;}
 const rows=group.rows.map(i=>sheet.rows[i]).filter(r=>!isSection(r));const entries=rows.flatMap(row=>libLinks(row).map(url=>({url,name:clean(row[0])||'Resource'})));
 if(sheet.name===romLibrary&&romTitledCovers.has(group.title)){const frame=libEl('div','lib-cover-frame rom-cover-fit vr-preview-cover');const cover=libCoverSlot(group.title);frame.append(cover.slot);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);loadRomImage(cover.image,group.title,valid);return;}
 const picture=libEl('img','lib-preview-image');picture.alt='Game artwork for '+group.title;picture.src=makeFallbackBanner(group.title);libMedia.replaceChildren(picture);if(sheet.name===romLibrary){loadRomImage(picture,group.title,valid,GAME_BANNERS.coverStrips?.[group.title]||null).then(ok=>{if(!ok&&valid()&&GAME_BANNERS.localFallbacks?.[group.title])picture.src=GAME_BANNERS.localFallbacks[group.title]});}else libPicture(picture,group.title==='Fallout 3 / Fallout: New Vegas'?'Fallout 3':group.title,false,valid,(sheet.name===romLibrary||sheet.name==='CONSOLE MODDING'||group.title==='Super Mario 64'),GAME_BANNERS.coverStrips?.[group.title]&&sheet.name===romLibrary?GAME_BANNERS.coverStrips[group.title]:null);
 // Actual media from existing project URLs, not scraped from arbitrary third-party HTML.
 const direct=entries.find(e=>libVideo(e.url));if(direct){const id=libVideo(direct.url);const play=libEl('button','lib-play','▶ Play linked video');play.type='button';play.onclick=()=>libVideoPreview(id,direct.url,direct.name,token,true);libMedia.append(play);libSource('Video available: '+direct.name,direct.url);if(auto&&!matchMedia('(prefers-reduced-motion: reduce)').matches)videoTimer=setTimeout(()=>libVideoPreview(id,direct.url,direct.name,token,true),1200);return}
 for(const entry of entries.filter(e=>libModrinth(e.url)).slice(0,3)){const project=await libProject(libModrinth(entry.url));if(!valid())return;const images=(project?.gallery||[]).map(g=>g.url).filter(u=>typeof u==='string'&&u.startsWith('https://cdn.modrinth.com/'));if(!images.length)continue;let index=0;const img=libEl('img','lib-preview-image');img.alt=entry.name+' project screenshot';img.src=images[0];img.onerror=()=>{if(valid()){libMedia.replaceChildren(picture);libMediaLabel.replaceChildren()}};libMedia.replaceChildren(img);if(images.length>1){const next=libEl('button','lib-play','Next screenshot ›');next.type='button';next.onclick=()=>{index=(index+1)%images.length;img.src=images[index]};libMedia.append(next)}return}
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
// Hover/focus is transient; only a click (or keyboard activation) pins a collection.
function libRestoreSelection(sheet,groupCount){
 clearTimeout(previewTimer);clearTimeout(videoTimer);
 if(libView.hidden||libBuilt!==sheet.name)return;
 if(displayedGame===chosenGame)return;
 if(chosenGame){libPreview(chosenGame,sheet,false);return;}
 libStop();displayedGame=null;libResources.replaceChildren();
 libTitle.textContent='Choose a collection';libInfo.classList.remove('is-resource-count');libInfo.textContent=groupCount+' collections · Hover for full details, click to select';
}
function libSelect(group,sheet,card){chosenGame=group;for(const b of libGrid.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b===card));libPreview(group,sheet,false);if(matchMedia('(max-width: 900px)').matches)libDetail.scrollIntoView({block:'start',behavior:'auto'});}
let libBuilt=null, libObserver=null;
const vrTop=libEl('div','hb-top vr-library-top');vrTop.hidden=true;libView.prepend(vrTop);
let vrCategory='MULTI-GAME',vrQuery='',vrSort='name',vrSpecialty='';
const vrTags=[['Motion controls',/motion.control|6dof|hand.track|tracked controller/i],['OpenXR',/openxr/i],['Frameworks / injectors',/framework|injector|conversion library/i],['Standalone VR',/standalone|natively|headset/i],['Directories / guides',/directory|database|guides|mod manager|library/i]];
function vrGroupText(group,sheet){return [group.title, ...group.rows.flatMap(i=>sheet.rows[i])].join(' ');}

function syncGameLibrary(global){
 const sheet=db.sheets[activeSheet];const on=!global&&libraryPages.has(sheet?.name);
 libView.hidden=!on;tableShell.hidden=on;if(on)controls.hidden=true;
 if(on&&libBuilt===sheet.name)return;
 if(sheet?.name!=='VR MODS'||!on){vrTop.hidden=true;libView.classList.remove('vr-category-library');libGrid.classList.remove('vr-resource-list');vrCategory='MULTI-GAME';vrQuery=vrSpecialty='';vrSort='name';}
 // A category change must cancel previous media requests and rebuild the grid.
 libStop();libraryEpoch++;libObserver?.disconnect();libObserver=null;libBuilt=null;chosenGame=null;displayedGame=null;libGrid.replaceChildren();libResources.replaceChildren();
 if(!on)return;
 libBuilt=sheet.name;const epoch=libraryEpoch;const rom=sheet.name===romLibrary||sheet.name==='CONSOLE MODDING';const allGroups=[...gameGroups(sheet).values()];let groups=allGroups;
 if(sheet.name==='VR MODS'){
  vrTop.hidden=false;libView.classList.add('vr-category-library');
  vrTop.replaceChildren(libEl('h2','','VR MODS'));const cats=libEl('div','hb-categories');cats.setAttribute('aria-label','Resource categories');
  const toolbar=libEl('div','hb-toolbar');const search=libEl('input','hb-search');search.type='search';search.placeholder='Search selected category…';search.setAttribute('aria-label','Search selected category');search.value=vrQuery;
  const tags=libEl('select');tags.setAttribute('aria-label','Filter by specialty');tags.append(new Option('All specialties',''));for(const [label] of vrTags)tags.append(new Option(label,label));tags.value=vrSpecialty;
  const sort=libEl('select');sort.setAttribute('aria-label','Sort resources');sort.append(new Option('Name A–Z','name'),new Option('Name Z–A','reverse'));sort.value=vrSort;
  const reset=libEl('button','hb-reset','Reset');reset.type='button';
  const redraw=()=>{libBuilt=null;syncGameLibrary(false)};
  for(const category of ['MULTI-GAME','GAME SPECIFIC','RESOURCES']){const btn=libEl('button','hb-category');btn.type='button';btn.setAttribute('aria-pressed',String(category===vrCategory));btn.append(libEl('span','',category),libEl('span','hb-count',String(allGroups.filter(g=>g.section===category).length)));btn.onclick=()=>{vrCategory=category;vrQuery=vrSpecialty='';redraw()};cats.append(btn);}
  // Keep focus and caret when the grid is rebuilt during typing.
  search.oninput=()=>{vrQuery=search.value;const pos=search.selectionStart;redraw();const input=vrTop.querySelector('input');input.focus();input.setSelectionRange(pos,pos);};
  tags.onchange=()=>{vrSpecialty=tags.value;redraw()};sort.onchange=()=>{vrSort=sort.value;redraw()};reset.onclick=()=>{vrCategory='MULTI-GAME';vrQuery=vrSpecialty='';vrSort='name';redraw()};
  toolbar.append(search,tags,sort,reset);vrTop.append(cats,toolbar);
  const pattern=vrTags.find(([label])=>label===vrSpecialty)?.[1];groups=allGroups.filter(g=>g.section===vrCategory&&vrGroupText(g,sheet).toLowerCase().includes(vrQuery.trim().toLowerCase())&&(!pattern||pattern.test(vrGroupText(g,sheet))));groups.sort((a,b)=>(vrSort==='reverse'?-1:1)*a.title.localeCompare(b.title,'en',{numeric:true,sensitivity:'base'}));
  libGrid.classList.toggle('vr-resource-list',vrCategory==='RESOURCES');
 }
 libGrid.scrollTop=0;libGrid.scrollLeft=0;libTitle.textContent='Choose a collection';libInfo.classList.remove('is-resource-count');libInfo.textContent=groups.length+' collections · Hover for full details, click to select';chosenGame=null;
 const valid=card=>epoch===libraryEpoch&&!libView.hidden&&card.isConnected;
 const load=card=>{if(sheet.name===romLibrary){loadRomCollection(card.querySelector('.lib-cover-frame'),card.libraryArtwork,card.querySelector('.lib-card-title').textContent,()=>valid(card));return;}for(const {image,title,explicit} of card.libraryArtwork){if(sheet.name==='VR MODS'&&vrProjectCovers[title])vrPicture(image,title,()=>valid(card));else libPicture(image,title,true,()=>valid(card),rom||title==='Super Mario 64',sheet.name==='VR MODS'&&vrGameTitles.has(title)?vrGameArtwork(title):explicit)}};
 const io=libObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){io.unobserve(e.target);load(e.target)}},{root:libGrid,rootMargin:'250px'}):null;
 let lastSection=null;
 if(sheet.name==='VR MODS'&&vrCategory==='RESOURCES'){
  const table=libEl('table','hb-table');const head=libEl('thead');const hr=libEl('tr');hr.append(libEl('th','','Resource'),libEl('th','','Details'));head.append(hr);const body=libEl('tbody');table.append(head,body);libGrid.append(table);
  for(const group of groups){const tr=libEl('tr');const td=libEl('td','hb-store');const btn=libEl('button','hb-store-button',group.title);btn.type='button';btn.setAttribute('aria-pressed','false');td.append(btn);const detail=group.rows.map(i=>sheet.rows[i].slice(2).join(' ')).filter(Boolean).join(' · ');tr.append(td,libEl('td','hb-specialty',detail));body.append(tr);
   const choose=()=>{clearTimeout(previewTimer);chosenGame=group;for(const b of body.querySelectorAll('button')){b.setAttribute('aria-pressed',String(b===btn));b.closest('tr').classList.toggle('hb-selected',b===btn)}libPreview(group,sheet,false);};btn.onclick=choose;tr.onpointerenter=e=>{if(e.pointerType!=='touch'){clearTimeout(previewTimer);previewTimer=setTimeout(()=>libPreview(group,sheet,false),150)}};tr.onpointerleave=()=>libRestoreSelection(sheet,groups.length);btn.onfocus=()=>{if(btn.matches(':focus-visible'))libPreview(group,sheet,false)};btn.onblur=()=>libRestoreSelection(sheet,groups.length);if(group===groups[0])choose();
  }if(!groups.length)libGrid.append(libEl('p','hb-muted','No matching resources. Try a different filter.'));return;
 }
 if(!groups.length)libGrid.append(libEl('p','hb-muted','No matching resources. Try a different filter.'));
 for(const group of groups){
  if(sheet.name!=='VR MODS'&&group.section&&group.section!==lastSection){libGrid.append(libEl('div','lib-section-label',group.section));lastSection=group.section;}
  const card=libEl('button','lib-card');card.type='button';card.setAttribute('aria-pressed','false');
  const frame=libEl('div','lib-cover-frame');
  if(sheet.name===romLibrary)frame.classList.add('rom-cover-fit');
  const strip=rom?GAME_BANNERS.coverStrips?.[group.title]:null;
  const vrProject=sheet.name==='VR MODS'?vrProjectCovers[group.title]:null;const slotMaker=vrProject?vrCoverSlot:libCoverSlot;
  const covers=sheet.name==='VR MODS'&&Object.hasOwn(vrDualCollections,group.title)?vrDualCover(frame,group.title):strip?.length?strip.map(url=>slotMaker(group.title,[url])):(group.title==='Fallout 3 / Fallout: New Vegas'?['Fallout 3','Fallout: New Vegas']:[group.title]).map(t=>slotMaker(t));
  if(covers.length>1){frame.classList.add('lib-multi-cover');frame.style.setProperty('--cover-count',covers.length)}
  else if(sheet.name==='MODLISTS & TOTAL CONVERSION MODS'||(sheet.name==='VR MODS'&&vrGameTitles.has(group.title)))frame.classList.add('lib-portrait-fit');
  for(const {slot} of covers)frame.append(slot);
  if(vrProject)card.classList.add('vr-project-card');
  card.libraryArtwork=covers;card.append(frame,libEl('span','lib-card-title',group.title),libEl('span','lib-card-count',group.count+' '+(group.count===1?'resource':'resources')));
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(previewTimer);if(displayedGame!==group)previewTimer=setTimeout(()=>{if(valid(card)&&card.matches(':hover'))libPreview(group,sheet,true)},150)});
  card.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')libRestoreSelection(sheet,groups.length)});
  card.addEventListener('focus',()=>{if(!card.matches(':focus-visible'))return;clearTimeout(previewTimer);if(displayedGame!==group)previewTimer=setTimeout(()=>{if(valid(card)&&document.activeElement===card)libPreview(group,sheet,false)},180)});
  card.addEventListener('blur',()=>{if(!card.matches(':hover'))libRestoreSelection(sheet,groups.length)});card.onclick=()=>{clearTimeout(previewTimer);libSelect(group,sheet,card)};
  libGrid.append(card);if(io)io.observe(card);else load(card);if(sheet.name==='VR MODS'&&group===groups[0]){chosenGame=group;card.setAttribute('aria-pressed','true');libPreview(group,sheet,false)}
 }
}
// app.js initializes before this module.
syncGameLibrary(!!$('searchInput').value.trim());
