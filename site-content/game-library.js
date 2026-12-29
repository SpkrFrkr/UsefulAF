// Both game collection pages use the permanent game-box library.
const libraryPages=new Set(['MODLISTS & TOTAL CONVERSION MODS','FAN GAMES & ROMHACKS','1ST PERSON MODS','CO-OP & MULTIPLAYER MODS','CONSOLE MODDING','VR MODS','PASSTHROUGH / BRIDGE MODS']);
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
const vrGameTitles=new Set(["Gears of War: Reloaded","Crimson Desert","Project Zomboid","Red Dead Redemption (2024)","Red Dead Redemption 2","Warhammer 40,000: Space Marine 2","Cloudpunk","Dead Space Remake (2023)","Dragon Ball: Sparking! ZERO","Ghost of Tsushima","Star Wars: Republic Commando","Kingdom Come: Deliverance","Kingdom Come: Deliverance II","Call of Duty: Modern Warfare 2", "Elden Ring", "The Legend of Zelda: Breath of the Wild","Minecraft","Firewatch","The Legend of Zelda: Ocarina of Time","The Legend of Zelda: The Wind Waker","The Legend of Zelda: Twilight Princess","Subnautica: Below Zero","The Stanley Parable", "SOMA", "Doom Eternal", "Alien: Isolation", "Doom (2016)", "Resident Evil 7: Biohazard", "Spider-Man Remastered", "F.E.A.R.", "Max Payne 2", "Outer Wilds", "Portal 2", "Subnautica", "Far Cry", "Far Cry 2", "Far Cry 5", "Cyberpunk 2077", "Metro 2033", "Metro Exodus", "Helldivers 2", "Black Mesa", "Dying Light", "Grand Theft Auto V", "Halo: Combat Evolved", "The Witcher 3", "Mirror's Edge", "Gears of War: E-Day", "Dishonored", "Metal Gear Solid V: The Phantom Pain", "Bioshock Remastered", "Earth Defense Force 6", "Virtua Cop 2", "Star Wars: Episode 1 Racer", "S.T.A.L.K.E.R. Anomaly", "Sons of the Forest", "Resident Evil 9: Requiem", "Resident Evil 4", "Resident Evil 3", "Resident Evil 2", "R.E.P.O.", "Ready or Not", "Raft", "My Friendly Neighborhood", "Mass Effect Legendary Edition Trilogy", "Left 4 Dead 2", "Hytale", "Half Life", "Grand Theft Auto: Vice City", "F.E.A.R. 2: Project Origin", "Escape From Tarkov", "Call of Duty: World at War", "Call of Duty 4: Modern Warfare", "Bioshock Remastered Trilogy", "7 Days to Die", "Valheim", "Crysis (2007)", "Ghost Recon: Wildlands", "Mount & Blade II: Bannerlord", "Lethal Company", "Deep Rock Galactic", "Risk of Rain 2", "ULTRAKILL", "GTFO", "Garry's Mod", "PEAK", "Content Warning", "Scrap Mechanic", "Slime Rancher", "Gunfire Reborn", "Alan Wake", "Amnesia: The Dark Descent", "Detroit: Become Human", "Outlast", "Penumbra: Overture", "Dark Souls III", "Doom 3: BFG Edition", "The Elder Scrolls III: Morrowind", "Quake", "Fallout: New Vegas","Battlefield 3","Black","Dead Space 2","Dirt Town","Grand Theft Auto: San Andreas Definitive Edition","Mario Kart Wii","Metal Gear Solid 4: Guns of the Patriots","Queen's Domain","Resonance: A Plague's Tale","Star Wars: Galactic Racer"]);
function vrGameArtwork(title){if(GAME_BANNERS.vrGameArt?.[title])return GAME_BANNERS.vrGameArt[title];return title==='Halo: Combat Evolved'?GAME_BANNERS.pcKeyArt[title]:[...new Set([...pcArtworkUrls(title,true),...(GAME_BANNERS.portraitArtwork?.[title]||[])])];}
const vrDualTitles=['Big Walk','Titanfall 2'];
const vrDualCollections={'CircuitLordVR':vrDualTitles,'VRMod':['Forza Horizon 5','Forza Horizon 6']};
const vrForzaCustomArt={'Forza Horizon 5':'./site-content/assets/library/vr/forza-horizon-5-vrmod.svg','Forza Horizon 6':'./site-content/assets/library/vr/forza-horizon-6-vrmod.svg'};
function vrDualCover(frame,collection='CircuitLordVR'){frame.classList.add('lib-multi-cover','vr-dual-cover');frame.style.setProperty('--cover-count',2);return vrDualCollections[collection].map(title=>{const sources=collection==='VRMod'&&vrForzaCustomArt[title]?[vrForzaCustomArt[title]]:pcArtworkUrls(title,false);const cover=libCoverSlot(title,sources);cover.slot.querySelector('.lib-cover-placeholder').textContent=title;cover.slot.append(libEl('span','vr-dual-name',title));if(collection==='VRMod'){cover.image.alt=title+' custom artwork';}frame.append(cover.slot);return cover;});}

const bridgeLibrary='PASSTHROUGH / BRIDGE MODS';
const bridgePairs={"Cyberpunk 2077 × Minecraft":["Cyberpunk 2077","Minecraft"],"Doom / Doom II × Minecraft":["Doom / Doom II","Minecraft"],"Elden Ring × Minecraft":["Elden Ring","Minecraft"],"Fallout 4 × Minecraft":["Fallout 4","Minecraft"],"Fallout: New Vegas × Minecraft":["Fallout: New Vegas","Minecraft"],"FNAF: Security Breach × Minecraft":["FNAF: Security Breach","Minecraft"],"Garry's Mod × Minecraft":["Garry's Mod","Minecraft"],"Gorilla Tag × Minecraft":["Gorilla Tag","Minecraft"],"GTA IV × Minecraft":["GTA IV","Minecraft"],"GTA V × Minecraft":["GTA V","Minecraft"],"GTA: San Andreas × Minecraft":["GTA: San Andreas","Minecraft"],"Half Sword × Minecraft":["Half Sword","Minecraft"],"Half-Life 2 × Minecraft":["Half-Life 2","Minecraft"],"Left 4 Dead 2 × Minecraft":["Left 4 Dead 2","Minecraft"],"Lethal Company × Minecraft":["Lethal Company","Minecraft"],"Mount & Blade II: Bannerlord × Minecraft":["Mount & Blade II: Bannerlord","Minecraft"],"My Summer Car × Minecraft":["My Summer Car","Minecraft"],"Outer Wilds × Minecraft":["Outer Wilds","Minecraft"],"Portal 2 × Minecraft":["Portal 2","Minecraft"],"Ready or Not × Minecraft":["Ready or Not","Minecraft"],"Resident Evil 4 (UHD) × Minecraft":["Resident Evil 4 (UHD)","Minecraft"],"Skyrim × Minecraft":["Skyrim","Minecraft"],"Subnautica × Minecraft":["Subnautica","Minecraft"],"The Witcher 3 × Minecraft":["The Witcher 3","Minecraft"],"ULTRAKILL × Minecraft":["ULTRAKILL","Minecraft"],"Valheim × Minecraft":["Valheim","Minecraft"],"World of Warcraft × Minecraft":["World of Warcraft","Minecraft"],"Zelda: Ocarina of Time × Minecraft":["Zelda: Ocarina of Time","Minecraft"],"Batman: Arkham Knight × Spider-Man Remastered":["Batman: Arkham Knight","Spider-Man Remastered"],"Dying Light × Garry's Mod":["Dying Light","Garry's Mod"],"Elden Ring × Attack on Titan Tribute Game 2":["Elden Ring","Attack on Titan Tribute Game 2"],"Elden Ring × ULTRAKILL":["Elden Ring","ULTRAKILL"],"Hollow Knight × Nine Sols":["Hollow Knight","Nine Sols"],"Minecraft × Quake III Arena":["Minecraft","Quake III Arena"],"Minecraft × Stellar Blade":["Minecraft","Stellar Blade"],"Red Dead Redemption 2 × Garry's Mod":["Red Dead Redemption 2","Garry's Mod"],"Skyrim × Doom":["Skyrim","Doom"],"Skyrim × Elden Ring":["Skyrim","Elden Ring"],"Skyrim × My Summer Car":["Skyrim","My Summer Car"],"RimWorld × Call of Duty: Modern Warfare 2":["RimWorld","Call of Duty: Modern Warfare 2"],"Subnautica 2 × GTA: Vice City":["Subnautica 2","GTA: Vice City"],"Batman: Arkham City × Skate 3":["Batman: Arkham City","Skate 3"],"Risk of Rain 2 × Call of Duty: Modern Warfare 2":["Risk of Rain 2","Call of Duty: Modern Warfare 2"],"GTA: San Andreas × Skate 3 × Call of Duty: Modern Warfare 2":["GTA: San Andreas","Skate 3","Call of Duty: Modern Warfare 2"],"GTA: San Andreas × Skate 3":["GTA: San Andreas","Skate 3"],"GTA: Vice City × Skate 3":["GTA: Vice City","Skate 3"],"GTA V × Skate 3":["GTA V","Skate 3"],"Garry's Mod × Skate 3":["Garry's Mod","Skate 3"],"Marvel's Spider-Man 2 × Super Mario 64":["Marvel's Spider-Man 2","Super Mario 64"],"BeamNG.drive × Super Mario 64":["BeamNG.drive","Super Mario 64"],"Dark Souls × Super Mario 64":["Dark Souls","Super Mario 64"],"Tomb Raider × Super Mario 64":["Tomb Raider","Super Mario 64"],"Halo: Combat Evolved × Super Mario 64":["Halo: Combat Evolved","Super Mario 64"],"Sonic Generations × Super Mario 64":["Sonic Generations","Super Mario 64"],"Elden Ring × Super Mario 64":["Elden Ring","Super Mario 64"],"Garry's Mod × Super Mario 64":["Garry's Mod","Super Mario 64"],"GTA: San Andreas × Super Mario 64":["GTA: San Andreas","Super Mario 64"],"Crusader Kings III × Mount & Blade II: Bannerlord":["Crusader Kings III","Mount & Blade II: Bannerlord"],"Crusader Kings III × Total War: Attila":["Crusader Kings III","Total War: Attila"],"World of Warcraft × Skate 3":["World of Warcraft","Skate 3"],"Team Fortress 2 × Skate 3":["Team Fortress 2","Skate 3"],"Bully: Scholarship Edition × Skate 3":["Bully: Scholarship Edition","Skate 3"],"Halo: Combat Evolved × Call of Duty: Modern Warfare 2":["Halo: Combat Evolved","Call of Duty: Modern Warfare 2"],"BeamNG.drive × Minecraft":["BeamNG.drive","Minecraft"],"Beat Saber × Super Mario 64":["Beat Saber","Super Mario 64"],"Borderlands × Kingdom Hearts":["Borderlands","Kingdom Hearts"],"Call of Duty: Modern Warfare 2 × Skate 3 × Minecraft":["Call of Duty: Modern Warfare 2","Skate 3","Minecraft"],"ClassiCube × Super Mario 64":["ClassiCube","Super Mario 64"],"Counter-Strike: Global Offensive × Minecraft":["Counter-Strike: Global Offensive","Minecraft"],"Dark Souls × Halo: Combat Evolved":["Dark Souls","Halo: Combat Evolved"],"Dark Souls × The Legend of Zelda: Twilight Princess":["Dark Souls","The Legend of Zelda: Twilight Princess"],"DDRaceNetwork × Super Mario 64":["DDRaceNetwork","Super Mario 64"],"Doom × Garry's Mod":["Doom","Garry's Mod"],"Doom × Super Mario 64":["Doom","Super Mario 64"],"Factorio × Satisfactory":["Factorio","Satisfactory"],"Fallout: New Vegas × Super Mario 64":["Fallout: New Vegas","Super Mario 64"],"Hades × Hades II":["Hades","Hades II"],"Half-Life × Minecraft":["Half-Life","Minecraft"],"Lethal Company × Super Mario 64":["Lethal Company","Super Mario 64"],"Minecraft × Death Stranding":["Minecraft","Death Stranding"],"Minecraft × Hytale":["Minecraft","Hytale"],"Minecraft × Megabonk":["Minecraft","Megabonk"],"Minecraft × Monster Hunter: World":["Minecraft","Monster Hunter: World"],"Minecraft × Palworld":["Minecraft","Palworld"],"Minecraft × PEAK":["Minecraft","PEAK"],"Minecraft × Saints Row: The Third Remastered":["Minecraft","Saints Row: The Third Remastered"],"Minecraft × Sekiro: Shadows Die Twice":["Minecraft","Sekiro: Shadows Die Twice"],"Minecraft × Skate 3":["Minecraft","Skate 3"],"Minecraft × Super Mario 64":["Minecraft","Super Mario 64"],"Minecraft × Super Mario Galaxy 2":["Minecraft","Super Mario Galaxy 2"],"Minecraft × The Legend of Zelda: Breath of the Wild":["Minecraft","The Legend of Zelda: Breath of the Wild"],"Muck × Super Mario 64":["Muck","Super Mario 64"],"Ratchet & Clank: Rift Apart × Skyrim":["Ratchet & Clank: Rift Apart","Skyrim"],"Rec Room × Super Mario 64":["Rec Room","Super Mario 64"],"Resonite × Super Mario 64":["Resonite","Super Mario 64"],"Risk of Rain 2 × Super Mario 64":["Risk of Rain 2","Super Mario 64"],"Rocket League × Super Mario 64":["Rocket League","Super Mario 64"],"Sekiro: Shadows Die Twice × Super Mario 64":["Sekiro: Shadows Die Twice","Super Mario 64"],"Skate 3 × Super Mario 64":["Skate 3","Super Mario 64"],"Skyrim × Super Mario 64":["Skyrim","Super Mario 64"],"Skyrim × Zelda: Ocarina of Time Remake":["Skyrim","Zelda: Ocarina of Time Remake"],"Team Fortress 2 × Minecraft":["Team Fortress 2","Minecraft"],"Warcraft III × Counter-Strike 1.6 × Half-Life":["Warcraft III","Counter-Strike 1.6","Half-Life"],"Bridge discovery & development":["Bridge discovery & development"]};
const bridgeArtwork={"Attack on Titan Tribute Game 2":{"fallback":"./site-content/assets/library/bridges/attack-on-titan-tribute-game-2.svg","id":null,"alias":"Attack on Titan Tribute Game 2"},"Batman: Arkham Knight":{"fallback":"./site-content/assets/library/bridges/batman-arkham-knight.svg","id":208650,"alias":"Batman: Arkham Knight"},"Cyberpunk 2077":{"fallback":"./site-content/assets/library/bridges/cyberpunk-2077.svg","id":1091500,"alias":"Cyberpunk 2077"},"Doom":{"fallback":"./site-content/assets/library/bridges/doom.svg","id":2280,"alias":"Doom"},"Doom / Doom II":{"fallback":"./site-content/assets/library/bridges/doom-doom-ii.svg","id":2280,"alias":"Doom / Doom II"},"Dying Light":{"fallback":"./site-content/assets/library/bridges/dying-light.svg","id":239140,"alias":"Dying Light"},"Elden Ring":{"fallback":"./site-content/assets/library/bridges/elden-ring.svg","id":1245620,"alias":"Elden Ring"},"FNAF: Security Breach":{"fallback":"./site-content/assets/library/bridges/fnaf-security-breach.svg","id":747660,"alias":"FNAF: Security Breach"},"Fallout 4":{"fallback":"./site-content/assets/library/bridges/fallout-4.svg","id":377160,"alias":"Fallout 4"},"Fallout: New Vegas":{"fallback":"./site-content/assets/library/bridges/fallout-new-vegas.svg","id":22380,"alias":"Fallout: New Vegas"},"GTA IV":{"fallback":"./site-content/assets/library/bridges/gta-iv.svg","id":12210,"alias":"Grand Theft Auto IV"},"GTA V":{"fallback":"./site-content/assets/library/bridges/gta-v.svg","id":271590,"alias":"Grand Theft Auto V"},"GTA: San Andreas":{"fallback":"./site-content/assets/library/bridges/gta-san-andreas.svg","id":12120,"alias":"Grand Theft Auto: San Andreas"},"Garry's Mod":{"fallback":"./site-content/assets/library/bridges/garry-s-mod.svg","id":4000,"alias":"Garry's Mod"},"Gorilla Tag":{"fallback":"./site-content/assets/library/bridges/gorilla-tag.svg","id":1533390,"alias":"Gorilla Tag"},"Half Sword":{"fallback":"./site-content/assets/library/bridges/half-sword.svg","id":2397300,"alias":"Half Sword"},"Half-Life 2":{"fallback":"./site-content/assets/library/bridges/half-life-2.svg","id":220,"alias":"Half Life 2"},"Hollow Knight":{"fallback":"./site-content/assets/library/bridges/hollow-knight.svg","id":367520,"alias":"Hollow Knight"},"Left 4 Dead 2":{"fallback":"./site-content/assets/library/bridges/left-4-dead-2.svg","id":550,"alias":"Left 4 Dead 2"},"Lethal Company":{"fallback":"./site-content/assets/library/bridges/lethal-company.svg","id":1966720,"alias":"Lethal Company"},"Minecraft":{"fallback":"./site-content/assets/library/bridges/minecraft.svg","id":null,"alias":"Minecraft","wiki":"Minecraft"},"Mount & Blade II: Bannerlord":{"fallback":"./site-content/assets/library/bridges/mount-blade-ii-bannerlord.svg","id":261550,"alias":"Mount & Blade II: Bannerlord"},"My Summer Car":{"fallback":"./site-content/assets/library/bridges/my-summer-car.svg","id":516750,"alias":"My Summer Car"},"Nine Sols":{"fallback":"./site-content/assets/library/bridges/nine-sols.svg","id":1809540,"alias":"Nine Sols"},"Outer Wilds":{"fallback":"./site-content/assets/library/bridges/outer-wilds.svg","id":753640,"alias":"Outer Wilds"},"Portal 2":{"fallback":"./site-content/assets/library/bridges/portal-2.svg","id":620,"alias":"Portal 2"},"Quake III Arena":{"fallback":"./site-content/assets/library/bridges/quake-iii-arena.svg","id":2200,"alias":"Quake III Arena"},"Ready or Not":{"fallback":"./site-content/assets/library/bridges/ready-or-not.svg","id":1144200,"alias":"Ready or Not"},"Red Dead Redemption 2":{"fallback":"./site-content/assets/library/bridges/red-dead-redemption-2.svg","id":1174180,"alias":"Red Dead Redemption 2"},"Resident Evil 4 (UHD)":{"fallback":"./site-content/assets/library/bridges/resident-evil-4-uhd.svg","id":254700,"alias":"Resident Evil 4 (UHD)"},"Skyrim":{"fallback":"./site-content/assets/library/bridges/skyrim.svg","id":489830,"alias":"The Elder Scrolls: Skyrim"},"Spider-Man Remastered":{"fallback":"./site-content/assets/library/bridges/spider-man-remastered.svg","id":1817070,"alias":"Marvel's Spider-Man Remastered"},"Stellar Blade":{"fallback":"./site-content/assets/library/bridges/stellar-blade.svg","id":3489700,"alias":"Stellar Blade"},"Subnautica":{"fallback":"./site-content/assets/library/bridges/subnautica.svg","id":264710,"alias":"Subnautica"},"The Witcher 3":{"fallback":"./site-content/assets/library/bridges/the-witcher-3.svg","id":292030,"alias":"The Witcher 3"},"ULTRAKILL":{"fallback":"./site-content/assets/library/bridges/ultrakill.svg","id":1229490,"alias":"ULTRAKILL"},"Valheim":{"fallback":"./site-content/assets/library/bridges/valheim.svg","id":892970,"alias":"Valheim"},"World of Warcraft":{"fallback":"./site-content/assets/library/bridges/world-of-warcraft.svg","id":null,"alias":"World of Warcraft","wiki":"World of Warcraft"},"Zelda: Ocarina of Time":{"fallback":"./site-content/assets/library/bridges/zelda-ocarina-of-time.svg","id":null,"alias":"The Legend of Zelda: Ocarina of Time","wiki":"The Legend of Zelda: Ocarina of Time"},"RimWorld":{"fallback":"./site-content/assets/library/bridges/rimworld.svg","id":294100,"alias":"RimWorld","wiki":"RimWorld"},"Call of Duty: Modern Warfare 2":{"fallback":"./site-content/assets/library/bridges/call-of-duty-modern-warfare-2.svg","id":10180,"alias":"Call of Duty: Modern Warfare 2","wiki":"Call of Duty: Modern Warfare 2"},"Subnautica 2":{"fallback":"./site-content/assets/library/bridges/subnautica-2.svg","id":1962700,"alias":"Subnautica 2","wiki":"Subnautica 2"},"GTA: Vice City":{"fallback":"./site-content/assets/library/bridges/gta-vice-city.svg","id":12110,"alias":"GTA: Vice City","wiki":"Grand Theft Auto: Vice City"},"Batman: Arkham City":{"fallback":"./site-content/assets/library/bridges/batman-arkham-city.svg","id":200260,"alias":"Batman: Arkham City","wiki":"Batman: Arkham City"},"Skate 3":{"fallback":"./site-content/assets/library/bridges/skate-3.svg","id":null,"alias":"Skate 3","wiki":"Skate 3"},"Risk of Rain 2":{"fallback":"./site-content/assets/library/bridges/risk-of-rain-2.svg","id":632360,"alias":"Risk of Rain 2","wiki":"Risk of Rain 2"},"Marvel's Spider-Man 2":{"fallback":"./site-content/assets/library/bridges/marvel-s-spider-man-2.svg","id":2651280,"alias":"Marvel's Spider-Man 2","wiki":"Spider-Man 2 (2023 video game)"},"Super Mario 64":{"fallback":"./site-content/assets/library/bridges/super-mario-64.svg","id":null,"alias":"Super Mario 64","wiki":"Super Mario 64","direct":["https://assets.nintendo.com/image/upload/ncom/en_US/switch/online-service/classics/Nintendo%2064/1920x1080_classicgames_n64_mario64"]},"BeamNG.drive":{"fallback":"./site-content/assets/library/bridges/beamng-drive.svg","id":284160,"alias":"BeamNG.drive","wiki":"BeamNG.drive"},"Dark Souls":{"fallback":"./site-content/assets/library/bridges/dark-souls.svg","id":211420,"alias":"Dark Souls","wiki":"Dark Souls (video game)"},"Tomb Raider":{"fallback":"./site-content/assets/library/bridges/tomb-raider.svg","id":224960,"alias":"Tomb Raider","wiki":"Tomb Raider (1996 video game)"},"Halo: Combat Evolved":{"fallback":"./site-content/assets/library/bridges/halo-combat-evolved.svg","id":1064221,"alias":"Halo: Combat Evolved","wiki":"Halo: Combat Evolved"},"Sonic Generations":{"fallback":"./site-content/assets/library/bridges/sonic-generations.svg","id":71340,"alias":"Sonic Generations","wiki":"Sonic Generations"},"Crusader Kings III":{"fallback":"./site-content/assets/library/bridges/crusader-kings-iii.svg","id":1158310,"alias":"Crusader Kings III","wiki":"Crusader Kings III"},"Total War: Attila":{"fallback":"./site-content/assets/library/bridges/total-war-attila.svg","id":325610,"alias":"Total War: Attila","wiki":"Total War: Attila"},"Team Fortress 2":{"fallback":"./site-content/assets/library/bridges/team-fortress-2.svg","id":440,"alias":"Team Fortress 2","wiki":"Team Fortress 2"},"Bully: Scholarship Edition":{"fallback":"./site-content/assets/library/bridges/bully-scholarship-edition.svg","id":12200,"alias":"Bully: Scholarship Edition","wiki":"Bully (video game)"},"Beat Saber":{"fallback":"./site-content/assets/library/bridges/beat-saber.svg","id":620980,"alias":"Beat Saber","wiki":"Beat Saber"},"Borderlands":{"fallback":"./site-content/assets/library/bridges/borderlands.svg","id":8980,"alias":"Borderlands","wiki":"Borderlands (video game)"},"Bridge discovery & development":{"fallback":"./site-content/assets/library/bridges/bridge-discovery-development.svg","id":null,"alias":"Bridge discovery & development"},"ClassiCube":{"fallback":"./site-content/assets/library/bridges/classicube.svg","id":null,"alias":"ClassiCube","wiki":"ClassiCube"},"Counter-Strike 1.6":{"fallback":"./site-content/assets/library/bridges/counter-strike-1-6.svg","id":10,"alias":"Counter-Strike","wiki":"Counter-Strike (video game)"},"Counter-Strike: Global Offensive":{"fallback":"./site-content/assets/library/bridges/counter-strike-global-offensive.svg","id":null,"alias":"Counter-Strike: Global Offensive","wiki":"Counter-Strike: Global Offensive"},"DDRaceNetwork":{"fallback":"./site-content/assets/library/bridges/ddracenetwork.svg","id":412220,"alias":"DDRaceNetwork","wiki":"DDraceNetwork"},"Death Stranding":{"fallback":"./site-content/assets/library/bridges/death-stranding.svg","id":1190460,"alias":"Death Stranding","wiki":"Death Stranding"},"Factorio":{"fallback":"./site-content/assets/library/bridges/factorio.svg","id":427520,"alias":"Factorio","wiki":"Factorio"},"Hades":{"fallback":"./site-content/assets/library/bridges/hades.svg","id":1145360,"alias":"Hades","wiki":"Hades (video game)"},"Hades II":{"fallback":"./site-content/assets/library/bridges/hades-ii.svg","id":1145350,"alias":"Hades II","wiki":"Hades II"},"Half-Life":{"fallback":"./site-content/assets/library/bridges/half-life.svg","id":70,"alias":"Half Life","wiki":"Half-Life (video game)"},"Hytale":{"fallback":"./site-content/assets/library/bridges/hytale.svg","id":null,"alias":"Hytale","wiki":"Hytale"},"Kingdom Hearts":{"fallback":"./site-content/assets/library/bridges/kingdom-hearts.svg","id":null,"alias":"Kingdom Hearts (video game)","wiki":"Kingdom Hearts (video game)"},"Megabonk":{"fallback":"./site-content/assets/library/bridges/megabonk.svg","id":3405340,"alias":"Megabonk","wiki":"Megabonk"},"Monster Hunter: World":{"fallback":"./site-content/assets/library/bridges/monster-hunter-world.svg","id":582010,"alias":"Monster Hunter: World","wiki":"Monster Hunter: World"},"Muck":{"fallback":"./site-content/assets/library/bridges/muck.svg","id":1625450,"alias":"Muck","wiki":"Muck (video game)"},"PEAK":{"fallback":"./site-content/assets/library/bridges/peak.svg","id":3527290,"alias":"PEAK","wiki":"Peak (video game)","direct":["./site-content/assets/banners/peak.png"]},"Palworld":{"fallback":"./site-content/assets/library/bridges/palworld.svg","id":1623730,"alias":"Palworld","wiki":"Palworld"},"Ratchet & Clank: Rift Apart":{"fallback":"./site-content/assets/library/bridges/ratchet-clank-rift-apart.svg","id":1895880,"alias":"Ratchet & Clank: Rift Apart","wiki":"Ratchet & Clank: Rift Apart"},"Rec Room":{"fallback":"./site-content/assets/library/bridges/rec-room.svg","id":471710,"alias":"Rec Room","wiki":"Rec Room (video game)"},"Resonite":{"fallback":"./site-content/assets/library/bridges/resonite.svg","id":2519830,"alias":"Resonite"},"Rocket League":{"fallback":"./site-content/assets/library/bridges/rocket-league.svg","id":252950,"alias":"Rocket League","wiki":"Rocket League"},"Saints Row: The Third Remastered":{"fallback":"./site-content/assets/library/bridges/saints-row-the-third-remastered.svg","id":978300,"alias":"Saints Row: The Third Remastered","wiki":"Saints Row: The Third"},"Satisfactory":{"fallback":"./site-content/assets/library/bridges/satisfactory.svg","id":526870,"alias":"Satisfactory","wiki":"Satisfactory"},"Sekiro: Shadows Die Twice":{"fallback":"./site-content/assets/library/bridges/sekiro-shadows-die-twice.svg","id":814380,"alias":"Sekiro","wiki":"Sekiro: Shadows Die Twice"},"Super Mario Galaxy 2":{"fallback":"./site-content/assets/library/bridges/super-mario-galaxy-2.svg","id":null,"alias":"Super Mario Galaxy 2","wiki":"Super Mario Galaxy 2"},"The Legend of Zelda: Breath of the Wild":{"fallback":"./site-content/assets/library/bridges/the-legend-of-zelda-breath-of-the-wild.svg","id":null,"alias":"The Legend of Zelda: Breath of the Wild","wiki":"The Legend of Zelda: Breath of the Wild"},"The Legend of Zelda: Twilight Princess":{"fallback":"./site-content/assets/library/bridges/the-legend-of-zelda-twilight-princess.svg","id":null,"alias":"The Legend of Zelda: Twilight Princess","wiki":"The Legend of Zelda: Twilight Princess"},"Warcraft III":{"fallback":"./site-content/assets/library/bridges/warcraft-iii.svg","id":null,"alias":"Warcraft III","wiki":"Warcraft III: Reign of Chaos"},"Zelda: Ocarina of Time Remake":{"fallback":"./site-content/assets/library/bridges/zelda-ocarina-of-time-remake.svg","id":null,"alias":"The Legend of Zelda: Ocarina of Time","wiki":"The Legend of Zelda: Ocarina of Time","direct":[]}};
bridgeArtwork['Doom II']={fallback:'./site-content/assets/library/bridges/doom-ii.svg',id:2300,alias:'Doom II',wiki:'Doom II'};
const bridgeImageCache=new Map();
function bridgeSources(game){const a=bridgeArtwork[game];if(!a)return [];const bases=['https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/','https://cdn.cloudflare.steamstatic.com/steam/apps/'];const urls=a.id?bases.map(b=>b+a.id+'/header.jpg'):[];return [...new Set([...(a.direct||[]),...urls,...pcArtworkUrls(a.alias,false),...bannerUrls(a.alias),...(GAME_BANNERS.portraitArtwork?.[a.alias]||[])])];}
async function bridgeWikiImage(page){if(!page)return null;try{const params=new URLSearchParams({action:'query',titles:page,prop:'pageimages',pithumbsize:'640',pilicense:'any',redirects:'1',format:'json',formatversion:'2',origin:'*'});const res=await fetch('https://en.wikipedia.org/w/api.php?'+params,{signal:AbortSignal.timeout(7000),credentials:'omit'});if(!res.ok)return null;const json=await res.json();const u=json.query?.pages?.[0]?.thumbnail?.source;return typeof u==='string'&&u.startsWith('https://upload.wikimedia.org/')?u:null}catch{return null}}
function bridgeImage(game){if(game==='Bridge discovery & development')return Promise.resolve(null);if(!bridgeImageCache.has(game)){const urls=bridgeSources(game);const job=(async()=>{for(let i=0;i<urls.length;i+=3){const found=(await Promise.all(urls.slice(i,i+3).map(artworkImage))).find(Boolean);if(found)return found.src;}const a=bridgeArtwork[game];const backup=await bridgeWikiImage(a?.wiki)||await coverBackup(a?.alias);if(backup){const im=await artworkImage(backup);if(im)return im.src;}return null;})();bridgeImageCache.set(game,job);}return bridgeImageCache.get(game);}
function bridgeCover(frame,title){frame.classList.add('bridge-cover','bridge-blended');const games=bridgePairs[title]||title.split(' × ');frame.dataset.games=games.length;if(games.length===1)frame.classList.add('bridge-resource-cover');frame.setAttribute('aria-label',games.join(' × '));const panels=games.map((game,i)=>{const panel=libEl('div','bridge-panel');panel.dataset.layer=i;const img=libEl('img','bridge-image');img.alt='';img.referrerPolicy='no-referrer';img.src=bridgeArtwork[game]?.fallback||makeFallbackBanner(game);panel.append(img);frame.append(panel);return {game,img};});const label=libEl('div','bridge-titles');games.forEach((game,i)=>{if(i)label.append(libEl('span','bridge-title-join','×'));label.append(libEl('span','bridge-game-name',game));});frame.append(label);return panels;}
function bridgeSingleCover(frame,game){
 frame.classList.add('bridge-single-cover');
 const img=libEl('img','bridge-single-image');img.alt='';img.referrerPolicy='no-referrer';img.src=bridgeArtwork[game]?.fallback||makeFallbackBanner(game);frame.append(img);return [{game,img}];
}
function bridgeLoad(panels,valid){for(const {game,img} of panels)bridgeImage(game).then(url=>{if(url&&valid())img.src=url;});}

const romLibrary='FAN GAMES & ROMHACKS';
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
function modlistCover(sheet,title){
 return sheet.name==='MODLISTS & TOTAL CONVERSION MODS' ? GAME_BANNERS.modlistCovers?.[title] : null;
}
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
const bridgePreviewTags=libEl('div','hb-tags bridge-preview-tags');bridgePreviewTags.hidden=true;
const libMedia=libEl('div','lib-media');const libMediaLabel=libEl('div','lib-media-label');const libResources=libEl('div','lib-resources');
libDetail.append(libTitle,libInfo,libMedia,libMediaLabel,bridgePreviewTags,libResources);libView.append(libGrid,libDetail);
const tableShell=document.querySelector('.table-shell');tableShell.before(libView);
const controls=document.getElementById('gameControls');
libDetail.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||libView.hidden)return;const sheet=db.sheets[activeSheet];if(sheet?.name===libBuilt)libRestoreSelection(sheet,libGrid.querySelectorAll('.lib-card').length)});
function libStop(){bridgePreviewTags.replaceChildren();bridgePreviewTags.hidden=true;libMedia.classList.remove('vr-preview-media');previewEpoch++;clearTimeout(previewTimer);clearTimeout(videoTimer);libMedia.replaceChildren();libMediaLabel.textContent='';}
function libProject(slug){if(!libraryGalleryCache.has(slug))libraryGalleryCache.set(slug,fetch('https://api.modrinth.com/v2/project/'+encodeURIComponent(slug),{credentials:'omit',signal:AbortSignal.timeout(7000)}).then(r=>r.ok?r.json():null).catch(()=>null));return libraryGalleryCache.get(slug)}
function libSource(label,url){libMediaLabel.replaceChildren(libEl('span','',label));appendWebsiteLinks(libMediaLabel,[url],true)}
function libVideoPreview(id,url,name,token,auto){if(token!==previewEpoch)return;const frame=libEl('iframe','lib-video');frame.title=name+' video preview';frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay='+(auto?'1':'0')+'&mute=1&playsinline=1&rel=0';frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';libMedia.replaceChildren(frame);libSource('Linked video: '+name,url)}
async function libPreview(group,sheet,auto){libStop();displayedGame=group;const token=previewEpoch;const valid=()=>token===previewEpoch&&!libView.hidden;
 libTitle.textContent=group.title;libInfo.classList.add('is-resource-count');libInfo.textContent=group.count+' '+(group.count===1?'resource':'resources');
 if(sheet.name===bridgeLibrary){renderBridgeCollection(group,sheet,valid);return;}
 libRenderResources(group,sheet);
 if(sheet.name==='VR MODS'&&Object.hasOwn(vrDualCollections,group.title)){const frame=libEl('div','lib-cover-frame vr-preview-cover');const covers=vrDualCover(frame,group.title);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);for(const {image,title,explicit} of covers)libPicture(image,title,false,valid,false,explicit);return;}
 if(sheet.name==='VR MODS'&&vrProjectCovers[group.title]){const project=vrProjectCovers[group.title];const frame=libEl('div','lib-cover-frame vr-preview-cover');const cover=vrCoverSlot(group.title);frame.append(cover.slot);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);vrPicture(cover.image,group.title,valid);return;}
 if(sheet.name==='VR MODS'&&vrGameTitles.has(group.title)){const frame=libEl('div','lib-cover-frame lib-portrait-fit vr-preview-cover');const cover=libCoverSlot(group.title);frame.append(cover.slot);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);libPicture(cover.image,group.title,true,valid,false,vrGameArtwork(group.title));return;}
 const rows=group.rows.map(i=>sheet.rows[i]).filter(r=>!isSection(r));const entries=rows.flatMap(row=>libLinks(row).map(url=>({url,name:clean(row[0])||'Resource'})));
 if(sheet.name===romLibrary&&romTitledCovers.has(group.title)){const frame=libEl('div','lib-cover-frame rom-cover-fit vr-preview-cover');const cover=libCoverSlot(group.title);frame.append(cover.slot);libMedia.classList.add('vr-preview-media');libMedia.replaceChildren(frame);loadRomImage(cover.image,group.title,valid);return;}
 const picture=libEl('img','lib-preview-image');picture.alt='Game artwork for '+group.title;picture.src=makeFallbackBanner(group.title);libMedia.replaceChildren(picture);
 const coverUrl=modlistCover(sheet,group.title);
 if(coverUrl){picture.src=coverUrl;picture.dataset.ready='true';}
 else if(sheet.name===romLibrary){loadRomImage(picture,group.title,valid,GAME_BANNERS.coverStrips?.[group.title]||null).then(ok=>{if(!ok&&valid()&&GAME_BANNERS.localFallbacks?.[group.title])picture.src=GAME_BANNERS.localFallbacks[group.title]});}else libPicture(picture,group.title==='Fallout 3 / Fallout: New Vegas'?'Fallout 3':group.title,false,valid,(sheet.name===romLibrary||sheet.name==='CONSOLE MODDING'||group.title==='Super Mario 64'),GAME_BANNERS.coverStrips?.[group.title]&&sheet.name===romLibrary?GAME_BANNERS.coverStrips[group.title]:null);
 // Actual media from existing project URLs, not scraped from arbitrary third-party HTML.
 const direct=entries.find(e=>libVideo(e.url));if(direct){const id=libVideo(direct.url);const play=libEl('button','lib-play','▶ Play linked video');play.type='button';play.onclick=()=>libVideoPreview(id,direct.url,direct.name,token,true);libMedia.append(play);libSource('Video available: '+direct.name,direct.url);if(auto&&!matchMedia('(prefers-reduced-motion: reduce)').matches)videoTimer=setTimeout(()=>libVideoPreview(id,direct.url,direct.name,token,true),1200);return}
 for(const entry of entries.filter(e=>libModrinth(e.url)).slice(0,3)){const project=await libProject(libModrinth(entry.url));if(!valid())return;const images=(project?.gallery||[]).map(g=>g.url).filter(u=>typeof u==='string'&&u.startsWith('https://cdn.modrinth.com/'));if(!images.length)continue;let index=0;const img=libEl('img','lib-preview-image');img.alt=entry.name+' project screenshot';img.src=images[0];img.onerror=()=>{if(valid()){libMedia.replaceChildren(picture);libMediaLabel.replaceChildren()}};libMedia.replaceChildren(img);if(images.length>1){const next=libEl('button','lib-play','Next screenshot ›');next.type='button';next.onclick=()=>{index=(index+1)%images.length;img.src=images[index]};libMedia.append(next)}return}
}
// Sort display-only resource blocks, not source rows. A blank-title row
// continues the preceding resource; an inline heading starts a new subsection.
function libSortedResourceRows(group,sheet){
 const ordered=[];let blocks=[];
 const collator=new Intl.Collator('en',{sensitivity:'base',numeric:true});
 function flush(){
  blocks.sort((a,b)=>collator.compare(a.name,b.name));
  for(const block of blocks)ordered.push(...block.rows);
  blocks=[];
 }
 for(const ri of group.rows){
  const row=sheet.rows[ri];
  if(isSection(row)){flush();ordered.push(ri);continue;}
  const name=clean(row[0]);
  if(!name&&blocks.length){blocks[blocks.length-1].rows.push(ri);continue;}
  blocks.push({name,rows:[ri]});
 }
 flush();return ordered;
}
function libRenderResources(group,sheet){
 libResources.replaceChildren();libResources.scrollTop=0;
 libResources.append(libEl('h3','','Resources · '+group.count));
 let previous=null, byUrl=new Map(), lastSource=null;
 for(const ri of libSortedResourceRows(group,sheet)){
  const row=sheet.rows[ri];
  if(isSection(row)){libResources.append(libEl('h4','',clean(row[0])));previous=null;continue}
  const name=clean(row[0]);
  const entry=!name&&previous?previous:libEl('div','lib-resource');
  if(entry!==previous){
   // The collection title is already displayed above the artwork. Only omit
   // an identical resource heading; distinct mod names and sources stay visible.
   const duplicateTitle=name&&name.toLocaleLowerCase('en-US')===clean(group.title).toLocaleLowerCase('en-US');
   if(!duplicateTitle)entry.append(libEl('strong','',name||'Additional resource'));
   libResources.append(entry);byUrl=new Map();lastSource=null;
  }
  const rowUrls=libLinks(row);
  const urls=rowUrls.filter(url=>!byUrl.has(url));
  if(urls.length){
   const links=libEl('div','lib-link-group');const list=appendWebsiteLinks(links,urls,true);
   const existing=entry.querySelector('.resource-link-list');
   const items=Array.from(list.children);
   urls.forEach((url,i)=>byUrl.set(url,items[i]));
   if(existing){for(const item of items)existing.append(item);}else entry.append(links);
  }
  // Keep each row's details under its own primary source, rather than collecting
  // descriptions at the end of a game. Multiple links in one row are alternatives.
  const source=rowUrls.length?byUrl.get(rowUrls[0]):lastSource;
  const target=source||entry;
  if(source)lastSource=source;
  for(let i=1;i<row.length;i++){
   const value=clean(row[i]);if(!value||websiteLinks(value).length)continue;
   const detail=value.replace(/https?:\/\/[^\s<>"']+/g,'').trim();if(!detail)continue;
   const field=libEl('p','lib-resource-detail');
   const label=sheet.headers?.[i]||(i>=2?'Details':'');
   if(i>=2&&label){field.append(libEl('span','lib-field-label',label+(rowUrls.length>1?' (shared with alternatives)':'')+': '))}
   field.append(document.createTextNode(detail));target.append(field);
  }
  const extra=sheet.previewDetails?.[ri];if(extra){const field=libEl('p','lib-resource-detail');field.append(libEl('span','lib-field-label','Details: '),document.createTextNode(extra));target.append(field);}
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
// Passthrough-only category tabs and compact game filters.
const bridgeTop=libEl('div','bridge-top');bridgeTop.hidden=true;libView.prepend(bridgeTop);
const bridgeCategories=libEl('div','hb-categories bridge-categories');bridgeCategories.setAttribute('aria-label','Passthrough categories');
const bridgeSearchBar=libEl('div','hb-toolbar bridge-search-bar');bridgeSearchBar.hidden=true;
const bridgeSearchInput=libEl('input','hb-search');bridgeSearchInput.type='search';bridgeSearchInput.id='bridgeSearchInput';bridgeSearchInput.placeholder='Search games…';bridgeSearchInput.setAttribute('aria-label','Search games in passthrough and bridge mods');bridgeSearchInput.autocomplete='off';
const bridgeGameSelect=libEl('select','bridge-game-select');bridgeGameSelect.id='bridgeGameSelect';bridgeGameSelect.setAttribute('aria-label','First game');bridgeGameSelect.append(new Option('Game 1 · Any',''));
const bridgeSecondGame=libEl('select','bridge-game-select');bridgeSecondGame.id='bridgeSecondGame';bridgeSecondGame.setAttribute('aria-label','Second game');bridgeSecondGame.append(new Option('Game 2 · Any',''));
const bridgeTypeSelect=libEl('select','bridge-type-select');bridgeTypeSelect.id='bridgeTypeSelect';bridgeTypeSelect.setAttribute('aria-label','Bridge technology');
const bridgeTypes=['Engine passthrough','Gameplay integration','Live game bridge','World integration','Total conversion','Unclassified'];
bridgeTypeSelect.append(new Option('All bridge types',''),...bridgeTypes.map(t=>new Option(t,t)));
const bridgeStatusSelect=libEl('select','bridge-type-select');bridgeStatusSelect.id='bridgeStatusSelect';bridgeStatusSelect.setAttribute('aria-label','Development status');
bridgeStatusSelect.append(new Option('All statuses',''),...['Release listed','Experimental','Source / development','Unconfirmed'].map(t=>new Option(t,t)));
const bridgeSortSelect=libEl('select','bridge-sort-select');bridgeSortSelect.id='bridgeSortSelect';bridgeSortSelect.setAttribute('aria-label','Sort games or pairings');bridgeSortSelect.append(new Option('A–Z','az'),new Option('Z–A','za'),new Option('Most connections','count'));
const bridgeSearchClear=libEl('button','hb-reset','Reset');bridgeSearchClear.type='button';bridgeSearchClear.setAttribute('aria-label','Reset passthrough game filters');bridgeSearchClear.hidden=true;
const bridgeSearchStatus=libEl('span','bridge-search-status');bridgeSearchStatus.setAttribute('role','status');bridgeSearchStatus.setAttribute('aria-live','polite');
bridgeSearchBar.append(bridgeSearchInput,bridgeGameSelect,bridgeSecondGame,bridgeTypeSelect,bridgeStatusSelect,bridgeSortSelect,bridgeSearchClear,bridgeSearchStatus);bridgeTop.append(bridgeCategories,bridgeSearchBar);
const bridgeSourceList=libEl('section','bridge-source-list');bridgeSourceList.hidden=true;bridgeSourceList.setAttribute('aria-label','Passthrough sources');libView.append(bridgeSourceList);
let bridgeCategory='PAIRINGS';
// Each resource row is an independent project, even when the master data uses continuation rows.
function bridgeSourceEntries(groups,sheet){
 return groups.flatMap(group=>group.rows.flatMap(ri=>{
  const row=sheet.rows[ri];if(isSection(row))return [];
  const detail=clean(row[2]);const divider=detail.indexOf(' — ');
  const title=divider>=0?detail.slice(0,divider):clean(row[0])||'Resource';
  const description=divider>=0?detail.slice(divider+3):detail;
  return libLinks(row).map(url=>({title,description,url}));
 })).sort((a,b)=>a.title.localeCompare(b.title,'en',{sensitivity:'base',numeric:true}));
}
function renderBridgeSourceList(groups,sheet){
 const entries=bridgeSourceEntries(groups,sheet);bridgeSourceList.replaceChildren();bridgeSourceList.scrollTop=0;
 const table=libEl('table','bridge-source-table');const head=libEl('thead');const header=libEl('tr');
 for(const label of ['Resource','Link','Details']){const th=libEl('th','',label);th.scope='col';header.append(th);}
 head.append(header);const body=libEl('tbody');
 for(const entry of entries){const row=libEl('tr');const title=libEl('th','bridge-source-name',entry.title);title.scope='row';
  const link=libEl('td','bridge-source-link');appendWebsiteLinks(link,[entry.url]);
  const description=libEl('td','bridge-source-description',entry.description);row.append(title,link,description);body.append(row);
 }
 table.append(head,body);bridgeSourceList.append(table);
}
function setBridgeSourceMode(active){bridgeSourceList.hidden=!active;libGrid.hidden=active;libDetail.hidden=active;}

function bridgeGameTags(group){if(group.section==='RESOURCES')return [];return [...new Set((bridgePairs[group.title]||group.title.split(' × ')).flatMap(game=>game==='Doom / Doom II'?['Doom','Doom II']:[game]))];}
function bridgeTagMatch(group,game){return !game||bridgeGameTags(group).includes(game);}
function bridgeTagOptions(groups){return [...new Set(groups.flatMap(bridgeGameTags))].sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base',numeric:true}));}
// The source rows remain the only project data; individual game cards are derived views.
function bridgeProjectMeta(detail){
 const text=String(detail||'');const body=text.replace(/\bStatus:.*$/i,'').trim();
 const statusText=text.match(/\bStatus:\s*(.+)$/i)?.[1]||'';
 const status=/source.only|development project/i.test(statusText)?'Source / development':/experimental|alpha|prerelease|pre.release/i.test(statusText)?'Experimental':/unconfirmed|unverified/i.test(statusText)?'Unconfirmed':/release|download/i.test(statusText)?'Release listed':/source build required|source setup/i.test(body)?'Source / development':/experimental|pre.release|alpha|early test/i.test(body)?'Experimental':'Unconfirmed';
 let type='Unclassified';
 if(/crossplay|protocol translation|two.way|both running|transfer(?:s|ring)? items|battle.transfer|battle export|exports tactical battles|return the results|imports results|transfers battles|live .*data/i.test(body)&&!/not live/i.test(body))type='Live game bridge';
 else if(/content\/mechanics conversion|reimplementation, not live|rebuilt in|reimplements|recreates .*gameplay|total conversion|Halo-inspired/i.test(body))type='Total conversion';
 else if(/daily island|imports? .*maps|imports? .*world|terrain integration|world generation/i.test(body))type='World integration';
 else if(/engine integration|engine reimplementation|engine rewrite|native .*engine|single Rust runtime|reconstructed .*engine|libsm64|actual Super Mario 64|engine project/i.test(body))type='Engine passthrough';
 else if(/movement|physics|combat|skating|playable|moveset|gameplay inside|gameplay in |play as Mario|first.person gameplay|climbing rules/i.test(body))type='Gameplay integration';
 const requirements=body.split(/;\s*|\.\s+(?=[A-Z])/).filter(t=>/requires? |owned |source build|source setup|version.specific|extensive setup|not Windows.ready|not modern|only .*build|check build instructions|verify .*version|Linux source/i.test(t)).join('; ').replace(/\.$/,'');
 const multiplayer=/crossplay|protocol translation/i.test(body)?'Crossplay described':/\bPvP\b/i.test(body)?'PvP described':/offline/i.test(body)?'Offline described':'Not specified';
 return {type,status,requirements,multiplayer};
}
const bridgeDirections={
 'TES64':['Skyrim','Super Mario 64'],'LibRatchet':['Skyrim','Ratchet & Clank: Rift Apart'],'Retro64':['Minecraft','Super Mario 64'],'Mario64 in Minecraft':['Minecraft','Super Mario 64'],'MinePeak':['Minecraft','PEAK'],'PeakCraft':['PEAK','Minecraft'],'MINEKILL':['ULTRAKILL','Minecraft'],'GZDoom-SM64':['Doom','Super Mario 64'],'Super Sekiro 64':['Sekiro: Shadows Die Twice','Super Mario 64'],'NG64':['BeamNG.drive','Super Mario 64'],'LethalMario64':['Lethal Company','Super Mario 64'],'Muck64':['Muck','Super Mario 64'],'Mario 64 Survivor':['Risk of Rain 2','Super Mario 64'],'Supersonic Mario':['Rocket League','Super Mario 64'],'Zagreus’ Journey':['Hades II','Hades'],"Zagreus' Journey":['Hades II','Hades'],'gmDoom':["Garry's Mod",'Doom'],'Twilight Souls':['The Legend of Zelda: Twilight Princess','Dark Souls'],'MineSkate3':['Minecraft','Skate 3'],'Minepunk':['Cyberpunk 2077','Minecraft'],'OOTR Bridge':['Skyrim','Zelda: Ocarina of Time Remake'],'MHW Minecraft Bridge':['Monster Hunter: World','Minecraft'],'SkateCity':['Batman: Arkham City','Skate 3'],'ResoniteMario64':['Resonite','Super Mario 64'],'Mario Mode':["Marvel's Spider-Man 2",'Super Mario 64'],'SM64 Generations':['Sonic Generations','Super Mario 64'],'OpenLara SM64':['Tomb Raider','Super Mario 64']
};
function bridgeProjectEntries(group,sheet){return group.rows.flatMap(ri=>{const row=sheet.rows[ri];if(isSection(row))return [];const detail=clean(row[2]);const sep=detail.indexOf(' — ');const title=sep>=0?detail.slice(0,sep):clean(row[0])||'Additional project';const description=sep>=0?detail.slice(sep+3):detail;return libLinks(row).map(url=>({title,url,description,...bridgeProjectMeta(description)}));});}
function bridgeFilteredProjects(group,sheet,type,status){return bridgeProjectEntries(group,sheet).filter(p=>(!type||p.type===type)&&(!status||p.status===status));}
function bridgeDirectoryGroups(pairs){return bridgeTagOptions(pairs).map(title=>{const pairings=pairs.filter(p=>bridgeTagMatch(p,title));return {title,section:'',bridgeIndividual:true,pairings,count:pairings.reduce((n,p)=>n+p.count,0),pairingCount:pairings.length};});}
function bridgeGameMatch(group,query){return bridgeSearchMatch({title:group.title,section:''},query);}
function bridgeSortGroups(groups,order){const collator=new Intl.Collator('en',{sensitivity:'base',numeric:true});return [...groups].sort((a,b)=>order==='count'?((b.pairingCount??b.count)-(a.pairingCount??a.count)||collator.compare(a.title,b.title)):order==='za'?collator.compare(b.title,a.title):collator.compare(a.title,b.title));}
function bridgeNavigateGame(game){bridgeCategory='GAMES';bridgeSearchInput.value='';bridgeGameSelect.value=game;bridgeSecondGame.value='';bridgeTypeSelect.value='';bridgeStatusSelect.value='';refreshBridgeSearch();}
function renderBridgePreviewTags(group){
 const games=group.bridgeIndividual?[...new Set(group.pairings.flatMap(bridgeGameTags))].filter(g=>g!==group.title).sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base',numeric:true})):bridgeGameTags(group);
 bridgePreviewTags.replaceChildren();bridgePreviewTags.hidden=!games.length;
 if(!games.length||group.bridgeIndividual){bridgePreviewTags.hidden=true;return;}
 bridgePreviewTags.append(libEl('span','bridge-tag-label','GAMES'));
 for(const game of games){const btn=libEl('button','',game);btn.type='button';btn.title='Show all pairings with '+game;btn.setAttribute('aria-pressed',String(bridgeGameSelect.value===game));btn.onclick=()=>bridgeNavigateGame(game);bridgePreviewTags.append(btn);}
}
function bridgeProjectCard(project){
 const entry=libEl('div','lib-resource bridge-project');entry.append(libEl('strong','',project.title));
 appendWebsiteLinks(entry,[project.url],true);
 const tags=libEl('div','bridge-project-tags');tags.append(libEl('span','bridge-meta-tag',project.type),libEl('span','bridge-meta-tag',project.status));entry.append(tags);
 entry.append(libEl('p','lib-resource-detail',project.description));
 const direction=bridgeDirections[project.title];const details=libEl('dl','bridge-project-fields');
 for(const [label,value] of [['Host game',direction?.[0]||'Not specified'],['Imported game',direction?.[1]||'Not specified'],['Multiplayer',project.multiplayer],['Requirements',project.requirements||'See project instructions']]){details.append(libEl('dt','',label),libEl('dd','',value));}
 entry.append(details);return entry;
}
function renderBridgeCollection(group,sheet,valid){
 renderBridgePreviewTags(group);libMedia.classList.add('vr-preview-media');const frame=libEl('div','lib-cover-frame bridge-preview-cover');
 const panels=group.bridgeIndividual?bridgeSingleCover(frame,group.title):bridgeCover(frame,group.title);libMedia.replaceChildren(frame);bridgeLoad(panels,valid);
 libResources.replaceChildren();libResources.scrollTop=0;
 const pairs=group.bridgeIndividual?[...group.pairings].sort((a,b)=>bridgeGameTags(a).filter(g=>g!==group.title).join(' × ').localeCompare(bridgeGameTags(b).filter(g=>g!==group.title).join(' × '),'en',{sensitivity:'base',numeric:true})):[group];const type=bridgeTypeSelect.value,status=bridgeStatusSelect.value;
 const n=pairs.reduce((sum,p)=>sum+bridgeFilteredProjects(p,sheet,type,status).length,0);
 libInfo.textContent=group.bridgeIndividual?group.pairingCount+' pairings · '+n+' mod links':n+' mod '+(n===1?'link':'links');
 libResources.append(libEl('h3','',group.bridgeIndividual?'Available crossovers · '+pairs.length:'Projects · '+n));
 for(const pair of pairs){
  const section=libEl('section','bridge-partner-block');
  if(group.bridgeIndividual){const partners=bridgeGameTags(pair).filter(g=>g!==group.title);const heading=libEl('div','bridge-partner-heading');
   for(const game of partners){const btn=libEl('button','bridge-partner-button');btn.type='button';btn.title='Browse '+game+' connections';const thumb=libEl('img','bridge-partner-thumb');thumb.alt='';thumb.loading='lazy';thumb.referrerPolicy='no-referrer';thumb.src=bridgeArtwork[game]?.fallback||makeFallbackBanner(game);btn.append(thumb,libEl('span','',game));btn.onclick=()=>bridgeNavigateGame(game);heading.append(btn);bridgeLoad([{game,img:thumb}],valid);}
   section.append(heading,libEl('div','bridge-pair-caption',pair.title));
  }
  for(const project of bridgeFilteredProjects(pair,sheet,type,status))section.append(bridgeProjectCard(project));
  libResources.append(section);
 }
}
const bridgeSearchAliases={'gta':'grand theft auto','sm64':'super mario 64','ck3':'crusader kings iii','ckiii':'crusader kings iii','cod':'call of duty','mw2':'modern warfare 2','tf2':'team fortress 2','gmod':"garry's mod",'botw':'breath of the wild','fnv':'fallout new vegas','rdr2':'red dead redemption 2','csgo':'counter strike global offensive','l4d2':'left 4 dead 2'};
function bridgeSearchNormalize(value){return String(value||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
function bridgeSearchMatch(group,query){
 const normalized=bridgeSearchNormalize(query);if(!normalized)return true;
 if(group.section==='RESOURCES')return false;
 const games=bridgePairs[group.title]||group.title.split(' × ');
 const words=normalized.split(' ').flatMap(word=>bridgeSearchNormalize(bridgeSearchAliases[word]||word).split(' '));
 const haystack=bridgeSearchNormalize([group.title,...games].join(' ')).replace(/\bgta\b/g,'grand theft auto');
 return words.every(word=>haystack.includes(word));
}
function refreshBridgeSearch(){if(bridgeTop.hidden)return;libBuilt=null;syncGameLibrary(false);}
bridgeSearchInput.addEventListener('input',refreshBridgeSearch);
for(const select of [bridgeGameSelect,bridgeSecondGame,bridgeTypeSelect,bridgeStatusSelect,bridgeSortSelect])select.addEventListener('change',refreshBridgeSearch);
bridgeSearchInput.addEventListener('keydown',e=>{if(e.key==='Escape'&&bridgeSearchInput.value){e.preventDefault();bridgeSearchInput.value='';refreshBridgeSearch();}});
function bridgeResetFilters(){bridgeSearchInput.value='';bridgeGameSelect.value='';bridgeSecondGame.value='';bridgeTypeSelect.value='';bridgeStatusSelect.value='';bridgeSortSelect.value='az';}
bridgeSearchClear.addEventListener('click',()=>{bridgeResetFilters();refreshBridgeSearch();bridgeSearchInput.focus();});

const vrNav=libEl('div','hb-categories vr-section-nav');vrNav.hidden=true;libView.prepend(vrNav);
let vrSection=null, sectionSheet=null;
const librarySectionPages=new Set(['VR MODS','CO-OP & MULTIPLAYER MODS','FAN GAMES & ROMHACKS']);
function libSectionNames(groups){return [...new Set(groups.map(g=>g.section))].filter(Boolean).sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base',numeric:true}));}
function syncGameLibrary(global){
 const sheet=db.sheets[activeSheet];const on=!global&&libraryPages.has(sheet?.name);
 libView.hidden=!on;tableShell.hidden=on;if(on)controls.hidden=true;
 const bridgeOn=on&&sheet.name===bridgeLibrary;bridgeTop.hidden=!bridgeOn;
 if(!bridgeOn){bridgeCategory='PAIRINGS';bridgeResetFilters();bridgeSearchClear.hidden=true;bridgeSearchStatus.textContent='';bridgeSearchBar.hidden=true;}

 vrNav.hidden=!on||!librarySectionPages.has(sheet.name);if(vrNav.hidden||sectionSheet!==sheet.name)vrSection=null;sectionSheet=vrNav.hidden?null:sheet.name;
 setBridgeSourceMode(bridgeOn&&bridgeCategory==='SOURCES');
 if(on&&libBuilt===sheet.name)return;
 // A category change must cancel previous media requests and rebuild the grid.
 libStop();libraryEpoch++;libObserver?.disconnect();libObserver=null;libBuilt=null;chosenGame=null;displayedGame=null;libGrid.replaceChildren();libResources.replaceChildren();bridgeSourceList.replaceChildren();
 if(!on)return;
 libBuilt=sheet.name;const epoch=libraryEpoch;const rom=sheet.name===romLibrary||sheet.name==='CONSOLE MODDING';const allGroups=[...gameGroups(sheet).values()];const sectionOrder=libSectionNames(allGroups);const collator=new Intl.Collator('en',{sensitivity:'base',numeric:true});allGroups.sort((a,b)=>sectionOrder.indexOf(a.section)-sectionOrder.indexOf(b.section)||collator.compare(a.title,b.title));let groups=allGroups;
 if(librarySectionPages.has(sheet.name)){
  const sections=libSectionNames(allGroups);if(!sections.includes(vrSection))vrSection=sections[0];
  vrNav.setAttribute('aria-label','Resource categories');vrNav.replaceChildren();for(const section of sections){const btn=libEl('button','hb-category');btn.type='button';btn.setAttribute('aria-pressed',String(vrSection===section));btn.append(libEl('span','',section),libEl('span','hb-count',String(allGroups.filter(g=>g.section===section).length)));btn.onclick=()=>{vrSection=section;libBuilt=null;syncGameLibrary(false)};vrNav.append(btn);}
  groups=allGroups.filter(g=>g.section===vrSection);
 }
 if(bridgeOn){
  const allPairs=allGroups.filter(g=>g.section!=='RESOURCES');const sources=allGroups.filter(g=>g.section==='RESOURCES');
  const games=bridgeTagOptions(allPairs);const selectedGame=bridgeGameSelect.value,secondGame=bridgeSecondGame.value;
  for(const [select,placeholder,selected] of [[bridgeGameSelect,'Game 1 · Any',selectedGame],[bridgeSecondGame,'Game 2 · Any',secondGame]]){
   select.replaceChildren(new Option(placeholder,''),...games.map(game=>new Option(game+' ('+allPairs.filter(g=>bridgeTagMatch(g,game)).length+')',game)));
   select.value=games.includes(selected)?selected:'';
  }
  bridgeCategories.replaceChildren();
  for(const [key,label,count] of [['PAIRINGS','ALL PAIRINGS',allPairs.length],['GAMES','GAMES',games.length],['SOURCES','SOURCES',sources.reduce((n,g)=>n+g.count,0)]]){const btn=libEl('button','hb-category');btn.type='button';btn.setAttribute('aria-pressed',String(bridgeCategory===key));btn.append(libEl('span','',label),libEl('span','hb-count',String(count)));btn.onclick=()=>{if(bridgeCategory===key)return;bridgeCategory=key;refreshBridgeSearch();};bridgeCategories.append(btn);}
  bridgeSearchBar.hidden=bridgeCategory==='SOURCES';
  if(bridgeCategory==='SOURCES'){renderBridgeSourceList(sources,sheet);return;}
  const query=bridgeSearchInput.value.trim(),first=bridgeGameSelect.value,second=bridgeSecondGame.value,type=bridgeTypeSelect.value,status=bridgeStatusSelect.value;
  const matchingPairs=allPairs.filter(g=>(!first||!second||first!==second)&&bridgeSearchMatch(g,query)&&bridgeTagMatch(g,first)&&bridgeTagMatch(g,second)&&bridgeFilteredProjects(g,sheet,type,status).length);
  if(bridgeCategory==='GAMES'){
   groups=bridgeDirectoryGroups(matchingPairs);
   if(first)groups=groups.filter(g=>g.title===first);
   else if(second)groups=groups.filter(g=>g.title===second);
   else if(query){const direct=groups.filter(g=>bridgeGameMatch(g,query));if(direct.length)groups=direct;}
  }else groups=matchingPairs.map(g=>({...g,count:bridgeFilteredProjects(g,sheet,type,status).length}));
  groups=bridgeSortGroups(groups,bridgeSortSelect.value);
  bridgeSearchClear.hidden=!query&&!first&&!second&&!type&&!status&&bridgeSortSelect.value==='az';
  const modCount=matchingPairs.reduce((n,g)=>n+bridgeFilteredProjects(g,sheet,type,status).length,0);
  bridgeSearchStatus.textContent=(bridgeCategory==='GAMES'?groups.length+' of '+games.length+' games · ':'')+matchingPairs.length+' of '+allPairs.length+' pairings · '+modCount+' mod links';
  if(!groups.length)libGrid.append(libEl('p','bridge-search-empty','No matching '+(bridgeCategory==='GAMES'?'games':'game pairings')+'. Try another game or reset the filters.'));
 }
 libGrid.scrollTop=0;libGrid.scrollLeft=0;libTitle.textContent='Choose a collection';libInfo.classList.remove('is-resource-count');libInfo.textContent=groups.length+' collections · Hover for full details, click to select';chosenGame=null;
 const valid=card=>epoch===libraryEpoch&&!libView.hidden&&card.isConnected;
 const load=card=>{if(sheet.name===bridgeLibrary){bridgeLoad(card.bridgePanels,()=>valid(card));return;}if(sheet.name===romLibrary){loadRomCollection(card.querySelector('.lib-cover-frame'),card.libraryArtwork,card.querySelector('.lib-card-title').textContent,()=>valid(card));return;}for(const {image,title,explicit} of card.libraryArtwork){if(sheet.name==='VR MODS'&&vrProjectCovers[title])vrPicture(image,title,()=>valid(card));else libPicture(image,title,true,()=>valid(card),rom||title==='Super Mario 64',sheet.name==='VR MODS'&&vrGameTitles.has(title)?vrGameArtwork(title):explicit)}};
 const io=libObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){io.unobserve(e.target);load(e.target)}},{root:libGrid,rootMargin:'250px'}):null;
 let lastSection=null;
 for(const group of groups){
  if(!bridgeOn&&group.section&&group.section!==lastSection){libGrid.append(libEl('div','lib-section-label',group.section));lastSection=group.section;}
  const card=libEl('button','lib-card');card.type='button';card.setAttribute('aria-pressed','false');
  const frame=libEl('div','lib-cover-frame');
  if(sheet.name===romLibrary)frame.classList.add('rom-cover-fit');
  const strip=rom?GAME_BANNERS.coverStrips?.[group.title]:null;
  const vrProject=sheet.name==='VR MODS'?vrProjectCovers[group.title]:null;const slotMaker=vrProject?vrCoverSlot:libCoverSlot;
  const covers=sheet.name===bridgeLibrary?[]:sheet.name==='VR MODS'&&Object.hasOwn(vrDualCollections,group.title)?vrDualCover(frame,group.title):strip?.length?strip.map(url=>slotMaker(group.title,[url])):(group.title==='Fallout 3 / Fallout: New Vegas'?['Fallout 3','Fallout: New Vegas']:[group.title]).map(t=>slotMaker(t));
  if(covers.length>1){frame.classList.add('lib-multi-cover');frame.style.setProperty('--cover-count',covers.length)}
  else if(sheet.name==='MODLISTS & TOTAL CONVERSION MODS'||(sheet.name==='VR MODS'&&vrGameTitles.has(group.title)))frame.classList.add('lib-portrait-fit');
  const coverUrl=modlistCover(sheet,group.title);
  for(const {slot,image} of covers){
   if(coverUrl){
    image.src=coverUrl;
    image.dataset.source=coverUrl;
    image.dataset.ready='true';
    image.style.objectFit='contain';
   }
   frame.append(slot);
  }
  if(sheet.name===bridgeLibrary)card.bridgePanels=group.bridgeIndividual?bridgeSingleCover(frame,group.title):bridgeCover(frame,group.title);
  if(vrProject)card.classList.add('vr-project-card');
  card.libraryArtwork=coverUrl?[]:covers;card.append(frame,libEl('span','lib-card-title',group.title),libEl('span','lib-card-count',group.bridgeIndividual?group.pairingCount+' '+(group.pairingCount===1?'pairing':'pairings'):group.count+' '+(group.count===1?'resource':'resources')));
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(previewTimer);if(displayedGame!==group)previewTimer=setTimeout(()=>{if(valid(card)&&card.matches(':hover'))libPreview(group,sheet,true)},150)});
  card.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')libRestoreSelection(sheet,groups.length)});
  card.addEventListener('focus',()=>{if(!card.matches(':focus-visible'))return;clearTimeout(previewTimer);if(displayedGame!==group)previewTimer=setTimeout(()=>{if(valid(card)&&document.activeElement===card)libPreview(group,sheet,false)},180)});
  card.addEventListener('blur',()=>{if(!card.matches(':hover'))libRestoreSelection(sheet,groups.length)});card.onclick=()=>{clearTimeout(previewTimer);libSelect(group,sheet,card)};
  libGrid.append(card);if(io)io.observe(card);else load(card);
  if(bridgeOn&&groups.length===1){chosenGame=group;card.setAttribute('aria-pressed','true');libPreview(group,sheet,false);}
 }
}
// app.js initializes before this module.
syncGameLibrary(!!$('searchInput').value.trim());
