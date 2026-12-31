'use strict';
// ───────── 무대: 16×16 타일 바닥 + 원경 + 벽 + 소품 ─────────
const TK = ['grass', 'forest', 'dirt', 'ash', 'sand', 'snow', 'cobble', 'cobsnow', 'slab', 'dark', 'wood', 'cave', 'ice', 'rug', 'mud'];
const FRG = { 'grass/dirt': 0, 'forest/dirt': 1, 'ash/dirt': 2, 'snow/cobsnow': 3, 'grass/cobble': 4, 'sand/grass': 5, 'grass/sand': 6, 'forest/mud': 7 };
const GY = 132, ZMIN = 142, ZMAX = 226;
const path = (a, b) => [a, a + '/' + b, b, b, b, b + '\\' + a, a], all = a => Array(7).fill(a);
const AMB = { dim: '#d4c8e4', moon: '#a8a4dc', night: '#7a78b8', dusk: '#e8b8a0', cave: '#6a6a94', deep: '#54507c', ice: '#8ca4d8', indoor: '#e8d4bc', dark: '#8c80a0', arena: '#a8a8c4', fire: '#d89888' };
const SCN = {
  village: { w: 640, far: 'far_day', wall: 'w_village', g: path('grass', 'dirt'), props: [['well', 238, 152], ['barrel', 130, 144], ['crate', 356, 146], ['sign', 610, 150], ['woodpile', 448, 148], ['bush', 170, 222], ['bush', 540, 224], ['tree', 560, 222]] },
  yard: { w: 420, far: 'far_day', wall: 'w_yard', g: ['grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass'], props: [['oak', 300, 168], ['woodpile', 60, 150], ['bush', 24, 210], ['bush', 396, 218], ['rock', 372, 160]] },
  city: { w: 800, far: 'far_city', wall: 'w_city', g: all('cobble'), props: [['fountain', 430, 178], ['lamp', 60, 146], ['lamp', 220, 146], ['lamp', 560, 146], ['lamp', 720, 146], ['stall', 150, 160], ['stall', 310, 158], ['orb', 262, 156], ['barrel', 640, 146], ['crate', 656, 148], ['cart', 720, 214]] },
  citynight: { w: 480, far: 'far_night', wall: 'w_citynight', g: all('cobble'), amb: 'night', props: [['lamp', 60, 146], ['lamp', 220, 146], ['lamp', 380, 146], ['barrel', 300, 146]], light: [[60, 108, 1], [220, 108, 1], [380, 108, 1]] },
  citysnow: { w: 800, far: 'far_snow', wall: 'w_citysnow', g: ['snow', 'snow/cobsnow', 'cobsnow', 'cobsnow', 'cobsnow', 'cobsnow\\snow', 'snow'], snow: 1, step: 'snow', props: [['lamp', 60, 146], ['lamp', 240, 146], ['lamp', 420, 146], ['lamp', 600, 146], ['lamp', 760, 146], ['barrel', 150, 146], ['crate', 520, 148]] },
  alley: { w: 320, wall: 'w_alley', g: all('dark'), amb: 'dark', step: 'cobble', props: [['barrel', 40, 146], ['crate', 60, 148], ['crate', 262, 146], ['barrel', 284, 150], ['crate', 292, 214]] },
  gate: { w: 480, far: 'far_mount', wall: 'w_gate', g: all('cobble'), props: [['cart', 60, 170], ['carr', 410, 168], ['crate', 120, 146], ['barrel', 340, 146]] },
  acad: { w: 480, far: 'far_city', wall: 'w_acadgate', g: path('grass', 'cobble').map(x => x.replace('cobble\\grass', 'cobble')), props: [['lamp', 176, 148], ['lamp', 304, 148], ['tree', 40, 222], ['tree', 446, 224]] },
  campus: { w: 640, far: 'far_city', wall: 'w_campus', g: path('grass', 'cobble').map(x => x.replace('cobble\\grass', 'cobble')), props: [['tree', 180, 148], ['tree', 460, 148], ['fountain', 320, 186], ['bush', 60, 220], ['bush', 580, 222]] },
  train: { w: 640, far: 'far_city', wall: 'w_train', g: ['dirt', 'dirt', 'sand', 'sand', 'sand', 'dirt', 'dirt'], step: 'sand', props: [['rack', 150, 148], ['rack', 390, 148], ['barrel', 340, 146]] },
  hall: { w: 480, wall: 'w_hall', g: ['wood', 'wood', 'rug', 'rug', 'rug', 'wood', 'wood'], amb: 'indoor', step: 'rug', props: [['desk', 240, 156]] },
  office: { w: 320, wall: 'w_office', g: ['wood', 'rug', 'rug', 'rug', 'rug', 'wood', 'wood'], step: 'rug', props: [['desk', 200, 168], ['chair', 226, 162], ['chair', 130, 176]] },
  tavern: { w: 320, wall: 'w_tavern', g: all('wood'), amb: 'indoor', props: [['tablef', 170, 178], ['chair', 142, 180], ['chair', 200, 180], ['table', 60, 160], ['chair', 34, 162], ['table', 270, 214], ['barrel', 300, 148], ['barrel', 284, 146]], light: [[69, 60, 1], [249, 60, 1]] },
  mountain: { w: 480, far: 'far_mount', wall: 'w_mount', g: path('grass', 'dirt'), props: [['rock', 90, 160], ['pine', 30, 220], ['pine', 440, 222], ['rock', 400, 214], ['bush', 330, 150]] },
  wood: { w: 960, far: 'far_mount', wall: 'w_wood', g: path('forest', 'dirt'), props: [['rock', 140, 152], ['pine', 260, 224], ['pine', 520, 222], ['rock', 620, 218], ['bush', 420, 148], ['pine', 760, 226], ['crate', 880, 150]] },
  woodnight: { w: 480, far: 'far_woodnight', wall: 'w_woodnight', g: all('forest'), amb: 'night', props: [['campfire', 240, 182], ['pinenight', 60, 222], ['pinenight', 420, 224], ['rock', 180, 156]], light: [[240, 172, 1.4]] },
  cave: { w: 480, far: 'far_cave', wall: 'w_cave', g: all('cave'), amb: 'cave', props: [['campfire', 200, 180], ['rockc', 60, 150], ['rockc', 420, 156], ['rockc', 110, 220]], light: [[200, 170, 1.5]] },
  icecave: { w: 640, far: 'far_ice', wall: 'w_icecave', g: all('ice'), amb: 'ice', step: 'cave', props: [['crystal', 90, 152], ['crystal', 250, 146], ['crystal', 60, 222], ['crystal', 590, 220]], light: [[90, 130, .8], [250, 126, .8], [590, 200, .8]] },
  burn: { w: 640, far: 'far_fire', wall: 'w_burn', g: path('ash', 'dirt'), amb: 'fire', step: 'ash', ember: 1, props: [['fire', 90, 140], ['fire', 280, 138], ['fire', 412, 138], ['fire', 200, 214], ['rubble', 150, 156], ['rubble', 340, 152], ['rubble', 520, 218], ['rubble', 470, 150]], light: [[90, 116, 1.1], [280, 114, 1.1], [412, 114, 1.1], [200, 196, 1]] },
  guild: { w: 480, wall: 'w_guild', g: all('wood'), amb: 'indoor', props: [['table', 60, 200], ['chair', 34, 202], ['chair', 88, 202], ['tablef', 410, 196], ['chair', 384, 198], ['chair', 438, 198], ['barrel', 352, 146]], light: [[380, 58, 1], [430, 58, 1]] },
  workshop: { w: 320, wall: 'w_workshop', g: all('wood'), amb: 'indoor', props: [['bench', 170, 162], ['bench', 90, 206], ['crate', 292, 148], ['orb', 124, 150], ['barrel', 30, 150]], light: [[107, 60, 1], [124, 138, .8]] },
  dorm: { w: 320, wall: 'w_dorm', g: all('wood'), props: [['bed', 70, 158], ['desk', 200, 156], ['chair', 200, 172]] },
  ward: { w: 320, wall: 'w_ward', g: all('slab'), step: 'slab', props: [['bed', 120, 168], ['table', 180, 164], ['chair', 84, 172]] },
  tea: { w: 320, wall: 'w_tea', g: ['wood', 'rug', 'rug', 'rug', 'rug', 'wood', 'wood'], step: 'rug', props: [['teatable', 160, 178], ['chair', 130, 178], ['chair', 192, 178], ['teatable', 50, 210], ['teatable', 276, 156]] },
  smith: { w: 320, wall: 'w_smith', g: all('slab'), amb: 'indoor', step: 'slab', props: [['anvil', 180, 158], ['rack', 60, 150], ['rack', 110, 148], ['barrel', 296, 148], ['azure', 286, 172], ['crate', 304, 178]], light: [[235, 112, 1.4]] },
  isle: { w: 960, far: 'far_sea', wall: 'w_isle', g: path('grass', 'dirt'), props: [['rock', 200, 154], ['tree', 330, 224], ['rock', 480, 216], ['tree', 700, 224], ['bush', 600, 150], ['rock', 820, 156]] },
  beach: { w: 480, far: 'far_sea', g: ['sand', 'sand', 'sand', 'sand', 'sand', 'sand/grass', 'grass'], step: 'sand', props: [['ship', 90, 140], ['crate', 210, 150], ['barrel', 230, 148], ['crate', 224, 160], ['rock', 440, 160], ['bush', 330, 224]] },
  deepcave: { w: 640, far: 'far_cave', wall: 'w_deepcave', g: all('cave'), amb: 'deep', props: [['rockc', 80, 150], ['rockc', 200, 220], ['rockc', 560, 152]], light: [] },
  store: { w: 320, wall: 'w_store', g: all('wood'), amb: 'dark', props: [['desk', 110, 162], ['crate', 30, 160], ['barrel', 280, 150]], light: [[110, 140, 1]] },
  arena: { w: 480, wall: 'w_arena', g: all('slab'), amb: 'arena', step: 'slab', props: [], light: [[29, 62, .9], [149, 62, .9], [329, 62, .9], [449, 62, .9]] },
  palace: { w: 480, wall: 'w_palace', g: ['slab', 'slab', 'rug', 'rug', 'rug', 'slab', 'slab'], step: 'rug', props: [] },
  mansion: { w: 480, wall: 'w_palace', g: ['wood', 'wood', 'rug', 'rug', 'rug', 'wood', 'wood'], amb: 'indoor', step: 'rug', props: [['tablef', 60, 160], ['tablef', 420, 160], ['table', 240, 154]] },
  garden: { w: 480, wall: 'w_garden', g: ['grass', 'grass/cobble', 'cobble', 'cobble', 'cobble', 'grass', 'grass'], props: [['fountain', 250, 178], ['flower', 60, 150], ['flower', 130, 148], ['flower', 360, 150], ['flower', 430, 148], ['bush', 40, 222], ['flower', 90, 224], ['flower', 400, 224], ['bush', 450, 222]] },
  throne: { w: 320, wall: 'w_throne', g: ['slab', 'slab', 'rug', 'rug', 'rug', 'slab', 'slab'], step: 'rug', props: [] },
  lab: { w: 480, wall: 'w_lab', g: all('slab'), step: 'slab', props: [['bench', 90, 164], ['orb', 130, 150], ['bench', 340, 166], ['crate', 440, 150], ['books', 300, 152], ['orb', 460, 206]], light: [[132, 60, .9], [422, 60, .9], [130, 138, .7]] },
  field: { w: 640, far: 'far_day', g: all('grass'), props: [['oak', 470, 160], ['bush', 80, 148], ['flower', 160, 146], ['rock', 250, 150], ['flower', 330, 222], ['bush', 560, 220]] },
  dead: { w: 960, far: 'far_dead', wall: 'w_dead', g: all('ash'), amb: 'dim', step: 'ash', props: [['rock', 160, 152], ['bones', 300, 214], ['rubble', 520, 152], ['bones', 700, 158], ['rock', 830, 218]] },
  black: { w: 640, far: 'far_dead', g: all('ash'), amb: 'dim', step: 'ash', props: [['bones', 70, 156], ['rubble', 590, 150], ['bones', 560, 220]] },
  crypt: { w: 480, wall: 'w_crypt', g: all('dark'), amb: '#b0a4c4', step: 'slab', props: [['candle', 40, 214], ['candle', 440, 214], ['candle', 150, 146], ['candle', 330, 146]], light: [[80, 108, 1], [400, 108, 1], [40, 196, .7], [440, 196, .7], [240, 40, .7]] },
  aether: { w: 640, far: 'far_magic', wall: 'w_aether', g: all('cobble'), props: [['orb', 60, 150], ['orb', 220, 150], ['stall', 320, 160], ['orb', 420, 150], ['orb', 580, 150], ['fountain', 500, 184]] },
  library: { w: 480, wall: 'w_library', g: ['wood', 'rug', 'rug', 'rug', 'rug', 'wood', 'wood'], amb: 'indoor', step: 'rug', props: [['desk', 230, 170], ['books', 180, 156], ['books', 420, 214], ['orb', 270, 152]] },
  grave: { w: 640, far: 'far_dead', wall: 'w_grave', g: ['forest', 'forest', 'forest/dirt', 'dirt', 'dirt', 'dirt\\forest', 'forest'], amb: 'dusk', props: [['grave', 60, 158], ['grave', 130, 216], ['grave', 230, 154], ['grave', 330, 218], ['grave', 480, 156], ['grave', 570, 214], ['rock', 600, 156]] },
  abbey: { w: 480, far: 'far_mount', wall: 'w_abbey', g: all('slab'), amb: 'dusk', step: 'slab', props: [['rubble', 60, 154], ['pillar', 150, 216], ['pillar', 380, 160], ['rubble', 440, 218]] },
  home: { w: 320, wall: 'w_home', g: all('wood'), amb: 'indoor', props: [['table', 160, 170], ['chair', 134, 172], ['bed', 270, 158], ['barrel', 30, 148]] },
  ratalley: { w: 320, wall: 'w_ratalley', g: all('dark'), amb: 'dark', step: 'cobble', props: [['crate', 40, 156], ['crate', 280, 152], ['barrel', 296, 208], ['crate', 24, 214]] }
};
// 넓은 들판: 소품을 길 양옆으로 흩어 놓는다 (자리는 늘 같다)
const strew = (w, seed, back, front, gap = 130) => { const r = []; let s = seed * 7919 % 2147483647; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let x = 110; x < w - 80; x += gap * (.6 + R() * .8)) { r.push([back[R() * back.length | 0], Math.round(x), 146 + (R() * 9 | 0)]); if (front.length && R() < .62) r.push([front[R() * front.length | 0], Math.round(x + 40 + R() * 50), 223 + (R() * 3 | 0)]); } return r; };
Object.assign(SCN, {
  road: { w: 1600, far: 'far_day', wall: 'w_farm', g: path('grass', 'dirt'), props: [['sign', 84, 150], ...strew(1600, 11, ['hay', 'bush', 'crate', 'rock', 'hay', 'flower'], ['bush', 'tree', 'flower', 'hay'])] },
  westwood: { w: 1920, far: 'far_mount', wall: 'w_forest', g: path('forest', 'dirt'), props: [['sign', 84, 150], ...strew(1920, 23, ['rock', 'bush', 'woodpile', 'rock', 'bush'], ['pine', 'bush', 'pine', 'rock'])] },
  lakeside: { w: 1280, far: 'far_lake', wall: 'w_lake', g: ['grass', 'grass', 'grass/dirt', 'dirt', 'dirt\\grass', 'grass', 'grass'], props: [['sign', 84, 150], ['boat', 640, 150], ...strew(1280, 31, ['reed', 'rock', 'reed', 'flower'], ['reed', 'bush', 'flower', 'tree'], 110)] },
  oldfort: { w: 1280, far: 'far_mount', wall: 'w_ruin', g: ['grass', 'slab', 'slab', 'slab', 'slab', 'grass', 'grass'], amb: 'dim', props: [['sign', 84, 150], ...strew(1280, 41, ['column', 'rubble', 'column', 'rock'], ['rubble', 'bush', 'column'], 120)] },
  pit: { w: 1280, far: 'far_cave', wall: 'w_mine', g: ['cave', 'dirt', 'dirt', 'dirt', 'dirt', 'cave', 'cave'], amb: 'cave', step: 'cave', props: [['sign', 84, 150], ...strew(1280, 53, ['cartm', 'rockc', 'crate', 'rockc'], ['rockc', 'cartm'], 150)], light: [[100, 128, 1.2], [420, 120, 1.2], [740, 120, 1.2], [1060, 120, 1.2]] },
  drains: { w: 960, wall: 'w_sewer', g: all('dark'), amb: 'dark', step: 'cobble', props: strew(960, 61, ['barrel', 'crate', 'rubble'], ['crate'], 170), light: [[160, 112, .9], [480, 112, .9], [800, 112, .9]] },
  snowwood: { w: 1440, far: 'far_peak', wall: 'w_snowwood', g: ['snow', 'snow/cobsnow', 'cobsnow', 'cobsnow', 'cobsnow', 'cobsnow\\snow', 'snow'], snow: 1, step: 'snow', props: [['sign', 84, 150], ...strew(1440, 71, ['snowrock', 'snowpine', 'snowrock'], ['snowpine', 'snowrock'], 140)] },
  islewood: { w: 1600, far: 'far_mount', wall: 'w_isle', g: path('grass', 'dirt'), props: [...strew(1600, 83, ['rock', 'bush', 'rock', 'flower'], ['tree', 'bush', 'tree'])] },
  bog: { w: 1440, far: 'far_swamp', wall: 'w_swamp', g: ['forest', 'forest/mud', 'mud', 'mud', 'mud', 'mud\\forest', 'forest'], amb: 'dim', step: 'forest', props: [...strew(1440, 97, ['deadtree', 'reed', 'reed', 'rock'], ['reed', 'deadtree', 'bush'], 110)] },
  bluff: { w: 1280, far: 'far_sea', wall: 'w_cliff', g: ['grass', 'grass/dirt', 'dirt', 'dirt', 'dirt\\grass', 'grass', 'grass'], props: [...strew(1280, 101, ['rock', 'nest', 'rock', 'bush'], ['rock', 'bush', 'nest'], 140)] },
  port: { w: 960, far: 'far_sea', wall: 'w_port', g: all('cobble'), props: [['barrel', 150, 148], ['crate', 172, 150], ['boat', 420, 148], ['cart', 640, 158], ['crate', 820, 148], ['barrel', 842, 150], ['crate', 300, 222]] },
  dunes: { w: 1600, far: 'far_desert', wall: 'w_desert', g: all('sand'), step: 'sand', props: [['sign', 84, 150], ...strew(1600, 113, ['cactus', 'rock', 'bones', 'cactus'], ['cactus', 'rock', 'bones'], 150)] },
  crystals: { w: 1440, far: 'far_magic', wall: 'w_crystal', g: ['grass', 'grass/dirt', 'dirt', 'dirt', 'dirt\\grass', 'grass', 'grass'], amb: 'dim', props: [['sign', 84, 150], ...strew(1440, 127, ['crystal', 'rock', 'crystal', 'flower'], ['crystal', 'bush'], 140)] },
  under: { w: 1280, wall: 'w_arena', g: all('slab'), amb: 'arena', step: 'slab', props: strew(1280, 131, ['rack', 'pillar', 'ironcage', 'crate'], ['ironcage', 'pillar'], 170), light: [[29, 62, .9], [329, 62, .9], [629, 62, .9], [929, 62, .9], [1229, 62, .9]] }
});
// 33장 뒤의 지역
Object.assign(SCN, {
  ernel: { w: 1920, far: 'far_ernel', wall: 'w_ernel', g: path('forest', 'dirt'), props: strew(1920, 151, ['glowcap', 'bush', 'rock', 'glowcap', 'stump'], ['bush', 'glowcap', 'rock', 'bush'], 120) },
  ernelw: { w: 1600, far: 'far_ernel', wall: 'w_ernelw', g: ['grass', 'grass', 'grass/dirt', 'dirt', 'dirt\\grass', 'grass', 'grass'], props: strew(1600, 163, ['reed', 'rock', 'glowcap', 'reed'], ['reed', 'bush', 'flower', 'glowcap'], 110) },
  elfvil: { w: 1120, far: 'far_ernel', wall: 'w_elf', g: path('grass', 'dirt'), props: [['glowcap', 150, 150], ['flower', 330, 222], ['logs', 720, 150], ['glowcap', 940, 222], ['flower', 520, 148], ['bush', 860, 150]] },
  relic: { w: 1280, wall: 'w_relic', g: all('slab'), amb: 'arena', step: 'slab', props: [['column', 170, 150], ['rubble', 420, 222], ['column', 660, 222], ['rubble', 830, 150], ['column', 1060, 150]], light: [[86, 74, .8], [446, 74, .8], [806, 74, .8], [1166, 74, .8]] },
  relicin: { w: 480, wall: 'w_relic', g: all('slab'), amb: 'deep', step: 'slab', props: [['column', 70, 152], ['column', 410, 152], ['rubble', 330, 222]], light: [[240, 176, 1.1]] },
  roadside: { w: 960, far: 'far_mount', wall: 'w_west', g: path('grass', 'dirt'), props: [['rock', 120, 150], ['bush', 330, 222], ['tree', 780, 224], ['rock', 620, 152]] },
  void: { w: 1600, g: all('void'), amb: '#30304c', step: 'cave', props: [] },
  blackland: { w: 1920, far: 'far_doom', wall: 'w_waste', g: path('ash', 'dirt'), amb: 'dim', step: 'ash', ember: 1, props: strew(1920, 173, ['redstone', 'rock', 'bones', 'deadtree', 'rubble'], ['redstone', 'deadtree', 'bones'], 140) },
  ashen: { w: 1600, far: 'far_doom', wall: 'w_waste', g: all('ash'), amb: 'dusk', step: 'ash', props: strew(1600, 181, ['deadtree', 'rubble', 'deadtree', 'redstone'], ['deadtree', 'rock', 'redstone'], 120) },
  outpost: { w: 1280, far: 'far_doom', wall: 'w_ruin', g: ['ash', 'slab', 'slab', 'slab', 'slab', 'ash', 'ash'], amb: 'dim', step: 'slab', props: strew(1280, 191, ['rubble', 'column', 'barricade', 'crate'], ['rubble', 'barricade'], 150) },
  doomcity: { w: 1600, far: 'far_doom', wall: 'w_doomcity', g: all('cobble'), amb: 'dim', props: [['fountainb', 430, 178], ['rubble', 150, 152], ['cart', 300, 214], ['rubble', 620, 222], ['rubble', 820, 150], ['barrel', 980, 148], ['rubble', 1130, 218], ['lamp', 1240, 146], ['rubble', 1420, 154]] },
  doompal: { w: 960, far: 'far_doom', wall: 'w_doompal', g: all('slab'), amb: 'dim', step: 'slab', props: [['rubble', 130, 152], ['column', 330, 222], ['rubble', 520, 218], ['fountainb', 700, 184], ['rubble', 860, 152]] },
  basecamp: { w: 1120, far: 'far_doom', wall: 'w_base', g: path('ash', 'dirt'), amb: 'dusk', step: 'dirt', props: [['campfire', 480, 164], ['barricade', 1050, 150], ['crate', 250, 148], ['barrel', 272, 150], ['logs', 700, 150], ['barricade', 60, 222], ['crate', 860, 222]], light: [[480, 154, 1.4], [159, 78, .8], [497, 78, .8], [803, 78, .8]] },
  ball: { w: 480, wall: 'w_ball', g: all('rug'), step: 'rug', props: [], light: [[146, 20, 1.6], [334, 20, 1.6]] },
  skyd: { w: 640, far: 'far_cloudd', fly: 1, g: all('void'), props: [] },
  sky: { w: 640, far: 'far_cloud', fly: 1, g: all('void'), props: [] },
  crater: { w: 960, far: 'far_doom', g: all('ash'), amb: 'fire', step: 'ash', ember: 1, props: [] },
  lastfield: { w: 800, far: 'far_doom', g: all('ash'), amb: 'dim', step: 'ash', props: [['redstone', 60, 150], ['redstone', 740, 152], ['bones', 700, 222]] },
  greenfield: { w: 800, far: 'far_day', wall: 'w_west', g: all('grass'), props: [['flower', 120, 148], ['flower', 330, 222], ['flower', 560, 150], ['bush', 700, 222]] },
  westhome: { w: 1120, far: 'far_mount', wall: 'w_west', g: path('grass', 'dirt'), props: [['stump', 190, 152], ['flower', 330, 222], ['bush', 860, 222], ['rock', 980, 150]] },
  westedge: { w: 1600, far: 'far_ernel', wall: 'w_forest', g: path('forest', 'dirt'), props: strew(1600, 199, ['stump', 'rock', 'bush', 'glowcap'], ['tree', 'bush', 'pine'], 130) }
});
const PIL = { props: [['pillar', 90, 164], ['pillar', 200, 206], ['pillar', 300, 162], ['pillar', 400, 208], ['rockc', 250, 224], ['rockc', 150, 150]] };
async function setScene(id, o = {}) {
  sweep(); const s = SCN[id]; const files = ['bg/tiles.png']; if (s.far) files.push('bg/' + s.far + '.png'); if (s.wall) files.push('bg/' + s.wall + '.png');
  const props = [...s.props.filter(p => !(o.hide || []).includes(p[0])).filter(p => p[0] === 'sign' || !(o.clear || []).some(x => x && Math.abs(x - p[1]) < 34)), ...(o.props || [])]; for (const p of props) files.push('bg/p_' + p[0] + '.png'); await need(files);
  const T = IMG['bg/tiles.png'], w = s.w, [c, g] = mk(w, 176); let seed = id.length * 7 + 3; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let j = 0; j < 11; j++) for (let i = 0; i < w / 16; i++) {
    let k = s.g[Math.min(6, j)], row, v; if (k === 'void') continue; if (k.includes('/')) { row = TK.length + FRG[k]; v = R() * 4 | 0; } else if (k.includes('\\')) { const [b, a] = k.split('\\'); row = TK.length + FRG[a + '/' + b]; v = 4 + (R() * 4 | 0); }
    else { row = TK.indexOf(k); v = R() < .72 ? R() * 3 | 0 : R() * 6 | 0; if (/cobble|cobsnow/.test(k)) v = (j % 2) + (R() < .1 ? 4 : R() < .5 ? 2 : 0); if (/slab|dark/.test(k)) v = R() < .08 && k === 'slab' ? 5 : (i + j) % 2; if (k === 'wood') v = (i * 2 + j) % 6; if (k === 'rug') v = 0; if (v > 5) v = 5; }
    g.drawImage(T, v * 16, row * 16, 16, 16, i * 16, j * 16, 16, 16);
    if (k === 'rug' && j < 7 && s.g[j - 1] !== 'rug') g.drawImage(T, 96, row * 16, 16, 2, i * 16, j * 16, 16, 2); if (k === 'rug' && j < 6 && s.g[j + 1] !== 'rug') g.drawImage(T, 112, row * 16 + 14, 16, 2, i * 16, j * 16 + 14, 16, 2);
  }
  G.scene = { id, ...s, ground: c, amb: o.amb !== undefined ? o.amb : s.amb, snow: o.snow ?? s.snow }; G.props = props.map(([n, x, z, dir]) => ({ n, x, z, dir, d: PROPDATA[n] })); for (const c of G.props) if (c.n === 'chair' && !c.dir) { const t = G.props.filter(q => /table|desk|bed|bench/.test(q.n)).sort((a, b) => Math.hypot(a.x - c.x, (a.z - c.z) * 2) - Math.hypot(b.x - c.x, (b.z - c.z) * 2))[0]; c.dir = t && t.x < c.x ? -1 : 1; } G.shakeT = 0; G.actors = []; G.fx = []; G.player = null; G.boss = null; G.bossUI = null; G.timer = null; G.cam = { x: 0, tx: null, zoom: 1 }; G.goal = null; G.bounds = null; G.hint = null; G.stopAI = false; G.gray = 0; G.noHud = 0; G.slow = 1; G.noCombo = 0; G.count = null; G.gauge = null; G.caption = null; G.targets = null; G.wild = null;
}
function ground(x, z) { const s = G.scene; if (s.step) return s.step; const k = s.g[clamp((z - GY) / 16 | 0, 0, 6)]; return k.split(/[\/\\]/)[k.includes('\\') ? 0 : k.includes('/') ? 1 : 0]; }
function solid(x, z, r = 5) { for (const p of G.props) if (p.d.sol && Math.abs(x - p.x) < p.d.sol + r && Math.abs(z - p.z + 2) < 6) return p; return null; }
const flakes = Array.from({ length: 46 }, () => ({ x: rnd(0, 340), y: rnd(0, 250), v: rnd(.25, .7), s: rnd(0, 6), b: Math.random() < .3 }));
function drawWorld() {
  const s = G.scene; W.fillStyle = '#120e1c'; W.fillRect(0, 0, VW, VH); if (!s) return; const cx = Math.round(G.cam.x);
  let sx = 0, sy = 0; if (G.shakeT > 0 && opt.shake) { const f = (G.t / 32 | 0) * 2.4, a = (G.shake + .4) * Math.pow(G.shakeT / (G.shakeM || G.shakeT), .8); sx = Math.round(Math.sin(f * 1.7) * a); sy = Math.round(Math.cos(f * 2.3) * a * .8); }
  W.save(); const oy = G.cam.oy = Math.round(G.cam.oyf || 0); W.translate(sx, sy - oy);
  if (s.fall) { const f = IMG['bg/' + s.far + '.png'], o = Math.round(G.t * .38) % 264; for (let y = -o; y < 330; y += 264) { W.drawImage(f, 0, y); W.save(); W.translate(0, y + 264); W.scale(1, -1); W.drawImage(f, 0, 0); W.restore(); } } else if (s.fly) { const f = IMG['bg/' + s.far + '.png'], k = s.fly, o = Math.round(G.t * .09 * k) % 480, q = Math.round(G.t * .2 * k) % 480; for (let x = -o; x < VW; x += 480) W.drawImage(f, x, 0); W.save(); W.translate(0, 264); W.scale(1, -1); for (let x = -q; x < VW; x += 480) W.drawImage(f, x, 0); W.restore(); for (let x = -q; x < VW; x += 480) W.drawImage(f, x, 264); } else if (s.far) { const f = IMG['bg/' + s.far + '.png'], o = Math.round(cx * .28) % 480; W.drawImage(f, -o, 0); if (480 - o < VW) W.drawImage(f, 480 - o, 0); }
  if (s.wall) { const f = IMG['bg/' + s.wall + '.png']; for (let x = -cx % f.width; x < VW; x += f.width) W.drawImage(f, x, 0); }
  if (!s.fly) W.drawImage(s.ground, -cx, GY);
  const sh = IMG['fx/shadow.png']; const L = [];
  for (const p of G.props) if (p.x - cx > -160 && p.x - cx < VW + 160) L.push([p.z, () => { const im = IMG['bg/p_' + p.n + '.png'], d = p.d; if (im && (p.by ? p.by.face : p.dir) < 0) { W.save(); W.translate(Math.round(p.x) - cx, 0); W.scale(-1, 1); W.drawImage(im, 0, 0, d.w, d.h, -Math.round(d.w / 2), Math.round(p.z - d.ay), d.w, d.h); W.restore(); } else if (im) W.drawImage(im, d.n > 1 ? ((G.t / 130 | 0) % d.n) * d.w : 0, 0, d.w, d.h, Math.round(p.x - d.w / 2) - cx, Math.round(p.z - d.ay), d.w, d.h); }]);
  for (const a of G.actors) { if (a.hide) continue; const sw = a.sw || 24; if (!a.noShadow && !s.fly) { const q = Math.max(8, sw - Math.min(12, a.y / 6 | 0)); W.globalAlpha = .45; W.drawImage(sh, 0, 0, 32, 10, Math.round(a.x - q / 2) - cx, Math.round(a.z - q * .16) - 1, q, Math.max(3, q * .3 | 0)); W.globalAlpha = 1; } L.push([a.z + (a.zo || 0), () => a.draw(W, cx)]); }
  for (const f of G.fx) L.push([f.z + 1, () => f.draw(W, cx)]);
  L.sort((a, b) => a[0] - b[0]); for (const l of L) l[1]();
  if (G.goal && G.goal.x !== undefined && G.controls) { const gx = clamp(G.goal.x - cx, 10, VW - 10), b = Math.sin(G.t / 180) * 2 | 0; if (G.goal.x - cx > VW - 6 || G.goal.x - cx < 6) icon(W, 'right', gx - 8 + b, 176); else icon(W, 'down', gx - 8, (G.goal.z || 178) - 50 + b); }
  if (G.roam && G.controls) for (const a of G.actors) if ((a.mark === 'bang' || a.mark === 'q_done') && (a.x < cx - 4 || a.x > cx + VW + 4)) { const l = a.x < cx, b = Math.sin(G.t / 200) * 2 | 0; icon(W, a.mark, l ? 4 + b : VW - 20 - b, 136); }
  if (s.ember) for (let i = 0; i < 26; i++) { const t = (G.t / 34 + i * 47) % 260, x = (i * 71 + Math.sin(t / 22 + i) * 14 + 640 - cx * .9) % 330; W.fillStyle = ['#e88860', '#f8dc74', '#cc5444'][i % 3]; W.fillRect(x | 0, 240 - t | 0, 1, i % 4 ? 1 : 2); }
  if (s.snow) for (const f of flakes) { const y = (f.y + G.t * f.v * .06) % 250, x = ((f.x + Math.sin(G.t / 900 + f.s) * 10 - cx * (f.b ? 1 : .7)) % 330 + 330) % 330; W.fillStyle = f.b ? '#f8f4ec' : '#dcdce4'; W.fillRect(x - 5 | 0, y - 5 | 0, f.b ? 2 : 1, f.b ? 2 : 1); }
  W.restore();
  const amb = AMB[s.amb] || s.amb;
  if (amb) { LIT.globalCompositeOperation = 'source-over'; LIT.fillStyle = amb; LIT.fillRect(0, 0, VW, VH); LIT.globalCompositeOperation = 'lighten'; const lt = IMG['fx/light.png']; const put = (x, y, k) => { const q = k * (1 + ((G.t / 160 | 0) % 2) * .04), w = 96 * q * 1.5 | 0, h = 64 * q * 1.5 | 0; LIT.drawImage(lt, Math.round(x - cx - w / 2), Math.round(y - G.cam.oy - h / 2), w, h); }; for (const l of s.light || []) put(...l); for (const a of G.actors) if (a.lamp) put(a.x, a.z - 14, a.lamp); W.globalCompositeOperation = 'multiply'; W.drawImage(litC, 0, 0); W.globalCompositeOperation = 'source-over'; }
}
function camUpdate(dt) {
  const s = G.scene; if (!s) return; const ot = DLG.on ? 58 : 0; G.cam.oyf = G.cam.oyf || 0; G.cam.oyf += (ot - G.cam.oyf) * Math.min(1, dt * .012); if (Math.abs(ot - G.cam.oyf) < .6) G.cam.oyf = ot; let t = G.cam.x; if (G.cam.tx !== null && G.cam.tx !== undefined) t = (typeof G.cam.tx === 'object' ? G.cam.tx.x : G.cam.tx) - VW / 2; else if (G.player) t = G.player.x + G.player.face * 22 - VW / 2;
  let a = 0, b = s.w - VW; if (G.bounds) { a = clamp(G.bounds[0], 0, b); b = clamp(G.bounds[1] - VW, a, b); } t = clamp(t, a, b); G.cam.x += (t - G.cam.x) * Math.min(1, dt * (G.cam.sp || .0055)); if (Math.abs(t - G.cam.x) < .4) G.cam.x = t;
}
const snapCam = () => { for (let i = 0; i < 60; i++) camUpdate(100); };
