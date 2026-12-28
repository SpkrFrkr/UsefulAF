// Game artwork sources. Direct HTTPS image URLs; no API keys required.
const GAME_BANNERS = {
  "modlistCovers": {
    "Gothic II": "./site-content/assets/library/modlists/gothic-ii.png",
    "Arcanum: Of Steamworks and Magick Obscura": "./site-content/assets/library/modlists/arcanum-of-steamworks-and-magick-obscura.jpeg",
    "Diablo: Hellfire": "./site-content/assets/library/modlists/diablo-hellfire.jpeg",
    "Duke Nukem 3D": "./site-content/assets/library/modlists/duke-nukem-3d.png",
    "Final Fantasy Tactics": "./site-content/assets/library/modlists/final-fantasy-tactics.jpeg",
    "Grid": "./site-content/assets/library/modlists/grid.png",
    "Halo 4": "./site-content/assets/library/modlists/halo-4.png",
    "Halo 3: ODST": "./site-content/assets/library/modlists/halo-3-odst.png",
    "Homeworld 2": "./site-content/assets/library/modlists/homeworld-2.jpeg",
    "Knights of Honor": "./site-content/assets/library/modlists/knights-of-honor.png",
    "Peak": "./site-content/assets/library/modlists/peak.jpg",
    "Star Wars Empire at War Gold Pack": "./site-content/assets/library/modlists/star-wars-empire-at-war-gold-pack.jpeg",
    "Star Wars Jedi Knight Jedi Academy": "./site-content/assets/library/modlists/star-wars-jedi-knight-jedi-academy.jpeg",
    "Star Wars Jedi Knight: Jedi Academy": "./site-content/assets/library/modlists/star-wars-jedi-knight-jedi-academy.jpeg",
    "Star Wars Jedi Knight Mysteries of the Sith": "./site-content/assets/library/modlists/star-wars-jedi-knight-mysteries-of-the-sith.jpeg",
    "Star Wars X-Wing Alliance": "./site-content/assets/library/modlists/star-wars-x-wing-alliance.png",
    "The Elder Scrolls: Oblivion – Remastered": "./site-content/assets/library/modlists/the-elder-scrolls-oblivion-remastered.webp",
    "Warlords Battlecry III": "./site-content/assets/library/modlists/warlords-battlecry-iii.jpeg"
  },
  "steamAppIds": {
    "Hawken": 271290,
    "BioShock Remastered Trilogy": 409710,
    "Bioshock Remastered Trilogy": 409710,
    "Call of Duty: Modern Warfare 2": 10180,
    "Dead Space 2": 47780,
    "Queen's Domain": 1799840,
    "Borderlands 2": 49520,
    "Star Wars: Galactic Racer": 4078430,
    "Sea Power": 1286220,
    "Red Dead Redemption (2024)": 2668510,
    "Red Dead Redemption 2": 1174180,
    "Crimson Desert": 3321460,
    "Warhammer 40,000: Space Marine 2": 2183900,
    "Manhunt": 12130,
    "Grand Theft Auto IV": 12210,
    "Cloudpunk": 746850,
    "Dragon Ball: Sparking! ZERO": 1790600,
    "Ghost of Tsushima": 2215430,
    "Star Wars: Republic Commando": 6000,
    "Kingdom Come: Deliverance II": 1771300,
    "Kingdom Come: Deliverance": 379430,
    "Project Zomboid": 108600,
    "Ghost Recon: Breakpoint": 2231380,
    "Baldur's Gate 3": 1086940,
    "Resident Evil 4 (2023)": 2050650,
    "The Last of Us: Part 1": 1888930,
    "The Last of Us: Part 2 Remastered": 2531310,
    "Marvel's Spider-Man 2": 2651280,
    "Marvel's Spider-Man Remastered": 1817070,
    "Mortal Kombat 1": 1971870,
    "Mortal Kombat 11": 976310,
    "Dead Space Remake (2023)": 1693980,
    "Days Gone": 1259420,
    "Watch Dogs 2": 447040,
    "Batman: Arkham Knight": 208650,
    "SOMA": 282140,
    "Metal Gear Solid 3: Snake Eater": 2131650,
    "Spider-Man Remastered": 1817070,
    "Forza Horizon 5": 1551360,
    "Forza Horizon 6": 2483190,
    "F.E.A.R.": 21090,
    "Outer Wilds": 753640,
    "Age of Empires III": 105450,
    "Arcanum: Of Steamworks and Magick Obscura": 500810,
    "ARMA 2": 33900,
    "ARMA 3": 107410,
    "ARK: Survival Ascended": 2399830,
    "Arx Fatalis": 1700,
    "BATTLETECH": 637090,
    "Blade & Sorcery": 629730,
    "Call To Arms": 302670,
    "Call to Arms – Gates of Hell: Osfront": 400750,
    "Civilization III": 3910,
    "Civilization IV: Beyond the Sword": 8800,
    "Civilization V": 8930,
    "Civilization VI": 289070,
    "Command & Conquer : Remastered Collection": 1213210,
    "Command & Conquer – Generals: Zero Hour": 2732960,
    "Command & Conquer – Red Alert 3": 17480,
    "Command & Conquer – Tiberium Wars": 24790,
    "Command & Conquer – Tiberium Wars: Kane’s Wraith": 24810,
    "Company of Heroes": 228200,
    "Conan Exiles": 440900,
    "Crusader Kings II": 203770,
    "Crusader Kings III": 1158310,
    "Cyberpunk 2077": 1091500,
    "Duke Nukem 3D": 225140,
    "Dark Souls 3": 374320,
    "Dead Island": 91310,
    "Dead Island Definitive Edition": 383150,
    "Deus Ex": 6910,
    "DCS": 223750,
    "Dragon Age: Origins": 47810,
    "Dungeon Siege": 39190,
    "Dying Light": 239140,
    "Dying Light 2": 534380,
    "Easy Red 2": 1324780,
    "Elden Ring": 1245620,
    "The Elder Scrolls: Morrowind": 22320,
    "The Elder Scrolls: Oblivion": 22330,
    "The Elder Scrolls: Oblivion – Remastered": 2623190,
    "The Elder Scrolls: Skyrim": 72850,
    "The Elder Scrolls: Skyrim VR": 611670,
    "Faster Than Light": 212680,
    "Fallout Tactics: Brotherhood of Steel": 38420,
    "Fallout 2": 38410,
    "Fallout 3": 22370,
    "Fallout: New Vegas": 22380,
    "Fallout 4": 377160,
    "Fallout 4 VR": 611660,
    "Far Cry": 13520,
    "Far Cry 2": 19900,
    "Far Cry 3": 220240,
    "Far Cry 5": 552520,
    "Final Fantasy VII (7)": 39140,
    "Final Fantasy VIII (8)": 39150,
    "Final Fantasy IX (9)": 377840,
    "Gothic 2": 39510,
    "Gothic II": 39510,
    "Gothic 3": 39500,
    "Grand Theft Auto: San Andreas": 12120,
    "Grand Theft Auto V": 271590,
    "Grid": 12750,
    "Grim Dawn": 219990,
    "GTFO": 493520,
    "Half Life": 70,
    "Half Life 2": 220,
    "Half Life 2: Episode Two": 420,
    "Black Mesa ( Fan remake of Half-Life )": 362890,
    "Half-Life: Alyx": 546560,
    "Halo: The Master Chief Collection": 976730,
    "Halo Wars Definitive Edition": 459220,
    "Hatred": 341940,
    "Hearts of Iron IV": 394360,
    "Hollow Knight": 367520,
    "Homeworld Remastered": 244160,
    "Insurgency": 222880,
    "Insurgency: Sandstorm": 581320,
    "Kenshi": 233860,
    "Knights of Honor": 25830,
    "Mass Effect: Legendary Edition": 1328670,
    "Max Payne": 12140,
    "Mech Warrior 5: Mercenaries": 784080,
    "Men of War: Assault Squad 2": 244450,
    "Mount & Blade: Warband": 48700,
    "Mount & Blade II: Bannerlord": 261550,
    "Neverwinter Nights": 704450,
    "Peak": 3527290,
    "Portal 2": 620,
    "Quake": 2310,
    "REPO": 3241660,
    "Return to Castle Wolfenstein": 9010,
    "Rimworld": 294100,
    "Risen 3: Titan Lords": 249230,
    "Stalker: Call of Pripyat": 41700,
    "Stalker: Shadow of Chernobyl": 4500,
    "Sekiro": 814380,
    "Starbound": 211820,
    "Stardew Valley": 413150,
    "Star Wars Battlefront": 1058020,
    "Star Wars Battlefront II ( 2005 )": 6060,
    "Star Wars Battlefront II ( EA 2017 )": 1237950,
    "Star Wars Empire at War Gold Pack": 32470,
    "Star Wars Galactic Battlegrounds Saga": 356500,
    "Star Wars Jedi Knight Jedi Academy": 6020,
    "Star Wars Jedi Knight: Jedi Academy": 6020,
    "IL-2: Sturmovik": 307960,
    "Star Wars Jedi Knight Dark Forces II": 32380,
    "Star Wars Jedi Knight Mysteries of the Sith": 32390,
    "Star Wars Knights of the Old Republic": 32370,
    "Star Wars Knights of the Old Republic II": 208580,
    "Star Wars X-Wing Alliance": 361670,
    "Starfield": 1716740,
    "Sins of a Solar Empire: Rebellion": 204880,
    "Sins of a Solar Empire II": 1575940,
    "Supreme Commander Forged Alliance": 9420,
    "Squad": 393380,
    "Thief 2": 211740,
    "Terraria": 105600,
    "Terminator: Dark Fate – Defiance": 1839950,
    "Total War: Rome": 4760,
    "Total War: Rome Remastered": 885970,
    "Total War: Rome II – Emperor Edition": 214950,
    "Medieval II: Total War: Kingdoms": 4700,
    "Empire: Total War": 10500,
    "Total War: Attila": 325610,
    "Napolean: Total War": 34030,
    "Total War: Shogun 2": 34330,
    "Total War: Warhammer 3": 1142710,
    "A Total War Saga: Throne of Britannia": 712100,
    "A Total War Saga: TROY": 1099410,
    "Titanfall 2": 1237970,
    "Undertale": 391540,
    "Unreal Tournament 2004": 13230,
    "Valheim": 892970,
    "V Rising": 1604030,
    "Warhammer 40K: Dawn of War": 4570,
    "Warhammer 40K: Dawn of War II": 15620,
    "Warhammer 40K: Dawn of War III": 285190,
    "Warlords Battlecry III": 433280,
    "Watch Dogs": 243470,
    "Watchdogs 2": 447040,
    "The Witcher 3": 292030,
    "X3: Terran Conflict": 2820,
    "X4: Foundations": 392160,
    "XCOM": 200510,
    "XCOM 2": 268500,
    "Battlefield 3": 1238820,
    "Dark Souls 2": 236430,
    "Command & Conquer – Tiberian Sun": 2229880,
    "Command & Conquer – Renegade": 2229890,
    "Command & Conquer – Red Alert 2": 2229850,
    "Escape from Tarkov": 3932890,
    "Falcon 4.0": 429530,
    "Final Fantasy Tactics": 1004640,
    "Kingdom Hearts": 2552430,
    "Alien Swarm": 630,
    "Command & Conquer - Renegade": 2229890,
    "Doom II": 2300,
    "Doom 3": 9050,
    "Stalker": 4500,
    "Neverwinter Nights 2": 2738630,
    "Empires": 17740,
    "OpenTTD ( Transport Tycoon Deluxe )": 1536610,
    "WWII Online": 251950,
    "The Elder Scrolls: Daggerfall": 1812390,
    "Halo: Combat Evolved Anniversary": 1064221,
    "Halo 3: ODST": 1064272,
    "Halo 4": 1064273,
    "Age of Empires III Definitive Edition": 933110,
    "Freespace Open Source": 273620,
    "Stellaris Galaxy Edition": 281990,
    "Age of Empires II: Definitive Edition": 813780,
    "Max Payne 2": 12150,
    "Max Payne 3": 204100,
    "Metal Gear Solid V: The Phantom Pain": 287700,
    "Weird West": 1097350,
    "A Hat In Time": 253230,
    "Armored Core VI": 1888160,
    "BeamNG": 284160,
    "BlackMesa": 362890,
    "Bomb Rush Cyberfunk": 1353230,
    "Content Warning": 2881650,
    "Crysis": 17300,
    "Dark Messiah of Might and Magic": 2100,
    "Dark Souls Remastered": 570940,
    "Devil May Cry 5": 601150,
    "Doom Eternal": 782330,
    "Dyson Sphere Program": 1366540,
    "Gothic": 65540,
    "Grand Theft Auto III": 12100,
    "Grand Theft Auto: Vice City": 12110,
    "Hades": 1145360,
    "Hogwarts Legacy": 990080,
    "Noita": 881100,
    "Read Dead Redemption 2": 1174180,
    "Subnautica": 264710,
    "Subnautica: Below Zero": 848450,
    "Return To Castle Wolfenstein": 9010,
    "Lambda1VR ( Half-Life )": 70,
    "Lambda2VR ( Half-Life2 )": 220,
    "Metro 2033": 286690,
    "Metro Exodus": 412020,
    "Helldivers 2": 553850,
    "Black Mesa": 362890,
    "Big Walk": 1478500,
    "Mirror's Edge": 17410,
    "Gears of War: E-Day": 3010850,
    "Gears of War: Reloaded": 2523720,
    "Dishonored": 205100,
    "Bioshock Remastered": 409710,
    "Earth Defense Force 6": 2291060,
    "Star Wars: Episode 1 Racer": 808910,
    "Sons of the Forest": 1326470,
    "Resident Evil 9: Requiem": 3764200,
    "Resident Evil 4": 2050650,
    "Resident Evil 3": 952060,
    "Resident Evil 2": 883710,
    "R.E.P.O.": 3241660,
    "Ready or Not": 1144200,
    "Raft": 648800,
    "My Friendly Neighborhood": 1574260,
    "Mass Effect Legendary Edition Trilogy": 1328670,
    "Left 4 Dead 2": 550,
    "F.E.A.R. 2: Project Origin": 16450,
    "Escape From Tarkov": 3932890,
    "Call of Duty: World at War": 10090,
    "Call of Duty 4: Modern Warfare": 7940,
    "7 Days to Die": 251570,
    "Alien: Isolation": 214490,
    "Doom (2016)": 379720,
    "Resident Evil 7: Biohazard": 418370,
    "Ghost Recon: Wildlands": 460930,
    "Crysis (2007)": 17300,
    "Lethal Company": 1966720,
    "Deep Rock Galactic": 548430,
    "Risk of Rain 2": 632360,
    "ULTRAKILL": 1229490,
    "Garry's Mod": 4000,
    "PEAK": 3527290,
    "Scrap Mechanic": 387990,
    "Slime Rancher": 433340,
    "Gunfire Reborn": 1217060,
    "Alan Wake": 108710,
    "Amnesia: The Dark Descent": 57300,
    "Detroit: Become Human": 1222140,
    "Outlast": 238320,
    "Penumbra: Overture": 22180,
    "Dark Souls III": 374320,
    "Doom 3: BFG Edition": 208200,
    "The Elder Scrolls III: Morrowind": 22320,
    "Deus Ex: Human Revolution": 238010,
    "Uncharted 4: Legacy of Thieves Collection": 1659420,
    "Doom 3 Source Port": 9050,
    "FreeSpace Open Installer / Manager": 273620,
    "FreeSpace Fan Games": 273620,
    "The Witcher 3: Wild Hunt": 292030,
    "Firewatch": 383870,
    "The Stanley Parable": 1703340,
    "Simutrans": 434520,
    "OpenMW Modding Resources": 22320
  },
  "inlineHeadings": [
    "*These 2 overhaul mods below work in synchrony*",
    "A Dance with Rogues 2.0",
    "Swordflight",
    "The Aielund Saga Act IV: The Fall of Aielund",
    "Demonheart ( NSFW )",
    "The Wink & Kiss ( NSFW )",
    "Tales from the Lake of Sorrows",
    "RUN THESE NEXT 2 TOGETHER",
    "Clone Hero Song Resources",
    "Resources — BFME I, II & Rise of the Witch King"
  ],
  "customUrls": {
    "Dead Space 2": ["https://gandoriongames.com/cdn/shop/products/Dead_Space_2_Microsoft_Xbox_360_Game.jpg?v=1776037345"],
    "Grand Theft Auto: San Andreas Definitive Edition": ["https://cdn2.steamgriddb.com/grid/e08c205c6bcf1885279ca5704eddcfa7.png"],
    "Mario Kart Wii": ["https://i5.walmartimages.com/asr/ed635b86-e0dd-4cf7-9daa-aeb1c27b74d8.a73e75b4c9ccef4144edb4cf7539284c.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768"],
    "S.T.A.L.K.E.R. Anomaly": ["https://cdn.steamgriddb.com/grid/d34f3f49ddbbc3e787524ba2289dc643.png"],
    "Virtua Cop 2": ["https://i.ebayimg.com/images/g/VgMAAOSwEMFje~8w/s-l1200.jpg"],
    "Black": ["https://m.gjcdn.net/fireside-post-image/900/49176600-rxxugrcj-v4.webp"],
    "Metal Gear Solid 4: Guns of the Patriots": ["https://www.audioholics.com/news/metal-gear-solid-4/image_large2"],
    "Resonance: A Plague's Tale": ["https://www.weareplaystation.fr/api/upload/media/post/0006/97/5d8bd4e8e1db9193d9b99c4b07c0a2f37c63c345.jpg"],
    "Dirt Town": ["https://opengraph.githubassets.com/1/Laffer/DirtTownVR"],
    "Age of Empires III: The Asian Dynasties": [
      "https://images.launchbox-app.com/b2e87f40-4bf1-4232-ab25-a26e13de825b.png",
      "https://i.ebayimg.com/00/s/MTUwMFgxNTAw/z/egwAAOSwMQhh4uO9/%24_12.JPG?set_id=880000500F"
    ],
    "Age of Empires III Definitive Edition": [
      "./site-content/assets/banners/age-of-empires-iii-definitive-edition.png"
    ],
    "The Elder Scrolls: Oblivion – Remastered": [
      "./site-content/assets/banners/oblivion-remastered.png"
    ],
    "Peak": [
      "./site-content/assets/banners/peak.png"
    ],
    "Bloodborne": [
      "https://media.fromsoftware.jp/fromsoftware/jp/static/img/top/sp/banner/bb.jpg",
      "https://static.nexilia.it/mangaforever/2016/03/Bloodborne-15.jpg",
      "https://cdn2.steamgriddb.com/hero/7500f543d4d00b34abc82287370d1b5d.jpg",
      "https://imagenes.hobbyconsolas.com/files/image_1920_1080/uploads/imagenes/2023/04/25/690d6659d9fbc.png",
      "https://image.api.playstation.com/vulcan/img/rnd/202010/2614/O2Z66UWrZH8zcejxopwWxhGu.png"
    ],
    "Diablo: Hellfire": [
      "https://images.gog-statics.com/2a351ec2315d2b082c120a1499434480758e56603d2cf21a93e544300c0f3829.jpg",
      "https://i.computer-bild.de/imgs/1/1/3/7/4/4/9/9/Diablo-1024x576-c06c4348ed4691a1.jpg?impolicy=full_content",
      "https://tm.ibxk.com.br/2019/06/05/05151241067152.jpg",
      "https://cdn.mobygames.com/covers/5880244-diablo-hellfire-windows-front-cover.jpg"
    ],
    "Cyberpunk 2077": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/e9047d8ec47ae3d94bb8b464fb0fc9e9972b4ac7/header.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/CP2077LOGO.jpg/3840px-CP2077LOGO.jpg",
      "https://images.gog-statics.com/c75e674590b8947542c809924df30bbef2190341163dd08668e243c266be70c5.jpg",
      "https://images.pushsquare.com/c1143ad56a9e2/1280x720.jpg"
    ],
    "Minecraft": [
      "https://www.minecraft.net/content/dam/minecraftnet/franchise/experiments/1346877/Bento_Slot-1_Vanilla_1920x1080.jpg",
      "https://s7d9.scene7.com/is/image/xboxprod/GDC2024_MinecraftHero%3AImage-open-graph",
      "https://cdn2.steamgriddb.com/hero/55d7bfc270b101f7ce074ae6396e54f5.png",
      "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/OV_PMP_GameModeCarousel_Art_Slide3_Desktop1.png?v=1720768804191"
    ],
    "Neverwinter Nights 2": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2738630/333f2514318e892d1c2a383afc24c8f4485b23d1/header.jpg",
      "https://images.gog-statics.com/6765258c586b4397ea7e05273f20b59693cdbea84a7d96af102c35cab07c6339.jpg"
    ],
    "Pirates of the Caribbean": [
      "https://images.stopgame.ru/games/logos/2271/c1120x1120/3EB0KBhzMR8EH8LT2CIWOA/piraty_karibskogo_morja-square.jpg",
      "https://a.allegroimg.com/original/1152f5/28d82ed14e47b2e7fa0574fa9714/Piraci-z-Karaibow-PC-Pirates-ot-the-Caribbean-PC-CD-ROM-3"
    ],
    "Starcraft": [
      "https://img.khan.co.kr/news/2016/03/11/l_2016031101001691000127321.jpg",
      "https://ask.qcloudimg.com/http-save/yehe-1308977/t4dcm0235u.jpeg",
      "https://papik.pro/grafic/uploads/posts/2023-04/1680563787_papik-pro-p-poster-starcraft-49.jpg"
    ],
    "Starcraft 2": [
      "https://bnetcmsus-a.akamaihd.net/cms/blog_header/2g/2G4VZH5TIWJF1602720144046.jpg",
      "https://gaming-cdn.com/images/products/70/orig/starcraft-2-wings-of-liberty-pc-mac-game-battle-net-cover.jpg?v=1747207532",
      "https://media.wow-europe.com/email/2017/SCII/jan-newsletter/images/header.jpg"
    ],
    "Star Trek Armada II": [
      "https://images.gog-statics.com/8a18d4e3e5803b19f7498f1dadd3075e404d4fe179a6e50dc18506c579216e50.jpg"
    ],
    "Star Trek Bridge Commander": [
      "https://images.gog-statics.com/1f6c1f8517e9ea19b659860f77151a9ec875b41cf3dd174dbca15b49a758ed7e.jpg"
    ],
    "The Lord of the Rings The Battle for Middle Earth 1 & 2 + The Rise of the Witch King": [
      "https://www.vice.com/wp-content/uploads/sites/2/2025/04/Retro-Runback-Lord-of-the-Rings-Battle-for-Middle-Earth-II.jpg?resize=2000%2C1028",
      "https://www.speedrun.com/static/theme/qrvl9lwn/background.jpg?v=4b7d46e",
      "https://www.gry-online.pl/i/h/23/-1484122078.jpg",
      "https://typelish.com/c/WbzKdVr"
    ],
    "Escape from Tarkov": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3932890/4e3ee96a0776b20386d03290a7ad524d34d32d0e/header.jpg"
    ],
    "Final Fantasy Tactics": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1004640/2d8e4389e157b62f07bdc7c9468bf04010d574c0/header.jpg"
    ],
    "Falcon 4.0": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/429530/c7633d149013580bb5b6ab31d73f087a203a8b62/header.jpg"
    ],
    "Pokémon Crystal Version": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Color/master/Named_Boxarts/Pokemon%20-%20Crystal%20Version%20%28USA%29.png"
    ],
    "Pokémon Emerald Version": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Boxarts/Pokemon%20-%20Emerald%20Version%20%28USA%2C%20Europe%29.png"
    ],
    "Pokémon Pinball (GBC)": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Color/master/Named_Boxarts/Pokemon%20Pinball%20%28USA%2C%20Australia%29%20%28Rumble%20Version%29%20%28SGB%20Enhanced%29%20%28GB%20Compatible%29.png"
    ],
    "Banjo Kazooie": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Banjo-Kazooie%20%28USA%29.png"
    ],
    "Super Mario 64": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Super%20Mario%2064%20%28USA%29.png"
    ],
    "F-ZERO": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Super_Nintendo_Entertainment_System/master/Named_Boxarts/F-Zero%20%28USA%29.png"
    ],
    "Super Smash Bros Brawl": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Wii/master/Named_Boxarts/Super%20Smash%20Bros.%20Brawl%20%28USA%29.png"
    ],
    "Altered Beast Remake": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Sega_-_Mega_Drive_-_Genesis/master/Named_Boxarts/Altered%20Beast%20%28USA%2C%20Europe%29.png"
    ],
    "0 A.D. ( Ancient Warfare )": [
      "https://play0ad.com/wp-content/uploads/2014/10/Empires-Ascendant-2048.png"
    ],
    "OpenTyrian ( Tyrian )": [
      "https://raw.githubusercontent.com/wiki/opentyrian/opentyrian/opentyrian_torm.png"
    ],
    "OpenTTD ( Transport Tycoon Deluxe )": [
      "https://www.openttd.org/screenshots/1.9-alexthedacian_1.png"
    ],
    "Halo: Combat Evolved": [
      "https://images.launchbox-app.com/3c4cc1f6-051a-43f5-b904-b60eed55b074.jpg",
      "https://images.launchbox-app.com/7999f4b1-2dcb-4be1-b410-936c7c2a2fdb.jpg"
    ],
    "Halo: Combat Evolved Anniversary": [
      "https://cdn.suwalls.com/wallpapers/games/halo-combat-evolved-anniversary-10365-1920x1200.jpg",
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1064221/header.jpg?t=1634231276"
    ],
    "Halo 3: ODST": [
      "https://images.launchbox-app.com/r2_c25903e1-130e-4aad-8832-3281809c6e61.png",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1064272/header.jpg?t=1634231263"
    ],
    "Halo 4": [
      "https://images.launchbox-app.com/r2_a5a601a0-c11c-43ea-802d-ee90b1f7ea4a.png",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1064273/header.jpg?t=1634239399"
    ],
    "Homeworld 2": [
      "https://images.launchbox-app.com/bbc0c544-7539-4e6d-92d9-071dc2fd88c2.jpg",
      "https://images.launchbox-app.com/ed75663c-8244-4008-8f5a-654a362f7997.jpg"
    ],
    "Total War: Rome II": [
      "https://m.media-amazon.com/images/M/MV5BZjg3NWFhZWMtNTg0ZC00ZDdmLWFhNGUtNWZmYWIxMDcxYmYzXkEyXkFqcGc%40._V1_.jpg",
      "https://images.launchbox-app.com/c7e7682a-b776-4a2c-9216-412b178571f3.jpg"
    ],
    "Total War: Rome II – Emperor Edition": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214950/header.jpg?t=1768912466",
      "https://images.launchbox-app.com/b5ec6eb1-4e1d-44bb-9677-d5ea7ecf8eaf.jpg"
    ],
    "Fallout 3": [
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22370/header.jpg?t=1732208097"
    ],
    "Fallout: New Vegas": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/header.jpg?t=1765992876"
    ],
    "Need for Speed: Underground 2": [
      "https://images.launchbox-app.com/r2_cc9b4e7b-faad-4507-af27-179b64c03794.jpg",
      "https://images.launchbox-app.com/d17ce24a-ca99-40a2-94fa-330708c82d9f.jpg"
    ],
    "The Battle for Middle Earth – Reforged": [
      "https://www.vice.com/wp-content/uploads/sites/2/2025/04/Retro-Runback-Lord-of-the-Rings-Battle-for-Middle-Earth-II.jpg?resize=2000%2C1028",
      "https://www.speedrun.com/static/theme/qrvl9lwn/background.jpg?v=4b7d46e",
      "https://www.gry-online.pl/i/h/23/-1484122078.jpg",
      "https://typelish.com/c/WbzKdVr"
    ]
  },
  "coverPages": {
    "The Legend of Zelda: Breath of the Wild": "The Legend of Zelda: Breath of the Wild",
    "The Legend of Zelda: Ocarina of Time": "The Legend of Zelda: Ocarina of Time",
    "The Legend of Zelda: The Wind Waker": "The Legend of Zelda: The Wind Waker",
    "The Legend of Zelda: Twilight Princess": "The Legend of Zelda: Twilight Princess",
    "Hytale": "Hytale",
    "Bloodborne": "Bloodborne",
    "Diablo: Hellfire": "Diablo: Hellfire",
    "Minecraft": "Minecraft",
    "Pirates of the Caribbean": "Pirates of the Caribbean (video game)",
    "Starcraft": "StarCraft (video game)",
    "Starcraft 2": "StarCraft II: Wings of Liberty",
    "Star Trek Armada II": "Star Trek: Armada II",
    "Star Trek Bridge Commander": "Star Trek: Bridge Commander",
    "The Lord of the Rings The Battle for Middle Earth 1 & 2 + The Rise of the Witch King": "The Lord of the Rings: The Battle for Middle-earth II",
    "Cyberpunk 2077": "Cyberpunk 2077",
    "Escape from Tarkov": "Escape from Tarkov",
    "Falcon 4.0": "Falcon 4.0",
    "Final Fantasy Tactics": "Final Fantasy Tactics",
    "Kingdom Hearts": "Kingdom Hearts (video game)",
    "Neverwinter Nights 2": "Neverwinter Nights 2",
    "Pokémon Red / Blue / Yellow Version": "Pokémon Red and Blue",
    "Pokémon Crystal Version": "Pokémon Crystal",
    "Pokémon FireRed / LeafGreen Version": "Pokémon FireRed and LeafGreen",
    "Pokémon Emerald Version": "Pokémon Emerald",
    "Pokémon Black Version 2 / White Version 2": "Pokémon Black 2 and White 2",
    "Pokémon Pinball (GBC)": "Pokémon Pinball",
    "Pokémon Brilliant Diamond / Shining Pearl": "Pokémon Brilliant Diamond and Shining Pearl",
    "0 A.D. ( Ancient Warfare )": "0 A.D. (video game)",
    "Alien Swarm": "Alien Swarm",
    "Altered Beast Remake": "Altered Beast",
    "Banjo Kazooie": "Banjo-Kazooie",
    "Battlefield 2": "Battlefield 2",
    "Beyond All Reason": "Beyond All Reason",
    "C-EVO": "C-evo",
    "Clone Hero": "Clone Hero",
    "Command & Conquer - Renegade": "Command & Conquer: Renegade",
    "CorsixTH ( Theme Hospital )": "Theme Hospital",
    "Diablo 2": "Diablo II",
    "Doom / Zdoom": "Doom (1993 video game)",
    "Doom II": "Doom II",
    "Doom 3": "Doom 3",
    "The Elder Scrolls: Daggerfall": "The Elder Scrolls II: Daggerfall",
    "Empire Earth": "Empire Earth (video game)",
    "Empires": "Empires Mod",
    "F-ZERO": "F-Zero",
    "Free Heroes 2 ( Heroes of Might and Magic II )": "Heroes of Might and Magic II",
    "Freeciv ( Civilization )": "Freeciv",
    "Freecol ( Colonization )": "FreeCol",
    "Fate of the Galaxy ( Star Wars built in the FSO engine )": "Fate of the Galaxy",
    "GoldenEye: Source": "GoldenEye: Source",
    "MUGEN": "Mugen (game engine)",
    "MECH WARRIOR: LIVING LEGENDS": "MechWarrior: Living Legends",
    "Mega Man Maker": "Mega Man Maker",
    "Mother 4": "Oddity (video game)",
    "Nazi Zombies Portable ( Call of Duty: Zombies demake )": "Nazi Zombies Portable",
    "OpenLara ( Tomb Raider )": "Tomb Raider (1996 video game)",
    "OpenRA ( Command & Conquer, Dune 2000 )": "OpenRA",
    "OpenRCT2 ( Rollercoaster Tycoon 2 )": "RollerCoaster Tycoon 2",
    "OpenTOMB ( Tomb Raider 1-5 )": "Tomb Raider (1996 video game)",
    "OpenTTD ( Transport Tycoon Deluxe )": "OpenTTD",
    "OpenTyrian ( Tyrian )": "OpenTyrian",
    "Richard Burns Rally": "Richard Burns Rally",
    "Star Wars Dark Forces 2 (in Unreal Engine )": "Star Wars Jedi Knight: Dark Forces II",
    "Stalker": "S.T.A.L.K.E.R.: Shadow of Chernobyl",
    "Sonic": "Sonic the Hedgehog (1991 video game)",
    "Super Mario 64": "Super Mario 64",
    "Super Smash Bros Brawl": "Super Smash Bros. Brawl",
    "World of Warcraft": "World of Warcraft",
    "Wing Commander Saga": "Wing Commander Saga",
    "WWII Online": "World War II Online",
    "YARG": "YARG",
    "Halo: Combat Evolved": "Halo: Combat Evolved",
    "Age of Empires II: The Conquerors": "Age of Empires II: The Conquerors",
    "Freespace Open Source": "FreeSpace 2",
    "Stellaris Galaxy Edition": "Stellaris (video game)",
    "Age of Empires III Definitive Edition": "Age of Empires III: Definitive Edition",
    "Age of Empires III": "Age of Empires III",
    "Arcanum: Of Steamworks and Magick Obscura": "Arcanum: Of Steamworks and Magick Obscura",
    "ARMA 2": "ARMA 2",
    "ARMA 3": "ARMA 3",
    "ARK: Survival Ascended": "ARK: Survival Ascended",
    "Arx Fatalis": "Arx Fatalis",
    "BATTLETECH": "BATTLETECH",
    "Blade & Sorcery": "Blade & Sorcery",
    "Call To Arms": "Call To Arms",
    "Call to Arms – Gates of Hell: Osfront": "Call to Arms – Gates of Hell: Osfront",
    "Civilization III": "Civilization III",
    "Civilization IV: Beyond the Sword": "Civilization IV: Beyond the Sword",
    "Civilization V": "Civilization V",
    "Civilization VI": "Civilization VI",
    "Command & Conquer : Remastered Collection": "Command & Conquer : Remastered Collection",
    "Command & Conquer – Generals: Zero Hour": "Command & Conquer – Generals: Zero Hour",
    "Command & Conquer – Red Alert 3": "Command & Conquer – Red Alert 3",
    "Command & Conquer – Tiberium Wars": "Command & Conquer – Tiberium Wars",
    "Command & Conquer – Tiberium Wars: Kane’s Wraith": "Command & Conquer – Tiberium Wars: Kane’s Wraith",
    "Company of Heroes": "Company of Heroes",
    "Conan Exiles": "Conan Exiles",
    "Crusader Kings II": "Crusader Kings II",
    "Crusader Kings III": "Crusader Kings III",
    "Duke Nukem 3D": "Duke Nukem 3D",
    "Dark Souls 3": "Dark Souls 3",
    "Dead Island": "Dead Island",
    "Dead Island Definitive Edition": "Dead Island Definitive Edition",
    "Deus Ex": "Deus Ex",
    "DCS": "DCS",
    "Dragon Age: Origins": "Dragon Age: Origins",
    "Dungeon Siege": "Dungeon Siege",
    "Dying Light": "Dying Light",
    "Dying Light 2": "Dying Light 2",
    "Easy Red 2": "Easy Red 2",
    "Elden Ring": "Elden Ring",
    "The Elder Scrolls: Morrowind": "The Elder Scrolls: Morrowind",
    "The Elder Scrolls: Oblivion": "The Elder Scrolls: Oblivion",
    "The Elder Scrolls: Oblivion – Remastered": "The Elder Scrolls: Oblivion – Remastered",
    "The Elder Scrolls: Skyrim": "The Elder Scrolls: Skyrim",
    "The Elder Scrolls: Skyrim VR": "The Elder Scrolls: Skyrim VR",
    "Faster Than Light": "Faster Than Light",
    "Fallout Tactics: Brotherhood of Steel": "Fallout Tactics: Brotherhood of Steel",
    "Fallout 2": "Fallout 2",
    "Fallout 3": "Fallout 3",
    "Fallout: New Vegas": "Fallout: New Vegas",
    "Fallout 4": "Fallout 4",
    "Fallout 4 VR": "Fallout 4 VR",
    "Far Cry": "Far Cry (video game)",
    "Far Cry 2": "Far Cry 2",
    "Far Cry 3": "Far Cry 3",
    "Far Cry 5": "Far Cry 5",
    "Final Fantasy VII (7)": "Final Fantasy VII (7)",
    "Final Fantasy VIII (8)": "Final Fantasy VIII (8)",
    "Final Fantasy IX (9)": "Final Fantasy IX (9)",
    "Gothic 2": "Gothic 2",
    "Gothic II": "Gothic 2",
    "Gothic 3": "Gothic 3",
    "Grand Theft Auto: San Andreas": "Grand Theft Auto: San Andreas",
    "Grand Theft Auto V": "Grand Theft Auto V",
    "Grid": "Grid",
    "Grim Dawn": "Grim Dawn",
    "GTFO": "GTFO",
    "Half Life": "Half Life",
    "Half Life 2": "Half Life 2",
    "Half Life 2: Episode Two": "Half Life 2: Episode Two",
    "Black Mesa ( Fan remake of Half-Life )": "Black Mesa ( Fan remake of Half-Life )",
    "Half-Life: Alyx": "Half-Life: Alyx",
    "Halo: The Master Chief Collection": "Halo: The Master Chief Collection",
    "Halo Wars Definitive Edition": "Halo Wars Definitive Edition",
    "Hatred": "Hatred",
    "Hearts of Iron IV": "Hearts of Iron IV",
    "Hollow Knight": "Hollow Knight",
    "Homeworld Remastered": "Homeworld Remastered",
    "Insurgency": "Insurgency",
    "Insurgency: Sandstorm": "Insurgency: Sandstorm",
    "Kenshi": "Kenshi",
    "Knights of Honor": "Knights of Honor",
    "Mass Effect: Legendary Edition": "Mass Effect: Legendary Edition",
    "Max Payne": "Max Payne",
    "Mech Warrior 5: Mercenaries": "Mech Warrior 5: Mercenaries",
    "Men of War: Assault Squad 2": "Men of War: Assault Squad 2",
    "Mount & Blade: Warband": "Mount & Blade: Warband",
    "Mount & Blade II: Bannerlord": "Mount & Blade II: Bannerlord",
    "Neverwinter Nights": "Neverwinter Nights",
    "Peak": "Peak",
    "Portal 2": "Portal 2",
    "Quake": "Quake",
    "REPO": "REPO",
    "Return to Castle Wolfenstein": "Return to Castle Wolfenstein",
    "Rimworld": "Rimworld",
    "Risen 3: Titan Lords": "Risen 3: Titan Lords",
    "Stalker: Call of Pripyat": "Stalker: Call of Pripyat",
    "Stalker: Shadow of Chernobyl": "Stalker: Shadow of Chernobyl",
    "Sekiro": "Sekiro",
    "Starbound": "Starbound",
    "Stardew Valley": "Stardew Valley",
    "Star Wars Battlefront": "Star Wars Battlefront",
    "Star Wars Battlefront II ( 2005 )": "Star Wars Battlefront II ( 2005 )",
    "Star Wars Battlefront II ( EA 2017 )": "Star Wars Battlefront II ( EA 2017 )",
    "Star Wars Empire at War Gold Pack": "Star Wars Empire at War Gold Pack",
    "Star Wars Galactic Battlegrounds Saga": "Star Wars Galactic Battlegrounds Saga",
    "Star Wars Jedi Knight Jedi Academy": "Star Wars Jedi Knight Jedi Academy",
    "Star Wars Jedi Knight Dark Forces II": "Star Wars Jedi Knight Dark Forces II",
    "Star Wars Jedi Knight Mysteries of the Sith": "Star Wars Jedi Knight Mysteries of the Sith",
    "Star Wars Knights of the Old Republic": "Star Wars Knights of the Old Republic",
    "Star Wars Knights of the Old Republic II": "Star Wars Knights of the Old Republic II",
    "Star Wars X-Wing Alliance": "Star Wars X-Wing Alliance",
    "Starfield": "Starfield",
    "Sins of a Solar Empire: Rebellion": "Sins of a Solar Empire: Rebellion",
    "Sins of a Solar Empire II": "Sins of a Solar Empire II",
    "Supreme Commander Forged Alliance": "Supreme Commander Forged Alliance",
    "Squad": "Squad",
    "Thief 2": "Thief 2",
    "Terraria": "Terraria",
    "Terminator: Dark Fate – Defiance": "Terminator: Dark Fate – Defiance",
    "Total War: Rome": "Total War: Rome",
    "Total War: Rome Remastered": "Total War: Rome Remastered",
    "Medieval II: Total War: Kingdoms": "Medieval II: Total War: Kingdoms",
    "Empire: Total War": "Empire: Total War",
    "Total War: Attila": "Total War: Attila",
    "Napolean: Total War": "Napolean: Total War",
    "Total War: Shogun 2": "Total War: Shogun 2",
    "Total War: Warhammer 3": "Total War: Warhammer 3",
    "A Total War Saga: Throne of Britannia": "A Total War Saga: Throne of Britannia",
    "A Total War Saga: TROY": "A Total War Saga: TROY",
    "Titanfall 2": "Titanfall 2",
    "Undertale": "Undertale",
    "Unreal Tournament 2004": "Unreal Tournament 2004",
    "Valheim": "Valheim",
    "V Rising": "V Rising",
    "Warhammer 40K: Dawn of War": "Warhammer 40K: Dawn of War",
    "Warhammer 40K: Dawn of War II": "Warhammer 40K: Dawn of War II",
    "Warhammer 40K: Dawn of War III": "Warhammer 40K: Dawn of War III",
    "Warlords Battlecry III": "Warlords Battlecry III",
    "Watch Dogs": "Watch Dogs",
    "Watchdogs 2": "Watchdogs 2",
    "The Witcher 3": "The Witcher 3",
    "X3: Terran Conflict": "X3: Terran Conflict",
    "X4: Foundations": "X4: Foundations",
    "XCOM": "XCOM",
    "XCOM 2": "XCOM 2",
    "Battlefield 3": "Battlefield 3",
    "Dark Souls 2": "Dark Souls 2",
    "Command & Conquer – Tiberian Sun": "Command & Conquer – Tiberian Sun",
    "Command & Conquer – Renegade": "Command & Conquer – Renegade",
    "Command & Conquer – Red Alert 2": "Command & Conquer – Red Alert 2",
    "NINTENDO SNES MINI": "Super NES Classic Edition",
    "NINTENDO SWITCH": "Nintendo Switch",
    "NINTENDO GAMECUBE": "GameCube",
    "NINTENDO WII": "Wii",
    "PC": "Personal computer",
    "SONY PLAYSTATION CLASSIC ( mini ps1 remake )": "PlayStation Classic",
    "Star Trek Elite Force II": "Star Trek: Elite Force II",
    "Need for Speed: Underground 2": "Need for Speed: Underground 2",
    "Clone Hero Song Resources": "Clone Hero",
    "ZDoom / Doom Tools": "Doom (1993 video game)",
    "Doom 3 Source Port": "Doom 3",
    "FreeSpace Open Installer / Manager": "FreeSpace 2",
    "FreeSpace Fan Games": "FreeSpace 2",
    "Sonic 3 A.I.R.": "Sonic the Hedgehog (1991 video game)",
    "The Battle for Middle Earth – Reforged": "The Lord of the Rings: The Battle for Middle-earth II",
    "The Witcher 3: Wild Hunt": "The Witcher 3",
    "Stone Kingdoms ( Stronghold )": "Stronghold (2001 video game)",
    "Savage XR": "Savage XR",
    "Simutrans": "Simutrans",
    "Unvanquished": "Unvanquished",
    "OSGL": "OSGL",
    "OpenMW Modding Resources": "The Elder Scrolls: Morrowind"
  },
  "coverStrips": {
    "Pokémon Red / Blue / Yellow Version": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Pokemon%20-%20Red%20Version%20%28USA%2C%20Europe%29%20%28SGB%20Enhanced%29.png",
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Pokemon%20-%20Blue%20Version%20%28USA%2C%20Europe%29%20%28SGB%20Enhanced%29.png",
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Pokemon%20-%20Yellow%20Version%20-%20Special%20Pikachu%20Edition%20%28USA%2C%20Europe%29%20%28CGB%2BSGB%20Enhanced%29.png"
    ],
    "Pokémon FireRed / LeafGreen Version": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Boxarts/Pokemon%20-%20FireRed%20Version%20%28USA%29.png",
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy_Advance/master/Named_Boxarts/Pokemon%20-%20LeafGreen%20Version%20%28USA%29.png"
    ],
    "Pokémon Black Version 2 / White Version 2": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Boxarts/Pokemon%20-%20Black%20Version%202%20%28USA%2C%20Europe%29%20%28NDSi%20Enhanced%29.png",
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_DS/master/Named_Boxarts/Pokemon%20-%20White%20Version%202%20%28USA%2C%20Europe%29%20%28NDSi%20Enhanced%29.png"
    ],
    "Pokémon Brilliant Diamond / Shining Pearl": [
      "https://diamondpearl.pokemon.com/en-us/assets/boxart_bd.png",
      "https://diamondpearl.pokemon.com/en-us/assets/boxart_sp.png"
    ],
    "Fallout 3 / Fallout: New Vegas": [
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22370/header.jpg?t=1732208097",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/header.jpg?t=1765992876"
    ],
    "Star Wars Battlefront 1 & 2": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1058020/header.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/6060/header.jpg"
    ]
  },
  "localFallbacks": {
    "Open Source Games Repository": "./site-content/assets/library/console-sources.svg",
    "Black Dawn": "./site-content/assets/library/rom/black-dawn.svg",
    "Firestorm": "./site-content/assets/library/rom/firestorm.svg",
    "Renegade X": "./site-content/assets/library/rom/renegade-x.svg",
    "DoomWorld": "./site-content/assets/library/rom/doomworld-resource.svg",
    "ROM Hack Plaza": "./site-content/assets/library/rom/rom-hack-plaza-resource.svg",
    "RomHacking": "./site-content/assets/library/rom/romhacking-resource.svg",
    "YARG": "./site-content/assets/library/rom/yarg.svg",
    "OpenTOMB ( Tomb Raider 1-5 )": "./site-content/assets/library/rom/opentomb.svg",
    "Pokémon Red / Blue / Yellow Version": "./site-content/assets/banners/pokemon-rby-group.png",
    "Pokémon Crystal Version": "./site-content/assets/banners/pokemon-crystal-group.png",
    "Pokémon FireRed / LeafGreen Version": "./site-content/assets/banners/pokemon-frlg-group.png",
    "Pokémon Emerald Version": "./site-content/assets/banners/pokemon-emerald-group.png",
    "Pokémon Black Version 2 / White Version 2": "./site-content/assets/banners/pokemon-b2w2-group.png",
    "Pokémon Pinball (GBC)": "./site-content/assets/banners/pokemon-pinball-group.png",
    "Pokémon Brilliant Diamond / Shining Pearl": "./site-content/assets/banners/pokemon-bdsp-group.png",
    "Pokémon Standalone Fan Games & Multiplayer": "./site-content/assets/banners/pokemon-fangames-group.png",
    "Pokémon Misc. / Base Unconfirmed": "./site-content/assets/banners/pokemon-misc-group.png",
    "Pokémon Resources": "./site-content/assets/banners/pokemon-resources-group.png",
    "Stone Kingdoms ( Stronghold )": "./site-content/assets/library/vr/release283-stone-kingdoms-stronghold.svg",
    "Savage XR": "./site-content/assets/library/vr/release283-savage-xr.svg",
    "Simutrans": "./site-content/assets/library/vr/release283-simutrans.svg",
    "Unvanquished": "./site-content/assets/library/vr/release283-unvanquished.svg",
    "OSGL": "./site-content/assets/library/vr/release283-osgl.svg"
  },
  "pcKeyArt": {
    "Manhunt 2": [
      "https://cdn.mobygames.com/covers/3639878-manhunt-2-windows-front-cover.jpg"
    ],
    "Age of Empires III: The Asian Dynasties": [
      "https://images.gamegator.net/ar7rn"
    ],
    "Age of Empires III Definitive Edition": [
      "./site-content/assets/banners/age-of-empires-iii-definitive-edition.png"
    ],
    "The Elder Scrolls: Oblivion – Remastered": [
      "./site-content/assets/banners/oblivion-remastered.png"
    ],
    "Peak": [
      "./site-content/assets/banners/peak.png"
    ],
    "Halo: Combat Evolved": [
      "https://www.halopedia.org/images/8/8e/HCE_Cover_Art.jpg?52bf0="
    ],
    "Total War: Rome II": [
      "https://media.moddb.com/images/games/1/19/18349/Rome_II_Total_War.jpg"
    ],
    "Pirates of the Caribbean": [
      "https://m.media-amazon.com/images/M/MV5BYzU2NjQyN2MtOWNiOC00YzJmLTg2OWUtNmEyNGMyYWIxNmI3XkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg"
    ],
    "Minecraft": [
      "https://www.minecraft.net/content/dam/minecraftnet/franchise/experiments/1346877/Bento_Slot-1_Vanilla_1920x1080.jpg",
      "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/OV_PMP_GameModeCarousel_Art_Slide3_Desktop1.png?v=1720768804191"
    ],
    "Starcraft 2": [
      "https://bnetcmsus-a.akamaihd.net/cms/blog_header/2g/2G4VZH5TIWJF1602720144046.jpg"
    ],
    "Diablo: Hellfire": [
      "https://images.gog-statics.com/2a351ec2315d2b082c120a1499434480758e56603d2cf21a93e544300c0f3829.jpg"
    ],
    "Star Trek Armada II": [
      "https://images.gog-statics.com/8a18d4e3e5803b19f7498f1dadd3075e404d4fe179a6e50dc18506c579216e50.jpg"
    ],
    "Star Trek Bridge Commander": [
      "https://images.gog-statics.com/1f6c1f8517e9ea19b659860f77151a9ec875b41cf3dd174dbca15b49a758ed7e.jpg"
    ],
    "Cyberpunk 2077": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/e9047d8ec47ae3d94bb8b464fb0fc9e9972b4ac7/header.jpg"
    ],
    "Neverwinter Nights 2": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2738630/333f2514318e892d1c2a383afc24c8f4485b23d1/header.jpg"
    ],
    "Escape from Tarkov": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3932890/4e3ee96a0776b20386d03290a7ad524d34d32d0e/header.jpg"
    ],
    "Final Fantasy Tactics": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1004640/2d8e4389e157b62f07bdc7c9468bf04010d574c0/header.jpg"
    ],
    "Falcon 4.0": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/429530/c7633d149013580bb5b6ab31d73f087a203a8b62/header.jpg"
    ],
    "Halo: Combat Evolved Anniversary": [
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1064221/header.jpg?t=1634231276"
    ],
    "Halo 3: ODST": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1064272/header.jpg?t=1634231263"
    ],
    "Halo 4": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1064273/header.jpg?t=1634239399"
    ],
    "Total War: Rome II – Emperor Edition": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214950/header.jpg?t=1768912466"
    ],
    "Fallout 3": [
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/22370/header.jpg?t=1732208097"
    ],
    "Fallout: New Vegas": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/22380/header.jpg?t=1765992876"
    ],
    "Age of Empires II: The Conquerors": [
      "https://f.rpp-noticias.io/2025/03/24/1721463sin-titulo-1jpg.jpg"
    ],
    "Starcraft": [
      "https://media.vandal.net/m/11159/starcraft-201610621426_1.jpg"
    ],
    "Homeworld 2": [
      "https://hw.hiigara.net/i/concept/hw2/homeworld210.jpg"
    ],
    "Bloodborne": [
      "https://media.fromsoftware.jp/fromsoftware/jp/static/img/top/sp/banner/bb.jpg"
    ],
    "The Lord of the Rings The Battle for Middle Earth 1 & 2 + The Rise of the Witch King": [
      "https://typelish.com/c/WbzKdVr"
    ],
    "Starcraft & Brood Wars": [
      "https://media.vandal.net/m/11159/starcraft-201610621426_1.jpg"
    ],
    "QuestCraft ( Minecraft running natively )": [
      "https://www.minecraft.net/content/dam/minecraftnet/franchise/experiments/1346877/Bento_Slot-1_Vanilla_1920x1080.jpg",
      "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/OV_PMP_GameModeCarousel_Art_Slide3_Desktop1.png?v=1720768804191"
    ],
    "ViveCraft ( Minecraft )": [
      "https://www.minecraft.net/content/dam/minecraftnet/franchise/experiments/1346877/Bento_Slot-1_Vanilla_1920x1080.jpg",
      "https://www.minecraft.net/content/dam/minecraftnet/games/minecraft/key-art/OV_PMP_GameModeCarousel_Art_Slide3_Desktop1.png?v=1720768804191"
    ],
    "Dragon Age: Origins": [
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/17450/header.jpg",
      "https://m.media-amazon.com/images/M/MV5BZDIyYTI0YTUtYWU5MC00YjZhLWE4NzItNDk2NWZhOGQwYTUxXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg"
    ],
    "Big Walk": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1478500/62eeee1507dbac905e128a62f2ce690550238db0/header.jpg"
    ],
    "Gears of War: E-Day": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3010850/1abb0c5ef76c14f463dd6e3964adb64f984237d2/header.jpg"
    ],
    "The Battle for Middle Earth – Reforged": [
      "https://typelish.com/c/WbzKdVr"
    ]
  },
  "libraryIcons": {
    "XRM64": ["./site-content/assets/library/emulation/color/0-0.webp"],
    "86Box": [
      "./site-content/assets/library/emulation/86box.svg"
    ],
    "Altirra": [
      "./site-content/assets/library/emulation/altirra.svg"
    ],
    "AppleWin": [
      "./site-content/assets/library/emulation/applewin.svg"
    ],
    "ares": [
      "./site-content/assets/library/emulation/ares.svg"
    ],
    "Atari800": [
      "./site-content/assets/library/emulation/atari800.svg"
    ],
    "Azahar": [
      "./site-content/assets/library/emulation/azahar.svg"
    ],
    "Basilisk II": [
      "./site-content/assets/library/emulation/basilisk-ii.svg"
    ],
    "BGB": [
      "./site-content/assets/library/emulation/bgb.svg"
    ],
    "BigPEmu": [
      "./site-content/assets/library/emulation/bigpemu.svg"
    ],
    "BizHawk": [
      "./site-content/assets/library/emulation/bizhawk.svg"
    ],
    "BlastEm": [
      "./site-content/assets/library/emulation/blastem.svg"
    ],
    "bsnes": [
      "./site-content/assets/library/emulation/bsnes.svg"
    ],
    "Cemu": [
      "./site-content/assets/library/emulation/cemu.svg"
    ],
    "CxBx Reloaded": [
      "./site-content/assets/library/emulation/cxbx-reloaded.svg"
    ],
    "Delta": [
      "./site-content/assets/library/emulation/delta.svg"
    ],
    "Demul": [
      "./site-content/assets/library/emulation/demul.svg"
    ],
    "DeSmuME": [
      "./site-content/assets/library/emulation/desmume.svg"
    ],
    "Dolphin": [
      "./site-content/assets/library/emulation/dolphin.svg"
    ],
    "DOSBox": [
      "./site-content/assets/library/emulation/dosbox.svg"
    ],
    "DOSBox Staging": [
      "./site-content/assets/library/emulation/dosbox-staging.svg"
    ],
    "DOSBox-X": [
      "./site-content/assets/library/emulation/dosbox-x.svg"
    ],
    "DraStic": [
      "./site-content/assets/library/emulation/drastic.svg"
    ],
    "DuckStation": [
      "./site-content/assets/library/emulation/duckstation.svg"
    ],
    "Eden": [
      "./site-content/assets/library/emulation/eden.svg"
    ],
    "FCEUX": [
      "./site-content/assets/library/emulation/fceux.svg"
    ],
    "Final Burn Alpha": [
      "./site-content/assets/library/emulation/final-burn-alpha.svg"
    ],
    "FinalBurn Neo": [
      "./site-content/assets/library/emulation/finalburn-neo.svg"
    ],
    "Flycast": [
      "./site-content/assets/library/emulation/flycast.svg"
    ],
    "FS-UAE": [
      "./site-content/assets/library/emulation/fs-uae.svg"
    ],
    "Gearboy": [
      "./site-content/assets/library/emulation/gearboy.svg"
    ],
    "Gearcoleco": [
      "./site-content/assets/library/emulation/gearcoleco.svg"
    ],
    "Gearsystem": [
      "./site-content/assets/library/emulation/gearsystem.svg"
    ],
    "Genesis Plus GX": [
      "./site-content/assets/library/emulation/genesis-plus-gx.svg"
    ],
    "Hatari": [
      "./site-content/assets/library/emulation/hatari.svg"
    ],
    "Higan": [
      "./site-content/assets/library/emulation/higan.svg"
    ],
    "Hypseus Singe": [
      "./site-content/assets/library/emulation/hypseus-singe.svg"
    ],
    "Kega Fusion": [
      "./site-content/assets/library/emulation/kega-fusion.svg"
    ],
    "Kenji-NX": [
      "./site-content/assets/library/emulation/kenji-nx.svg"
    ],
    "KytyPS5": [
      "./site-content/assets/library/emulation/kytyps5.svg"
    ],
    "Lemuroid": [
      "./site-content/assets/library/emulation/lemuroid.svg"
    ],
    "Mame": [
      "./site-content/assets/library/emulation/mame.svg"
    ],
    "Mednafen": [
      "./site-content/assets/library/emulation/mednafen.svg"
    ],
    "melonDS": [
      "./site-content/assets/library/emulation/melonds.svg"
    ],
    "Mesen": [
      "./site-content/assets/library/emulation/mesen.svg"
    ],
    "mGBA": [
      "./site-content/assets/library/emulation/mgba.svg"
    ],
    "Mupen 64 Plus": [
      "./site-content/assets/library/emulation/mupen-64-plus.svg"
    ],
    "Nemulator": [
      "./site-content/assets/library/emulation/nemulator.svg"
    ],
    "Nestopia": [
      "./site-content/assets/library/emulation/nestopia.svg"
    ],
    "NetherSX2": [
      "./site-content/assets/library/emulation/nethersx2.svg"
    ],
    "Nintendulator": [
      "./site-content/assets/library/emulation/nintendulator.svg"
    ],
    "openMSX": [
      "./site-content/assets/library/emulation/openmsx.svg"
    ],
    "Opera": [
      "./site-content/assets/library/emulation/opera.svg"
    ],
    "PCem": [
      "./site-content/assets/library/emulation/pcem.svg"
    ],
    "PCSX": [
      "./site-content/assets/library/emulation/pcsx.svg"
    ],
    "PCSX2": [
      "./site-content/assets/library/emulation/pcsx2.svg"
    ],
    "PCSXR": [
      "./site-content/assets/library/emulation/pcsxr.svg"
    ],
    "PicoDrive": [
      "./site-content/assets/library/emulation/picodrive.svg"
    ],
    "Play!": [
      "./site-content/assets/library/emulation/play.svg"
    ],
    "PPSSPP": [
      "./site-content/assets/library/emulation/ppsspp.svg"
    ],
    "Project 64": [
      "./site-content/assets/library/emulation/project-64.svg"
    ],
    "Provenance": [
      "./site-content/assets/library/emulation/provenance.svg"
    ],
    "puNES": [
      "./site-content/assets/library/emulation/punes.svg"
    ],
    "ReDream": [
      "./site-content/assets/library/emulation/redream.svg"
    ],
    "Rosalie’s Mupen": [
      "./site-content/assets/library/emulation/rosalies-mupen.svg"
    ],
    "RPCS3": [
      "./site-content/assets/library/emulation/rpcs3.svg"
    ],
    "RPCSX": [
      "./site-content/assets/library/emulation/rpcsx.svg"
    ],
    "Ryubing": [
      "./site-content/assets/library/emulation/ryubing.svg"
    ],
    "SameBoy": [
      "./site-content/assets/library/emulation/sameboy.svg"
    ],
    "ScummVM": [
      "./site-content/assets/library/emulation/scummvm.svg"
    ],
    "shadPS4": [
      "./site-content/assets/library/emulation/shadps4.svg"
    ],
    "SharpEmu": [
      "./site-content/assets/library/emulation/sharpemu.svg"
    ],
    "SheepShaver": [
      "./site-content/assets/library/emulation/sheepshaver.svg"
    ],
    "Snes9x": [
      "./site-content/assets/library/emulation/snes9x.svg"
    ],
    "Stella": [
      "./site-content/assets/library/emulation/stella.svg"
    ],
    "Supermodel": [
      "./site-content/assets/library/emulation/supermodel.svg"
    ],
    "TeknoParrot": [
      "./site-content/assets/library/emulation/teknoparrot.svg"
    ],
    "VICE": [
      "./site-content/assets/library/emulation/vice.svg"
    ],
    "Virtual Jaguar": [
      "./site-content/assets/library/emulation/virtual-jaguar.svg"
    ],
    "Visual Boy Advance": [
      "./site-content/assets/library/emulation/visual-boy-advance.svg"
    ],
    "Vita3K": [
      "./site-content/assets/library/emulation/vita3k.svg"
    ],
    "WinUAE": [
      "./site-content/assets/library/emulation/winuae.svg"
    ],
    "xemu": [
      "./site-content/assets/library/emulation/xemu.svg"
    ],
    "Xenia": [
      "./site-content/assets/library/emulation/xenia.svg"
    ],
    "Yaba Sanshiro": [
      "./site-content/assets/library/emulation/yaba-sanshiro.svg"
    ],
    "Ymir": [
      "./site-content/assets/library/emulation/ymir.svg"
    ],
    "ZSNES": [
      "./site-content/assets/library/emulation/zsnes.svg"
    ],
    "Co-Op Anything": [
      "./site-content/assets/library/coop-anything.svg"
    ],
    "MegaList": [
      "./site-content/assets/library/megalist-directory.svg"
    ],
    "Nucleus CoOp": [
      "./site-content/assets/library/nucleus-coop.svg"
    ],
    "ReadyM": [
      "./site-content/assets/library/readym.svg"
    ],
    "MULTIPLAYER MOD MEGALIST": [
      "./site-content/assets/library/multiplayer-megalist.svg"
    ],
    "RESOURCES": [
      "./site-content/assets/library/console-sources.svg"
    ]
  },
  "hardwareArtwork": {
    "SONY PLAYSTATION PSP": [
      "https://raw.githubusercontent.com/libretro/retroarch-assets/master/xmb/systematic/png/Sony%20-%20PlayStation%20Portable.png",
      "./site-content/assets/library/emulation/hardware-fallback/playstation-portable.svg"
    ],
    "NINTENDO SNES MINI": [
      "https://raw.githubusercontent.com/libretro/retroarch-assets/master/xmb/systematic/png/Nintendo%20-%20Super%20Nintendo%20Entertainment%20System.png",
      "./site-content/assets/library/snes-mini.svg"
    ],
    "NINTENDO SWITCH": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg/960px-Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/88/Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg",
      "./site-content/assets/library/switch.svg"
    ],
    "NINTENDO GAMECUBE": [
      "https://raw.githubusercontent.com/libretro/retroarch-assets/master/xmb/systematic/png/Nintendo%20-%20GameCube.png",
      "./site-content/assets/library/emulation/hardware-fallback/gamecube.svg"
    ],
    "NINTENDO WII": [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Wii-console.jpg/960px-Wii-console.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/1/14/Wii-console.jpg",
      "./site-content/assets/library/wii.svg"
    ],
    "PC": [
      "https://raw.githubusercontent.com/libretro/retroarch-assets/master/xmb/systematic/png/DOS.png",
      "./site-content/assets/library/emulation/hardware-fallback/ibm-pc-compatibles.svg"
    ],
    "SONY PLAYSTATION CLASSIC ( mini ps1 remake )": [
      "https://raw.githubusercontent.com/libretro/retroarch-assets/master/xmb/systematic/png/Sony%20-%20PlayStation.png",
      "./site-content/assets/library/ps-classic.svg"
    ]
  },
  "hardwareCredits": {
    "SONY PLAYSTATION PSP": {
      "url": "https://commons.wikimedia.org/wiki/File:Sony-PSP-1000-Body.png",
      "author": "Evan-Amos",
      "license": "Public domain"
    },
    "NINTENDO SNES MINI": {
      "url": "https://commons.wikimedia.org/wiki/File:Super_NES_Classic_Edition_console_FL.jpg",
      "author": "FreeMediaKid!",
      "license": "CC BY 4.0"
    },
    "NINTENDO SWITCH": {
      "url": "https://commons.wikimedia.org/wiki/File:Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg",
      "author": "Evan-Amos",
      "license": "Public domain"
    },
    "NINTENDO GAMECUBE": {
      "url": "https://commons.wikimedia.org/wiki/File:GameCube-Set.jpg",
      "author": "Evan-Amos",
      "license": "Public domain"
    },
    "NINTENDO WII": {
      "url": "https://commons.wikimedia.org/wiki/File:Wii-console.jpg",
      "author": "Evan-Amos",
      "license": "Public domain"
    },
    "PC": {
      "url": "https://commons.wikimedia.org/wiki/File:RGB_desktop_computer_setup_with_keyboard_and_monitor.jpg",
      "author": "SankalpSasnur",
      "license": "CC0 1.0"
    },
    "SONY PLAYSTATION CLASSIC ( mini ps1 remake )": {
      "url": "https://commons.wikimedia.org/wiki/File:PlayStation_Classic_Konsole_%2B_Controller_%28transparenter_Hintergrund%29.png",
      "author": "MarcelBuehner; transparent edit by Ubcule",
      "license": "CC BY-SA 4.0"
    }
  },
  "portraitArtwork": {
    "Manhunt 2": [
      "https://cdn.mobygames.com/covers/3639878-manhunt-2-windows-front-cover.jpg"
    ],
    "Bloodborne": [
      "https://www.creativeuncut.com/gallery-29/art/bb-box-art.jpg",
      "https://i1.sndcdn.com/artworks-000108712229-piojvl-t500x500.jpg"
    ],
    "Dragon Age: Origins": [
      "https://m.media-amazon.com/images/M/MV5BZDIyYTI0YTUtYWU5MC00YjZhLWE4NzItNDk2NWZhOGQwYTUxXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/17450/library_600x900.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/47810/library_600x900.jpg",
      "https://cdn2.steamgriddb.com/grid/619c82c2f8d8f9708ffcb8c85b5559fe.jpg"
    ],
    "Age of Empires III: The Asian Dynasties": [
      "https://cdn2.steamgriddb.com/grid/60a865996bd99b4f305ae40e5f0d830a.png"
    ],
    "Minecraft": [
      "https://cdn2.steamgriddb.com/grid/726c858fb9844f1d203177e1bebdff2d.png"
    ],
    "Starcraft 2": [
      "https://m.media-amazon.com/images/M/MV5BYzVhNTM5OTctMjU2Yy00ZTI5LWFlM2MtNzIxMWM1NGJkZWRjXkEyXkFqcGc%40._V1_.jpg"
    ],
    "Starcraft": [
      "https://pbs.twimg.com/media/HFklQ9HXEAAvAg2.jpg"
    ],
    "Star Trek Armada II": [
      "https://m.media-amazon.com/images/M/MV5BOTNhMDc1Y2MtZDEwYy00YWQzLWE5OGYtYjEyMDFlYTEzYTc5XkEyXkFqcGc%40._V1_.jpg"
    ],
    "Star Trek Bridge Commander": [
      "https://m.media-amazon.com/images/M/MV5BN2QxYmIwOWQtNGIxZi00MjkwLWJhNTktZjY5NmY5ZjQzNGU5XkEyXkFqcGc%40._V1_.jpg"
    ],
    "Halo: Combat Evolved": [
      "https://cdn2.steamgriddb.com/grid/4852445378ccc31ae0f1c7317d433b8f.png"
    ],
    "Total War: Rome II": [
      "https://m.media-amazon.com/images/M/MV5BZjg3NWFhZWMtNTg0ZC00ZDdmLWFhNGUtNWZmYWIxMDcxYmYzXkEyXkFqcGc%40._V1_.jpg"
    ],
    "The Lord of the Rings The Battle for Middle Earth 1 & 2 + The Rise of the Witch King": [
      "https://m.media-amazon.com/images/M/MV5BMmM5ZmRiYjUtYjQyMi00MjQ2LWFmYzAtN2Y5MWEyZmFiNmUzXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg"
    ],
    "Need for Speed: Underground 2": [
      "https://images.launchbox-app.com/r2_cc9b4e7b-faad-4507-af27-179b64c03794.jpg",
      "https://images.launchbox-app.com/d17ce24a-ca99-40a2-94fa-330708c82d9f.jpg"
    ],
    "The Battle for Middle Earth – Reforged": [
      "https://m.media-amazon.com/images/M/MV5BMmM5ZmRiYjUtYjQyMi00MjQ2LWFmYzAtN2Y5MWEyZmFiNmUzXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg"
    ]
  },
  "romArtwork": {
    "Hawken": [
      "https://image.api.playstation.com/cdn/EP4040/CUSA04210_00/LuUjy5iy4AlkLvMkAbjUgI6oxvcbf2Ec.png?w=440"
    ],
    "Battlefield 2": [
      "https://images.launchbox-app.com/d0a92a2c-abd2-4ea8-abfe-941d62fee94e.jpg"
    ],
    "Diablo 2": [
      "https://images.launchbox-app.com/d1fe0aa2-755f-4b13-ba78-a906b8ca39bb.jpg"
    ],
    "Empire Earth": [
      "https://media.vandal.net/m/4219/empire-earth-2014213211259_1.jpg",
      "https://images.launchbox-app.com/5ed452e8-b3d1-468a-8b5b-197cb0ea73a5.jpg"
    ],
    "Richard Burns Rally": [
      "https://rbrfan.onlineracing.cz/Game%20Info/obal/obal_RBR_CD_front.jpg",
      "https://images.launchbox-app.com/cb81cc79-bb40-42e7-8a3b-ee9efe650253.png"
    ],
    "CorsixTH ( Theme Hospital )": [
      "https://images.launchbox-app.com/2b22d012-3d54-4015-990a-f7c29906dda2.jpg"
    ],
    "Star Wars Dark Forces 2 (in Unreal Engine )": [
      "https://images.launchbox-app.com/a7aca951-1bb1-45a0-b803-0bb5a4f5bfe2.png",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/32380/library_600x900.jpg"
    ],
    "World of Warcraft": [
      "https://images.launchbox-app.com/8395c77d-c436-4877-b469-616deb47cb7e.jpg"
    ],
    "OpenLara ( Tomb Raider )": [
      "https://images.launchbox-app.com/d7ef86db-9799-4622-b66f-eed89c2561a2.jpg"
    ],
    "OpenTOMB ( Tomb Raider 1-5 )": [
      "https://opentomb.github.io/img/media/01.jpg",
      "https://opentomb.github.io/img/media/02.jpg",
      "https://core-design.com/community/tools/opentomb/screen3.jpg"
    ],
    "OpenRCT2 ( Rollercoaster Tycoon 2 )": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/285330/library_600x900.jpg",
      "https://images.launchbox-app.com/d63043fc-550b-4e8e-ae3f-3c09168c6bd1.jpg"
    ],
    "Beyond All Reason": [
      "https://assets.website-files.com/5c68622246b367adf6f3041d/5cda8b3a330b9a413c96ed6c_BAR_RTS_poster.jpg"
    ],
    "C-EVO": [
      "https://images.igdb.com/igdb/image/upload/t_720p/zbplbdhlqitdkygw8pta.jpg"
    ],
    "Clone Hero": [
      "https://cdn2.steamgriddb.com/grid/1be42486b669cf3f7b8a4bbc89f2b776.png"
    ],
    "GoldenEye: Source": [
      "https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co3x5m.jpg",
      "https://images2.minutemediacdn.com/image/upload/c_fill%2Cw_1440%2Car_1440%3A810%2Cf_auto%2Cq_auto%2Cg_auto/shape/cover/sport/6ef3cf7cfcce263421f30b3159e749b669a03e6fadcf893ea09433195d8a453f.jpg"
    ],
    "Freeciv ( Civilization )": [
      "https://theopen.club/wp-content/uploads/2016/02/freeciv-screen02.png",
      "https://i.gzn.jp/img/2026/03/19/freeciv-longturn/00.png"
    ],
    "Freecol ( Colonization )": [
      "https://bestdosgames.com/prod/uploads/2024/11/colonization_481d28690d.png",
      "https://images.sftcdn.net/images/t_app-cover-l%2Cf_auto/p/a20f69e0-9b26-11e6-8529-00163ec9f5fa/2783473684/freecol-screenshot.png"
    ],
    "Mother 4": [
      "https://d1lss44hh2trtw.cloudfront.net/assets/article/2020/01/03/fan-made-mother-4-game-redubbed-oddity-in-charming-new-trailer_feature.jpg"
    ],
    "MECH WARRIOR: LIVING LEGENDS": [
      "https://media.moddb.com/images/mods/1/9/8528/Owens_front1.jpg"
    ],
    "Fate of the Galaxy ( Star Wars built in the FSO engine )": [
      "https://cdn.dbolical.com/videos/games/1/12/11616/Gravity.mp4.jpg",
      "https://media.moddb.com/images/games/1/12/11616/V38andNebB.png"
    ],
    "MUGEN": [
      "https://media.moddb.com/images/articles/1/57/56760/Mugen.jpg",
      "https://fc07.deviantart.net/fs71/f/2014/116/7/f/mugen009_by_excahm-d7g5581.png"
    ],
    "Mega Man Maker": [
      "https://images.launchbox-app.com/d29d2cf2-c00a-4081-92a8-a2b81d9bff67.png",
      "https://wiki.megamanmaker.com/images/thumb/1/16/Eighth_anniversary_1.10_thumbnail.jpg/800px-Eighth_anniversary_1.10_thumbnail.jpg"
    ],
    "Nazi Zombies Portable ( Call of Duty: Zombies demake )": [
      "https://media.indiedb.com/cache/images/games/1/13/12314/thumb_620x2000/nzp000014.jpg"
    ],
    "OpenRA ( Command & Conquer, Dune 2000 )": [
      "https://i0.wp.com/www.reimarufiles.com/wp-content/uploads/2016/05/OpenRA_2014-01-26_15-16-29-83.jpg?fit=1920%2C1080&ssl=1",
      "https://europe1.discourse-cdn.com/unity/original/4X/e/e/4/ee4057d17c30740714abfa8c581a523c93f8d7b4.jpeg"
    ],
    "Wing Commander Saga": [
      "https://media.moddb.com/images/downloads/1/41/40943/wcs_feature_trailer.png"
    ],
    "YARG": [
      "https://cdn2.steamgriddb.com/grid/ad40662ae1eb37b8764cd08a3dd35c74.png",
      "https://cdn2.steamgriddb.com/grid/87054b4ac02a16fecef0ad4d3840f3a0.png"
    ],
    "Sonic": [
      "https://i0.wp.com/aiptcomics.com/wp-content/uploads/2020/02/Sonic-the-Hedgehog-2.jpg?fit=740%2C675&ssl=1"
    ],
    "Free Heroes 2 ( Heroes of Might and Magic II )": [
      "https://iv1.lisimg.com/image/25807401/640full-heroes-of-might-and-magic-ii%3A-the-succession-wars-cover.jpg",
      "https://imgproxy.flathub.org/insecure/dpr%3A1/f%3Awebp/rs%3Afill-down/aHR0cHM6Ly9kbC5mbGF0aHViLm9yZy9tZWRpYS9pby9naXRodWIvaWhodWIuRmhlcm9lczIvMjI3MzU3ZjZkYjdhOWVkMjlmYWQ5MTdhMjc1OGE0YTUvc2NyZWVuc2hvdHMvaW1hZ2UtM19vcmlnLnBuZw"
    ],
    "Doom / Zdoom": [
      "https://heise.cloudimg.io/bound/1200x1200/q85.png-lossy-85.webp-lossy-85.foil1/_www-heise-de_/imgs/18/4/5/5/0/0/5/7/doom-coverart-hd-version-dff3df6d81c6eeb8.webp"
    ],
    "Duke Nukem 3D": [
      "https://www.mobygames.com/images/covers/l/728780-duke-nukem-3d-dos-manual.png"
    ],
    "OpenTTD ( Transport Tycoon Deluxe )": [
      "https://bestdosgames.com/prod/uploads/2024/11/transport_tacoon_deluxe_a5994a120a.png"
    ],
    "OpenTyrian ( Tyrian )": [
      "https://store-images.s-microsoft.com/image/apps.33239.14523720855372567.17b5f0f0-5deb-4205-b235-f782c6befe66.5c221b91-bde0-47cf-ba2c-44b01e7eb9d4",
      "https://images.steamusercontent.com/ugc/267213569376200088/D4E3EA4E847774D2C571E41F0C64CA3A3541529B/"
    ],
    "Pokémon Standalone Fan Games & Multiplayer": [
      "https://staticg.sportskeeda.com/editor/2023/06/58ac0-16878729918576-1920.jpg",
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Pokemon%20-%20Red%20Version%20%28USA%2C%20Europe%29%20%28SGB%20Enhanced%29.png"
    ],
    "Pokémon Resources": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Game_Boy/master/Named_Boxarts/Pokemon%20-%20Red%20Version%20%28USA%2C%20Europe%29%20%28SGB%20Enhanced%29.png"
    ],
    "Need for Speed: Underground 2": [
      "https://images.cgames.de/images/gamestar/4/need-for-speed-underground-2_1778016.jpg"
    ],
    "Clone Hero Song Resources": [
      "https://cdn2.steamgriddb.com/grid/1be42486b669cf3f7b8a4bbc89f2b776.png"
    ],
    "ZDoom / Doom Tools": [
      "https://heise.cloudimg.io/bound/1200x1200/q85.png-lossy-85.webp-lossy-85.foil1/_www-heise-de_/imgs/18/4/5/5/0/0/5/7/doom-coverart-hd-version-dff3df6d81c6eeb8.webp"
    ],
    "Sonic 3 A.I.R.": [
      "https://i0.wp.com/aiptcomics.com/wp-content/uploads/2020/02/Sonic-the-Hedgehog-2.jpg?fit=740%2C675&ssl=1"
    ],
    "Stone Kingdoms ( Stronghold )": [
      "https://img.itch.zone/aW1nLzEwNjczOTQxLnBuZw%3D%3D/original/b501H3.png"
    ],
    "Savage XR": [
      "https://www.savagexr.com/media/savagexr_box.jpg",
      "https://www.savagexr.com/media/savagexr_logo_600.png"
    ],
    "Unvanquished": [
      "https://unvanquished.net/wp-content/uploads/2021/04/perseus_tyrant.jpg"
    ],
    "OSGL": [
      "https://trilarion.github.io/opensourcegames/collage_games.jpg"
    ]
  },
  "romCropPositions": {
    "Sonic": "60% 48%",
    "OpenTyrian ( Tyrian )": "40% 50%",
    "YARG": "50% 0%",
    "GoldenEye: Source": "50% 50%",
    "OpenTOMB ( Tomb Raider 1-5 )": "50% 50%",
    "Freeciv ( Civilization )": "50% 55%",
    "MUGEN": "50% 60%",
    "Wing Commander Saga": "50% 30%",
    "Fate of the Galaxy ( Star Wars built in the FSO engine )": "50% 48%",
    "Need for Speed: Underground 2": "50% 50%",
    "Mother 4": "50% 65%",
    "Sonic 3 A.I.R.": "60% 48%"
  },
  "vrGameArt": {
    "Gears of War: Reloaded": [
      "https://gfn.co.kr/en/games/media/images/art_image-gears-of-war-reload-d41d6b46.original.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2523720/library_600x900.jpg"
    ],
    "PEAK": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3527290/480bd879ac737921bfa2529a6fea15961267ad21/library_600x900.jpg",
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3527290/480bd879ac737921bfa2529a6fea15961267ad21/library_600x900.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/3527290/480bd879ac737921bfa2529a6fea15961267ad21/library_600x900.jpg"
    ],
    "Call of Duty: Modern Warfare 2": [
      "https://gmedia.playstation.com/is/image/SIEPDC/call-of-duty-modern-warfare-2-campaign-remastered-huge-hero-desktop-tablet-01-ps4-en-26mar20?$1600px$"
    ],
    "Zelda: Breath of the Wild": [
      "https://cdn.wikimg.net/en/zeldawiki/images/thumb/5/5a/BotW_NA_Wii_U_Box_Art.png/420px-BotW_NA_Wii_U_Box_Art.png"
    ],
    "Virtua Cop 2": [
      "https://images.launchbox-app.com/7d5a0fed-ac2c-4f1d-b65b-5fe7fcdddd08.png"
    ],
    "S.T.A.L.K.E.R. Anomaly": [
      "https://media.moddb.com/images/downloads/1/173/172608/Anomaly-Logo-2.jpg"
    ],
    "Hytale": [
      "https://img.asmedia.epimg.net/resizer/v2/VIL4CDECXNDQBCI5OGB4B7Y5WQ.jpg?auth=8bb5e8c5800fc9d29d5308f4ea5f3698cd2c2aba29bbe379064e4ca9165ffa67&height=1200&smart=true&width=1200"
    ],
    "Bioshock Remastered Trilogy": [
      "https://cdn.2kgames.com/bioshock/BioShock_Collection-fob.jpg"
    ],
    "Resident Evil 9: Requiem": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3764200/ed3b2cae7d15f598f41006f5f1e605ec5517b5e4/library_capsule_2x.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3764200/ed3b2cae7d15f598f41006f5f1e605ec5517b5e4/library_capsule.jpg"
    ],
    "Alien: Isolation": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214490/library_600x900.jpg",
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/library_600x900.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/214490/library_600x900.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/214490/library_600x900.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/214490/header.jpg"
    ],
    "Doom (2016)": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/379720/library_600x900.jpg",
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/379720/library_600x900.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/379720/library_600x900.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/379720/library_600x900.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/379720/header.jpg"
    ],
    "Resident Evil 7: Biohazard": [
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/418370/library_600x900.jpg",
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/418370/library_600x900.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/418370/library_600x900.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/418370/library_600x900.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/418370/header.jpg"
    ],
    "Escape From Tarkov": [
      "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3932890/df4e504f2a0aa246750265c44bc2578895ff043e/library_capsule.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3932890/df4e504f2a0aa246750265c44bc2578895ff043e/library_capsule.jpg",
      "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/3932890/df4e504f2a0aa246750265c44bc2578895ff043e/library_capsule.jpg",
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3932890/4e3ee96a0776b20386d03290a7ad524d34d32d0e/header.jpg"
    ],
    "The Legend of Zelda: Breath of the Wild": [
      "https://cdn.wikimg.net/en/zeldawiki/images/thumb/5/5a/BotW_NA_Wii_U_Box_Art.png/420px-BotW_NA_Wii_U_Box_Art.png"
    ],
    "The Legend of Zelda: Ocarina of Time": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_64/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Ocarina%20of%20Time%20%28USA%29.png",
      "https://thumbnails.libretro.com/Nintendo - Nintendo 64/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Ocarina%20of%20Time%20%28USA%29.png"
    ],
    "The Legend of Zelda: The Wind Waker": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20The%20Wind%20Waker%20%28USA%29.png",
      "https://thumbnails.libretro.com/Nintendo - GameCube/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20The%20Wind%20Waker%20%28USA%29.png"
    ],
    "The Legend of Zelda: Twilight Princess": [
      "https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_GameCube/master/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Twilight%20Princess%20%28USA%29.png",
      "https://thumbnails.libretro.com/Nintendo - GameCube/Named_Boxarts/Legend%20of%20Zelda%2C%20The%20-%20Twilight%20Princess%20%28USA%29.png"
    ]
  },
  "vrGameFallbacks": {
    "Cloudpunk": "./site-content/assets/library/vr/game-cloudpunk.svg",
    "Dead Space Remake (2023)": "./site-content/assets/library/vr/game-dead-space-remake-2023.svg",
    "Dragon Ball: Sparking! ZERO": "./site-content/assets/library/vr/game-dragon-ball-sparking-zero.svg",
    "Ghost of Tsushima": "./site-content/assets/library/vr/game-ghost-of-tsushima.svg",
    "Star Wars: Republic Commando": "./site-content/assets/library/vr/game-star-wars-republic-commando.svg",
    "Kingdom Come: Deliverance II": "./site-content/assets/library/vr/game-kingdom-come-deliverance-ii.svg",
    "Kingdom Come: Deliverance": "./site-content/assets/library/vr/game-kingdom-come-deliverance.svg",
    "Elden Ring": "./site-content/assets/library/vr/game-elden-ring.svg",
    "Call of Duty: Modern Warfare 2": "./site-content/assets/library/vr/game-call-of-duty-modern-warfare-2.svg",
    "Zelda: Breath of the Wild": "./site-content/assets/library/vr/game-zelda-breath-of-the-wild.svg",
    "Doom Eternal": "./site-content/assets/library/vr/game-doom-eternal.svg",
    "SOMA": "./site-content/assets/library/vr/game-soma.svg",
    "Dishonored": "./site-content/assets/library/vr/game-dishonored.svg",
    "Metal Gear Solid V: The Phantom Pain": "./site-content/assets/library/vr/game-metal-gear-solid-v-the-phantom-pain.svg",
    "Bioshock Remastered": "./site-content/assets/library/vr/game-bioshock-remastered.svg",
    "Earth Defense Force 6": "./site-content/assets/library/vr/game-earth-defense-force-6.svg",
    "Virtua Cop 2": "./site-content/assets/library/vr/game-virtua-cop-2.svg",
    "Star Wars: Episode 1 Racer": "./site-content/assets/library/vr/game-star-wars-episode-1-racer.svg",
    "S.T.A.L.K.E.R. Anomaly": "./site-content/assets/library/vr/game-s-t-a-l-k-e-r-anomaly.svg",
    "Sons of the Forest": "./site-content/assets/library/vr/game-sons-of-the-forest.svg",
    "Resident Evil 9: Requiem": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3764200/ed3b2cae7d15f598f41006f5f1e605ec5517b5e4/library_capsule.jpg",
    "Resident Evil 4": "./site-content/assets/library/vr/game-resident-evil-4.svg",
    "Resident Evil 3": "./site-content/assets/library/vr/game-resident-evil-3.svg",
    "Resident Evil 2": "./site-content/assets/library/vr/game-resident-evil-2.svg",
    "R.E.P.O.": "./site-content/assets/library/vr/game-r-e-p-o.svg",
    "Ready or Not": "./site-content/assets/library/vr/game-ready-or-not.svg",
    "Raft": "./site-content/assets/library/vr/game-raft.svg",
    "My Friendly Neighborhood": "./site-content/assets/library/vr/game-my-friendly-neighborhood.svg",
    "Mass Effect Legendary Edition Trilogy": "./site-content/assets/library/vr/game-mass-effect-legendary-edition-trilogy.svg",
    "Left 4 Dead 2": "./site-content/assets/library/vr/game-left-4-dead-2.svg",
    "Hytale": "./site-content/assets/library/vr/game-hytale.svg",
    "Half Life": "./site-content/assets/library/vr/game-half-life.svg",
    "Grand Theft Auto: Vice City": "./site-content/assets/library/vr/game-grand-theft-auto-vice-city.svg",
    "F.E.A.R. 2: Project Origin": "./site-content/assets/library/vr/game-f-e-a-r-2-project-origin.svg",
    "Escape From Tarkov": "./site-content/assets/library/vr/game-escape-from-tarkov.svg",
    "Call of Duty: World at War": "./site-content/assets/library/vr/game-call-of-duty-world-at-war.svg",
    "Call of Duty 4: Modern Warfare": "./site-content/assets/library/vr/game-call-of-duty-4-modern-warfare.svg",
    "Bioshock Remastered Trilogy": "./site-content/assets/library/vr/game-bioshock-remastered-trilogy.svg",
    "7 Days to Die": "./site-content/assets/library/vr/game-7-days-to-die.svg",
    "Black Mesa": "./site-content/assets/library/vr/game-black-mesa.svg",
    "Cyberpunk 2077": "./site-content/assets/library/vr/game-cyberpunk-2077.svg",
    "Dying Light": "./site-content/assets/library/vr/game-dying-light.svg",
    "F.E.A.R.": "./site-content/assets/library/vr/game-f-e-a-r.svg",
    "Far Cry": "./site-content/assets/library/vr/game-far-cry.svg",
    "Far Cry 2": "./site-content/assets/library/vr/game-far-cry-2.svg",
    "Far Cry 5": "./site-content/assets/library/vr/game-far-cry-5.svg",
    "Gears of War: E-Day": "./site-content/assets/library/vr/game-gears-of-war-e-day.svg",
    "Grand Theft Auto V": "./site-content/assets/library/vr/game-grand-theft-auto-v.svg",
    "Halo: Combat Evolved": "./site-content/assets/library/vr/game-halo-combat-evolved.svg",
    "Helldivers 2": "./site-content/assets/library/vr/game-helldivers-2.svg",
    "Max Payne 2": "./site-content/assets/library/vr/game-max-payne-2.svg",
    "Metro 2033": "./site-content/assets/library/vr/game-metro-2033.svg",
    "Metro Exodus": "./site-content/assets/library/vr/game-metro-exodus.svg",
    "Mirror's Edge": "./site-content/assets/library/vr/game-mirrors-edge.svg",
    "Outer Wilds": "./site-content/assets/library/vr/game-outer-wilds.svg",
    "Portal 2": "./site-content/assets/library/vr/game-portal-2.svg",
    "Subnautica": "./site-content/assets/library/vr/game-subnautica.svg",
    "The Witcher 3": "./site-content/assets/library/vr/game-the-witcher-3.svg",
    "Alien: Isolation": "./site-content/assets/library/vr/game-alien-isolation.svg",
    "Doom (2016)": "./site-content/assets/library/vr/game-doom-2016.svg",
    "Resident Evil 7: Biohazard": "./site-content/assets/library/vr/game-resident-evil-7.svg",
    "Valheim": "./site-content/assets/library/vr/game-valheim.svg",
    "Crysis (2007)": "./site-content/assets/library/vr/game-crysis-2007.svg",
    "Ghost Recon: Wildlands": "./site-content/assets/library/vr/game-ghost-recon-wildlands.svg",
    "Mount & Blade II: Bannerlord": "./site-content/assets/library/vr/game-mount-blade-ii-bannerlord.svg",
    "Lethal Company": "./site-content/assets/library/vr/game-lethal-company.svg",
    "Deep Rock Galactic": "./site-content/assets/library/vr/game-deep-rock-galactic.svg",
    "Risk of Rain 2": "./site-content/assets/library/vr/game-risk-of-rain-2.svg",
    "ULTRAKILL": "./site-content/assets/library/vr/game-ultrakill.svg",
    "GTFO": "./site-content/assets/library/vr/game-gtfo.svg",
    "Garry's Mod": "./site-content/assets/library/vr/game-garry-s-mod.svg",
    "PEAK": "./site-content/assets/banners/peak.png",
    "Content Warning": "./site-content/assets/library/vr/game-content-warning.svg",
    "Scrap Mechanic": "./site-content/assets/library/vr/game-scrap-mechanic.svg",
    "Slime Rancher": "./site-content/assets/library/vr/game-slime-rancher.svg",
    "Gunfire Reborn": "./site-content/assets/library/vr/game-gunfire-reborn.svg",
    "Alan Wake": "./site-content/assets/library/vr/game-alan-wake.svg",
    "Amnesia: The Dark Descent": "./site-content/assets/library/vr/game-amnesia-the-dark-descent.svg",
    "Detroit: Become Human": "./site-content/assets/library/vr/game-detroit-become-human.svg",
    "Outlast": "./site-content/assets/library/vr/game-outlast.svg",
    "Penumbra: Overture": "./site-content/assets/library/vr/game-penumbra-overture.svg",
    "Dark Souls III": "./site-content/assets/library/vr/game-dark-souls-iii.svg",
    "Doom 3: BFG Edition": "./site-content/assets/library/vr/game-doom-3-bfg-edition.svg",
    "The Elder Scrolls III: Morrowind": "./site-content/assets/library/vr/game-the-elder-scrolls-iii-morrowind.svg",
    "Quake": "./site-content/assets/library/vr/game-quake.svg",
    "Fallout: New Vegas": "./site-content/assets/library/vr/game-fallout-new-vegas.svg",
    "The Legend of Zelda: Breath of the Wild": "./site-content/assets/library/vr/game-zelda-breath-of-the-wild.svg",
    "The Witcher 3: Wild Hunt": "./site-content/assets/library/vr/game-the-witcher-3.svg",
    "The Legend of Zelda: Ocarina of Time": "./site-content/assets/library/vr/release283-the-legend-of-zelda-ocarina-of-time.svg",
    "The Legend of Zelda: The Wind Waker": "./site-content/assets/library/vr/release283-the-legend-of-zelda-the-wind-waker.svg",
    "The Legend of Zelda: Twilight Princess": "./site-content/assets/library/vr/release283-the-legend-of-zelda-twilight-princess.svg",
    "Firewatch": "./site-content/assets/library/vr/release283-firewatch.svg",
    "The Stanley Parable": "./site-content/assets/library/vr/release283-the-stanley-parable.svg",
    "Minecraft": "./site-content/assets/library/vr/release283-minecraft.svg",
    "Subnautica: Below Zero": "./site-content/assets/library/vr/release283-subnautica-below-zero.svg"
  }
};
