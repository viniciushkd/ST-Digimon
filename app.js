/* ============================================================================
   Digimon Tamagotchi — versão standalone (HTML/CSS/JS, localStorage)
   Cópia standalone da versão do Muse. O jogo do Muse continua sendo a
   versão principal; esta é uma exportação jogável para GitHub Pages.
   Regras: DOCUMENTAÇÃO OFICIAL v1.0 (novo-sistema-progressao.md),
   v3-spec.md, novos-modos-mini-jogo.md e Regras-Mini-Jogo-Digimon-Card-Battle.md
   ============================================================================ */
'use strict';

/* ---------------- Dados dos 39 Digimon (Grindosaur / Time Stranger, Lv.1) --- */
// hp/sp/atk/def/int/spi/spd = valores base Lv.1. TOTAL do mini jogo =
// HP+SP+ATK+INT+SPI+SPD (DEF não entra). num = nº do Grindosaur.
const DIGIMON = [
  { id:'botamon',            name:'Botamon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Ousado',     hp:308,  sp:200,  atk:125, def:135, int:150,  spi:130, spd:115, num:6,   skill:'Acid Bubbles',        ride:false },
  { id:'koromon',            name:'Koromon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Ousado',     hp:399,  sp:136,  atk:215, def:155, int:80,   spi:110, spd:140, num:9,   skill:'Bubbles',              ride:false },
  { id:'agumon',             name:'Agumon',             stage:2, attr:'Vacina',    type:'Reptile',    pers:'Ousado',     hp:595,  sp:176,  atk:375, def:250, int:105,  spi:150, spd:205, num:21,  skill:'Pepper Breath',        ride:false },
  { id:'greymon',            name:'Greymon',            stage:3, attr:'Vacina',    type:'Dinosaur',   pers:'Ousado',     hp:896,  sp:304,  atk:425, def:300, int:155,  spi:235, spd:275, num:90,  skill:'Mega Flame',           ride:true  },
  { id:'metalgreymon',       name:'MetalGreymon',       stage:4, attr:'Vacina',    type:'Android',    pers:'Ousado',     hp:1631, sp:528,  atk:930, def:795, int:450,  spi:575, spd:565, num:223, skill:'Giga Destroyer',       ride:true  },
  { id:'wargreymon',         name:'WarGreymon',         stage:5, attr:'Vacina',    type:'Dragon Man', pers:'Ousado',     hp:1917, sp:640,  atk:1120,def:905, int:645,  spi:735, spd:785, num:312, skill:'Terra Force',          ride:true  },
  { id:'punimon',            name:'Punimon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Amigável',   hp:371,  sp:120,  atk:175, def:120, int:70,   spi:100, spd:135, num:5,   skill:'Acid Bubbles',        ride:false },
  { id:'tsunomon',           name:'Tsunomon',           stage:1, attr:'Sem dados', type:'Lesser',     pers:'Amigável',   hp:385,  sp:160,  atk:205, def:150, int:100,  spi:115, spd:140, num:11,  skill:'Acid Bubbles',        ride:false },
  { id:'gabumon',            name:'Gabumon',            stage:2, attr:'Dados',     type:'Reptile',    pers:'Sociável',   hp:595,  sp:312,  atk:250, def:175, int:205,  spi:155, spd:210, num:43,  skill:'Blue Blaster',        ride:false },
  { id:'garurumon',          name:'Garurumon',          stage:3, attr:'Vacina',    type:'Beast',      pers:'Amigável',   hp:623,  sp:480,  atk:250, def:225, int:280,  spi:245, spd:375, num:87,  skill:'Fox Fire',            ride:true  },
  { id:'weregarurumon',      name:'WereGarurumon',      stage:4, attr:'Vacina',    type:'Beast Man',  pers:'Amigável',   hp:1456, sp:528,  atk:1015,def:400, int:445,  spi:485, spd:840, num:229, skill:'Wolf Claw',           ride:true  },
  { id:'metalgarurumon',     name:'MetalGarurumon',     stage:5, attr:'Dados',     type:'Android',    pers:'Amigável',   hp:1281, sp:976,  atk:905, def:690, int:865,  spi:710, spd:990, num:364, skill:'Freezing Breath',     ride:true  },
  { id:'pabumon',            name:'Pabumon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Tolerante',  hp:357,  sp:192,  atk:120, def:105, int:130,  spi:110, spd:125, num:4,   skill:'Adhesive Bubble Blow',ride:false },
  { id:'motimon',            name:'Motimon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Tolerante',  hp:385,  sp:184,  atk:150, def:135, int:190,  spi:130, spd:130, num:19,  skill:'Elastic Bubbles',     ride:false },
  { id:'tentomon',           name:'Tentomon',           stage:2, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:454,  sp:272,  atk:180, def:260, int:275,  spi:200, spd:190, num:28,  skill:'Super Shocker',       ride:false },
  { id:'kabuterimon',        name:'Kabuterimon',        stage:3, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:553,  sp:344,  atk:275, def:325, int:395,  spi:355, spd:210, num:85,  skill:'Electro Shocker',     ride:true  },
  { id:'megakabuterimon',    name:'MegaKabuterimon',    stage:4, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:1372, sp:728,  atk:440, def:885, int:720,  spi:725, spd:470, num:198, skill:'Horn Buster',         ride:true  },
  { id:'herculeskabuterimon',name:'HerculesKabuterimon',stage:5, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:1917, sp:816,  atk:605, def:905, int:865,  spi:825, spd:735, num:334, skill:'Giga Blaster',        ride:true  },
  { id:'yokomon',            name:'Yokomon',            stage:1, attr:'Sem dados', type:'Bulb',       pers:'Astuto',     hp:399,  sp:192,  atk:150, def:140, int:170,  spi:125, spd:130, num:17,  skill:'Soap Flower',         ride:false },
  { id:'biyomon',            name:'Biyomon',            stage:2, attr:'Vacina',    type:'Baby Bird',  pers:'Tolerante',  hp:441,  sp:360,  atk:200, def:165, int:250,  spi:190, spd:210, num:32,  skill:'Spiral Twister',      ride:false },
  { id:'birdramon',          name:'Birdramon',          stage:3, attr:'Vacina',    type:'Giant Bird', pers:'Tolerante',  hp:693,  sp:520,  atk:225, def:175, int:375,  spi:260, spd:325, num:99,  skill:'Meteor Wing',         ride:true  },
  { id:'garudamon',          name:'Garudamon',          stage:4, attr:'Vacina',    type:'Bird Man',   pers:'Tolerante',  hp:1029, sp:824,  atk:665, def:530, int:880,  spi:555, spd:705, num:204, skill:'Shadow Wing',         ride:true  },
  { id:'hououmon',           name:'Hououmon',           stage:5, attr:'Vacina',    type:'Holy Beast', pers:'Tolerante',  hp:1826, sp:1200, atk:390, def:475, int:1400, spi:825, spd:860, num:335, skill:'Starlight Explosion', ride:true  },
  { id:'tanemon',            name:'Tanemon',            stage:1, attr:'Sem dados', type:'Bulb',       pers:'Sociável',   hp:385,  sp:192,  atk:165, def:140, int:155,  spi:120, spd:130, num:10,  skill:'Adhesive Bubble Blow',ride:false },
  { id:'palmon',             name:'Palmon',             stage:2, attr:'Dados',     type:'Vegetation', pers:'Sociável',   hp:609,  sp:184,  atk:275, def:205, int:215,  spi:170, spd:195, num:53,  skill:'Poison Ivy',          ride:false },
  { id:'togemon',            name:'Togemon',            stage:3, attr:'Dados',     type:'Vegetation', pers:'Sociável',   hp:965,  sp:344,  atk:275, def:300, int:275,  spi:285, spd:230, num:130, skill:'Needle Spray',        ride:true  },
  { id:'lillymon',           name:'Lillymon',           stage:4, attr:'Dados',     type:'Pixie',      pers:'Sociável',   hp:1519, sp:824,  atk:625, def:400, int:500,  spi:830, spd:500, num:263, skill:'Flower Cannon',       ride:false },
  { id:'rosemon',            name:'Rosemon',            stage:5, attr:'Dados',     type:'Pixie',      pers:'Sociável',   hp:1463, sp:1024, atk:820, def:690, int:1075, spi:800, spd:785, num:367, skill:'Thorn Whip',          ride:false },
  { id:'poyomon',            name:'Poyomon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Iluminado',  hp:336,  sp:376,  atk:80,  def:80,  int:155,  spi:120, spd:145, num:7,   skill:'Acid Bubbles',        ride:false },
  { id:'bukamon',            name:'Bukamon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Imprudente', hp:315,  sp:336,  atk:80,  def:120, int:205,  spi:165, spd:130, num:18,  skill:'Air Bubbles',         ride:false },
  { id:'gomamon',            name:'Gomamon',            stage:2, attr:'Vacina',    type:'Sea Beast',  pers:'Imprudente', hp:637,  sp:224,  atk:220, def:220, int:220,  spi:180, spd:195, num:23,  skill:'Marching Fishes',   ride:false },
  { id:'ikkakumon',          name:'Ikkakumon',          stage:3, attr:'Vacina',    type:'Sea Beast',  pers:'Imprudente', hp:965,  sp:344,  atk:325, def:245, int:280,  spi:260, spd:230, num:82,  skill:'Harpoon Torpedo',     ride:true  },
  { id:'zudomon',            name:'Zudomon',            stage:4, attr:'Vacina',    type:'Sea Beast',  pers:'Imprudente', hp:1715, sp:472,  atk:855, def:665, int:605,  spi:595, spd:510, num:212, skill:"Vulcan's Hammer",     ride:true  },
  { id:'vikemon',            name:'Vikemon',            stage:5, attr:'Livre',     type:'Beast Man',  pers:'Imprudente', hp:2100, sp:664,  atk:905, def:775, int:865,  spi:760, spd:765, num:418, skill:'Arctic Blizzard',     ride:true  },
  { id:'tokomon',            name:'Tokomon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Iluminado',  hp:280,  sp:312,  atk:140, def:120, int:165,  spi:115, spd:205, num:13,  skill:'Bite',                ride:false },
  { id:'patamon',            name:'Patamon',            stage:2, attr:'Dados',     type:'Mammal',     pers:'Iluminado',  hp:496,  sp:360,  atk:165, def:140, int:300,  spi:195, spd:205, num:51,  skill:'Air Shot',            ride:false },
  { id:'angemon',            name:'Angemon',            stage:3, attr:'Vacina',    type:'Angel',      pers:'Iluminado',  hp:623,  sp:392,  atk:350, def:225, int:440,  spi:315, spd:250, num:84,  skill:"Heaven's Knuckle",    ride:false },
  { id:'magnaangemon',       name:'MagnaAngemon',       stage:4, attr:'Vacina',    type:'High Angel', pers:'Iluminado',  hp:1113, sp:720,  atk:420, def:620, int:1105, spi:790, spd:540, num:221, skill:"Heaven's Gate",        ride:false },
  { id:'seraphimon',         name:'Seraphimon',         stage:5, attr:'Vacina',    type:'Seraph',     pers:'Iluminado',  hp:1736, sp:976,  atk:475, def:670, int:1455, spi:1040,spd:785, num:328, skill:'Strike of the Seven Stars', ride:false },
];
const DIGI_BY_ID = {};
DIGIMON.forEach(d => { DIGI_BY_ID[d.id] = d; });

/* ---------------- Linhas evolutivas (7 linhas, 39 Digimon) ---------------- */
const EVOLVE = {
  botamon: ['koromon'], koromon: ['agumon'], agumon: ['greymon'], greymon: ['metalgreymon'], metalgreymon: ['wargreymon'],
  punimon: ['tsunomon'], tsunomon: ['gabumon'], gabumon: ['garurumon'], garurumon: ['weregarurumon'], weregarurumon: ['metalgarurumon'],
  pabumon: ['motimon', 'yokomon', 'tanemon'],
  motimon: ['tentomon'], tentomon: ['kabuterimon'], kabuterimon: ['megakabuterimon'], megakabuterimon: ['herculeskabuterimon'],
  yokomon: ['biyomon'], biyomon: ['birdramon'], birdramon: ['garudamon'], garudamon: ['hououmon'],
  tanemon: ['palmon'], palmon: ['togemon'], togemon: ['lillymon'], lillymon: ['rosemon'],
  poyomon: ['bukamon', 'tokomon'],
  bukamon: ['gomamon'], gomamon: ['ikkakumon'], ikkakumon: ['zudomon'], zudomon: ['vikemon'],
  tokomon: ['patamon'], patamon: ['angemon'], angemon: ['magnaangemon'], magnaangemon: ['seraphimon'],
};
const PREV = {};
Object.keys(EVOLVE).forEach(from => EVOLVE[from].forEach(to => { PREV[to] = from; }));

/* ---------------- Constantes do sistema v1.0 ---------------- */
const STAGES = ['Bebê I', 'Bebê II', 'Criança', 'Adulto', 'Perfeito', 'Mega'];
const STAGE_MAX = [100, 110, 120, 130, 140, 150];
// EXP total para alcançar cada nível (índice 0 = Nv. 1)
const LEVEL_TABLE = [
  [0, 10, 30, 50, 90, 150, 230, 330, 450],                       // Bebê I (máx 9)
  [90, 160, 250, 370, 530, 730, 940, 1150, 1360, 1570],          // Bebê II
  [530, 650, 810, 1010, 1250, 1550, 1910, 2330, 2810, 3350],     // Criança
  [1250, 1550, 1950, 2350, 2810, 3350, 4000, 4800, 5800, 7000],  // Adulto
  [2810, 3350, 4000, 4800, 5800, 7000, 8500, 10300, 12500, 15000], // Perfeito
  [5800, 7000, 8500, 10300, 12500, 15000, 18000, 21500, 25500, 30000], // Mega
];
const ATTRS = ['hp', 'sp', 'atk', 'def', 'int', 'spi', 'spd'];
const ATTR_LABEL = { hp: 'HP', sp: 'SP', atk: 'ATK', def: 'DEF', int: 'INT', spi: 'SPI', spd: 'SPD' };
const SAVE_KEY = 'digimon-tamagotchi-save-v1';

const FOODS = {
  carne:   { name: 'Carne',   img: 'assets/comida-carne.png' },
  cenoura: { name: 'Cenoura', img: 'assets/comida-cenoura.png' },
  frutas:  { name: 'Frutas',  img: 'assets/comida-frutas.png' },
};
const TOYS = {
  ursinho: { name: 'Ursinho', img: 'assets/brinquedo-ursinho.png', carinho: 10, exp: 15 },
  bola:    { name: 'Bola',    img: 'assets/brinquedo-bola.png',    carinho: 5,  exp: 5 },
};
const FOOD_ORDER = ['carne', 'cenoura', 'frutas'];
const ATTR_ICON = {
  'Vacina': 'assets/atributo-vacina.png',
  'Vírus': 'assets/atributo-virus.png',
  'Dados': 'assets/atributo-dados.png',
  'Sem dados': 'assets/atributo-sem-dados.png',
  'Livre': 'assets/atributo-sem-dados.png',
};
const STAGE_COLORS = {
  0: '#f2c94c', 1: '#f2994a', 2: '#6fcf97', 3: '#56ccf2', 4: '#bb6bd9', 5: '#eb5757',
};
const SPEECH = {
  favFood: 'Hmm, minha favorita! Que delícia!',
  neutralFood: 'Hmm, que gostoso!',
  badFood: 'Eca! Não gosto disso...',
  water: 'Glup glup! Que sede!',
  sleep: 'Boa noite... Zzz',
  wake: 'Acordei! Vamos brincar?',
  evolve: 'Eu digievoluí! Olha só como fiquei!',
  dedigivolve: 'Voltei a ser como antes...',
  toy1: 'Oba! Meu ursinho!',
  toy2: 'Vamos jogar bola!',
  caress: 'Hihihi, que carinho bom!',
  win: 'Eu venci! Sou demais!',
  lose: 'Poxa, perdi dessa vez...',
  draw: 'Empate! Foi por pouco!',
};

/* Preferência de comida PROVISÓRIA (a tabela aprovada por Digimon ainda está
   pendente; regra determinística simples por tipo do Grindosaur).
   Favorita por tipo; neutra = próxima no ciclo; não gosta = a restante. */
const FAV_BY_TYPE = {
  'Reptile': 'carne', 'Dinosaur': 'carne', 'Dragon Man': 'carne', 'Beast': 'carne',
  'Beast Man': 'carne', 'Sea Beast': 'carne', 'Mammal': 'carne', 'Android': 'carne',
  'Insectoid': 'cenoura', 'Vegetation': 'cenoura', 'Bulb': 'cenoura', 'Pixie': 'cenoura',
  'Slime': 'frutas', 'Lesser': 'frutas', 'Baby Bird': 'frutas', 'Giant Bird': 'frutas',
  'Bird Man': 'frutas', 'Holy Beast': 'frutas', 'Angel': 'frutas', 'High Angel': 'frutas',
  'Seraph': 'frutas',
};
function foodPreference(digimonId) {
  const d = DIGI_BY_ID[digimonId];
  const fav = FAV_BY_TYPE[d.type] || 'frutas';
  const i = FOOD_ORDER.indexOf(fav);
  return { fav, neutral: FOOD_ORDER[(i + 1) % 3], disliked: FOOD_ORDER[(i + 2) % 3] };
}

/* ---------------- Lógica pura do sistema v1.0 ---------------- */
function levelFor(stageIdx, expProg) {
  const t = LEVEL_TABLE[stageIdx];
  if (expProg < t[0]) return 0;
  let lv = 1;
  for (let i = 0; i < t.length; i++) { if (expProg >= t[i]) lv = i + 1; }
  return lv;
}
function maxLevel(stageIdx) { return LEVEL_TABLE[stageIdx].length; }
function nextLevelExp(stageIdx, level) {
  const t = LEVEL_TABLE[stageIdx];
  if (level >= t.length) return null;      // nível máximo do estágio
  if (level === 0) return t[0];            // Nv. 0 -> próximo é o Nv. 1
  return t[level];                          // level é 1-based; t[level] = próximo nível
}
function levelFloorExp(stageIdx, level) {
  const t = LEVEL_TABLE[stageIdx];
  if (level === 0) return 0;
  return t[level - 1];
}
function evolveReqExp(stageIdx) {
  if (stageIdx >= 5) return null;
  return LEVEL_TABLE[stageIdx][4]; // Nv. 5
}
function growthPct(level) { return level >= 6 ? Math.min(50, (level - 5) * 10) : 0; }
function transferPct(level) { return growthPct(level); }

function baseStats(id) {
  const d = DIGI_BY_ID[id];
  const out = {};
  ATTRS.forEach(a => { out[a] = d[a]; });
  return out;
}
function ownGrowth(base, level) {
  const pct = growthPct(level) / 100;
  const out = {};
  ATTRS.forEach(a => { out[a] = Math.ceil(base[a] * pct); });
  return out;
}
function finalAttrs(id, level, inherited) {
  const base = baseStats(id);
  const growth = ownGrowth(base, level);
  const out = {};
  ATTRS.forEach(a => { out[a] = base[a] + growth[a] + (inherited[a] || 0); });
  return { base, growth, final: out };
}
/* Bônus transferido ao digievoluir no nível L (só sobre o crescimento próprio). */
function computeTransfer(base, level) {
  const growth = ownGrowth(base, level);
  const pct = transferPct(level) / 100;
  const out = {};
  ATTRS.forEach(a => { out[a] = Math.ceil(growth[a] * pct); });
  return out;
}
/* TOTAL do mini jogo: HP+SP+ATK+INT+SPI+SPD (DEF não entra). */
function totalOf(attrs) {
  return attrs.hp + attrs.sp + attrs.atk + attrs.int + attrs.spi + attrs.spd;
}
/* Vantagem de atributo: Vacina > Vírus > Dados > Vacina. Retorna 'a', 'b' ou null. */
function advantageOf(attrA, attrB) {
  const beats = { 'Vacina': 'Vírus', 'Vírus': 'Dados', 'Dados': 'Vacina' };
  if (beats[attrA] === attrB) return 'a';
  if (beats[attrB] === attrA) return 'b';
  return null;
}
function upsetChance(stageDiff) {
  // diferença de estágios do adversário acima do favorecido (0..5)
  const table = [60, 50, 40, 30, 20, 10];
  return table[Math.max(0, Math.min(5, stageDiff))] / 100;
}
/* Resolve uma rodada. card: {total, stageIdx, attr}. Retorna {winner, upset, text}. */
function resolveRound(cardP, cardO, rng) {
  const r = rng || Math.random;
  if (cardP.total === cardO.total) {
    return { winner: null, upset: false, text: 'Empate! Os TOTALs são iguais.' };
  }
  const adv = advantageOf(cardP.attr, cardO.attr);
  if (adv === 'a' && cardP.total < cardO.total) {
    const chance = upsetChance(cardO.stageIdx - cardP.stageIdx);
    if (r() < chance) {
      return { winner: 'player', upset: true, text: 'Virada! Vantagem de atributo (' + Math.round(chance * 100) + '%) superou o TOTAL menor!' };
    }
    return { winner: 'opp', upset: false, text: 'A vantagem de atributo não foi suficiente.' };
  }
  if (adv === 'b' && cardO.total < cardP.total) {
    const chance = upsetChance(cardP.stageIdx - cardO.stageIdx);
    if (r() < chance) {
      return { winner: 'opp', upset: true, text: 'Virada do adversário! Vantagem de atributo (' + Math.round(chance * 100) + '%) superou o TOTAL menor!' };
    }
    return { winner: 'player', upset: false, text: 'A vantagem de atributo do adversário não foi suficiente.' };
  }
  if (cardP.total > cardO.total) return { winner: 'player', upset: false, text: 'Seu TOTAL foi maior!' };
  return { winner: 'opp', upset: false, text: 'O TOTAL do adversário foi maior.' };
}
function randomFoods(rng) {
  const r = (rng || Math.random)();
  const n = r < 0.5 ? 1 : (r < 0.8 ? 2 : 3);
  const out = {};
  for (let i = 0; i < n; i++) {
    const f = FOOD_ORDER[Math.floor((rng || Math.random)() * 3)];
    out[f] = (out[f] || 0) + 1;
  }
  return out;
}
function randomToys(rng) {
  const r = (rng || Math.random)();
  const n = r < 0.4 ? 0 : (r < 0.8 ? 1 : 2);
  const out = {};
  const keys = Object.keys(TOYS);
  for (let i = 0; i < n; i++) {
    const t = keys[Math.floor((rng || Math.random)() * keys.length)];
    out[t] = (out[t] || 0) + 1;
  }
  return out;
}
function shuffle(arr, rng) {
  const r = rng || Math.random;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}
function fmt(n) { return Math.floor(n).toString(); }
function fmtTime(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(s / 60);
  const ss = s % 60;
  return m + ':' + (ss < 10 ? '0' : '') + ss;
}

/* ---------------- Estado (localStorage) ---------------- */
let S = null;            // estado salvo
let currentScreen = 'screen-starter';
let bubbleTimer = null;
let msgTimer = null;

function newGameState(starterId) {
  const now = Date.now();
  const inherited = {};
  ATTRS.forEach(a => { inherited[a] = 0; });
  return {
    version: 1,
    pet: {
      digimonId: starterId, energy: 50, hunger: 50, affection: 50,
      expProg: 0, expHist: 0, inherited: inherited, records: {},
      sleeping: false, sleepStart: null, lastSeen: now,
      waterReadyAt: 0, caressReadyAt: 0, recovery: false, dead: false,
    },
    discovered: [starterId],
    history: [{ digimonId: starterId, kind: 'start' }],
    inventory: { carne: 2, cenoura: 2, frutas: 2 },
    toys: { ursinho: 0, bola: 0 },
  };
}
function save() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* armazenamento indisponível */ }
}
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const st = JSON.parse(raw);
    if (!st || !st.pet || !DIGI_BY_ID[st.pet.digimonId]) return null;
    return st;
  } catch (e) { return null; }
}
function petStageIdx(st) { return DIGI_BY_ID[st.pet.digimonId].stage; }
function petLevel(st) { return levelFor(petStageIdx(st), st.pet.expProg); }
function statMax(st) { return STAGE_MAX[petStageIdx(st)]; }
function addExp(st, n) { st.pet.expProg += n; st.pet.expHist += n; }

/* ---------------- Passagem do tempo (decaimento, sono, morte) ---------------- */
function applyAwakeDecay(pet, hours) {
  pet.energy = Math.max(0, pet.energy - 1 * hours);
  pet.hunger = Math.max(0, pet.hunger - 1 * hours);
  pet.affection = Math.max(0, pet.affection - 0.5 * hours);
}
function applyTimePassage(st, now) {
  const pet = st.pet;
  if (!pet || pet.dead) return { woke: false, died: false };
  let elapsed = now - pet.lastSeen;
  if (elapsed <= 0) { pet.lastSeen = now; return { woke: false, died: false }; }
  const hoursTotal = elapsed / 3600000;
  let woke = false;
  if (pet.sleeping && pet.sleepStart != null) {
    const sleptMs = now - pet.sleepStart;
    const sleptHours = Math.min(sleptMs / 3600000, 8);
    const max = STAGE_MAX[DIGI_BY_ID[pet.digimonId].stage];
    pet.energy = Math.min(max, pet.energy + 12.5 * sleptHours); // +6,25 a cada 30 min
    pet.hunger = Math.max(0, pet.hunger - 0.5 * sleptHours);
    if (sleptMs >= 8 * 3600000) { pet.sleeping = false; pet.sleepStart = null; woke = true; }
    const remainHours = hoursTotal - sleptHours;
    if (remainHours > 0) applyAwakeDecay(pet, remainHours);
  } else {
    applyAwakeDecay(pet, hoursTotal);
  }
  if (pet.affection <= 0) { pet.affection = 0; pet.recovery = true; }
  if (pet.affection >= 50) pet.recovery = false;
  pet.lastSeen = now;
  let died = false;
  if (pet.energy <= 0 || pet.hunger <= 0) {
    pet.energy = Math.max(0, pet.energy);
    pet.hunger = Math.max(0, pet.hunger);
    pet.dead = true;
    died = true;
  }
  return { woke, died };
}

/* ---------------- Digievolução / De-digievolução (regras v1.0) ---------------- */
function transferPreview(st) {
  const pet = st.pet;
  const cur = DIGI_BY_ID[pet.digimonId];
  const level = levelFor(cur.stage, pet.expProg);
  const base = baseStats(pet.digimonId);
  const transfer = computeTransfer(base, level);
  const rec = pet.records[cur.stage] || {};
  const added = {};
  ATTRS.forEach(a => { added[a] = Math.max(0, transfer[a] - (rec[a] || 0)); });
  return { transfer, added, level };
}
function doDigivolve(st, targetId) {
  const pet = st.pet;
  const cur = DIGI_BY_ID[pet.digimonId];
  const stage = cur.stage;
  const level = levelFor(stage, pet.expProg);
  if (pet.sleeping) return { ok: false, error: 'O Digimon está dormindo.' };
  if (pet.recovery) return { ok: false, error: 'Recupere o Carinho primeiro.' };
  if (level < 5) return { ok: false, error: 'Ainda não pode digievoluir (precisa do Nv. 5).' };
  if (!EVOLVE[pet.digimonId] || EVOLVE[pet.digimonId].indexOf(targetId) === -1) {
    return { ok: false, error: 'Evolução inválida.' };
  }
  const prev = transferPreview(st);
  const rec = pet.records[stage] || {};
  ATTRS.forEach(a => {
    rec[a] = Math.max(rec[a] || 0, prev.transfer[a]);
    pet.inherited[a] = (pet.inherited[a] || 0) + prev.added[a];
  });
  pet.records[stage] = rec;
  const newMax = STAGE_MAX[DIGI_BY_ID[targetId].stage];
  pet.energy = Math.min(newMax, pet.energy + 10);
  pet.hunger = Math.min(newMax, pet.hunger + 10);
  pet.affection = Math.min(newMax, pet.affection + 10);
  pet.digimonId = targetId;
  if (st.discovered.indexOf(targetId) === -1) st.discovered.push(targetId);
  st.history.push({ digimonId: targetId, kind: 'evolve' });
  return { ok: true, transfer: prev.transfer, added: prev.added };
}
function doDedigivolve(st) {
  const pet = st.pet;
  const prevId = PREV[pet.digimonId];
  if (!prevId) return { ok: false, error: 'Não há forma anterior.' };
  if (pet.sleeping) return { ok: false, error: 'O Digimon está dormindo.' };
  if (pet.recovery) return { ok: false, error: 'Recupere o Carinho primeiro.' };
  pet.expProg = 0; // novo ciclo; EXP histórica e bônus preservados
  pet.digimonId = prevId;
  pet.energy = Math.max(1, pet.energy - 10);
  pet.hunger = Math.max(1, pet.hunger - 10);
  pet.affection = Math.max(0, pet.affection - 10);
  st.history.push({ digimonId: prevId, kind: 'dedigivolve' });
  return { ok: true, prevId };
}

/* ---------------- Ações do dia a dia ---------------- */
function doFeed(st, foodId) {
  const pet = st.pet;
  if (pet.sleeping) return { ok: false, error: 'O Digimon está dormindo.' };
  if (pet.recovery) return { ok: false, error: 'Recupere o Carinho primeiro.' };
  if ((st.inventory[foodId] || 0) <= 0) return { ok: false, error: 'Você não tem ' + FOODS[foodId].name + ' no estoque.' };
  const pref = foodPreference(pet.digimonId);
  const max = statMax(st);
  let kind = 'neutral';
  if (foodId === pref.fav) {
    pet.hunger = Math.min(max, pet.hunger + 15);
    pet.energy = Math.min(max, pet.energy + 5);
    addExp(st, 10);
    kind = 'fav';
  } else if (foodId === pref.disliked) {
    pet.hunger = Math.max(0, pet.hunger - 5);
    kind = 'bad';
  } else {
    pet.hunger = Math.min(max, pet.hunger + 10);
  }
  st.inventory[foodId]--;
  return { ok: true, kind };
}
function doWater(st, now) {
  const pet = st.pet;
  if (pet.sleeping) return { ok: false, error: 'O Digimon está dormindo.' };
  if (pet.recovery) return { ok: false, error: 'Recupere o Carinho primeiro.' };
  if (now < pet.waterReadyAt) return { ok: false, error: 'A Água estará pronta em ' + fmtTime(pet.waterReadyAt - now) + '.' };
  pet.hunger = Math.min(statMax(st), pet.hunger + 2);
  pet.waterReadyAt = now + 30 * 60 * 1000;
  return { ok: true };
}
function doToy(st, toyId) {
  const pet = st.pet;
  const toy = TOYS[toyId];
  if (pet.sleeping) return { ok: false, error: 'O Digimon está dormindo.' };
  if (pet.recovery) return { ok: false, error: 'Recupere o Carinho primeiro.' };
  if ((st.toys[toyId] || 0) <= 0) return { ok: false, error: 'Você não tem ' + toy.name + ' no estoque.' };
  pet.energy = Math.max(0, pet.energy - 5);
  pet.affection = Math.min(statMax(st), pet.affection + toy.carinho);
  addExp(st, toy.exp);
  st.toys[toyId]--;
  if (pet.affection >= 50) pet.recovery = false;
  return { ok: true };
}
function doCaress(st, now) {
  const pet = st.pet;
  if (!pet.recovery) return { ok: false, error: 'O Carinho gratuito só está disponível durante a recuperação.' };
  if (now < pet.caressReadyAt) return { ok: false, error: 'O Carinho estará pronto em ' + fmtTime(pet.caressReadyAt - now) + '.' };
  pet.affection = Math.min(statMax(st), pet.affection + 5);
  pet.caressReadyAt = now + 30 * 60 * 1000;
  if (pet.affection >= 50) pet.recovery = false;
  return { ok: true };
}
function checkDeath(st) {
  const pet = st.pet;
  if (!pet.dead && (pet.energy <= 0 || pet.hunger <= 0)) {
    pet.energy = Math.max(0, pet.energy);
    pet.hunger = Math.max(0, pet.hunger);
    pet.dead = true;
    return true;
  }
  return false;
}

/* ---------------- Utilidades de interface ---------------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function showScreen(id) {
  currentScreen = id;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const scr = el(id);
  if (scr) scr.classList.add('active');
  window.scrollTo(0, 0);
}
function say(text, gold) {
  const b = el('lcd-bubble');
  const t = el('bubble-text');
  const m = el('lcd-msg');
  if (!b || !t) return;
  m.classList.add('hidden');
  t.textContent = text;
  b.classList.remove('hidden');
  b.classList.toggle('gold', !!gold);
  if (bubbleTimer) clearTimeout(bubbleTimer);
  bubbleTimer = setTimeout(() => { b.classList.add('hidden'); }, gold ? 5000 : 4000);
}
function showMsg(text) {
  const b = el('lcd-bubble');
  const m = el('lcd-msg');
  if (!m) return;
  if (b) b.classList.add('hidden');
  m.textContent = text;
  m.classList.remove('hidden');
  if (msgTimer) clearTimeout(msgTimer);
  msgTimer = setTimeout(() => { m.classList.add('hidden'); }, 3500);
}
function openModal(html) {
  el('modal-content').innerHTML = html;
  el('modal-overlay').classList.remove('hidden');
}
function closeModal() { el('modal-overlay').classList.add('hidden'); }
function gifFor(id) { return 'assets/' + id + '.gif'; }
function stageColor(idx) { return STAGE_COLORS[idx]; }

/* ---------------- Telas: início, principal, coleção, histórico ---------------- */
function renderStarter() {
  const starters = ['botamon', 'punimon', 'pabumon', 'poyomon'];
  el('starter-grid').innerHTML = starters.map(id => {
    const d = DIGI_BY_ID[id];
    return '<div class="starter-card" onclick="chooseStarter(\'' + id + '\')">' +
      '<img src="' + gifFor(id) + '" alt="' + esc(d.name) + '">' +
      '<div class="name">' + esc(d.name) + '</div>' +
      '<div class="stats">HP ' + d.hp + ' · ATK ' + d.atk + '</div>' +
      '<div class="stats">Bebê I · Nº ' + String(d.num).padStart(3, '0') + '</div>' +
      '</div>';
  }).join('');
}
function chooseStarter(id) {
  S = newGameState(id);
  save();
  showMain();
  renderMain();
}
function restartGame() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  S = null;
  closeModal();
  renderStarter();
  showScreen('screen-starter');
}

function renderMain() {
  if (!S) return;
  const pet = S.pet;
  const d = DIGI_BY_ID[pet.digimonId];
  const stage = d.stage;
  const level = levelFor(stage, pet.expProg);
  const max = STAGE_MAX[stage];
  const nextExp = nextLevelExp(stage, level);
  const floorExp = levelFloorExp(stage, level);

  el('pet-name').textContent = d.name;
  el('pet-stage').textContent = STAGES[stage];
  el('pet-level').textContent = 'Nv. ' + level;
  const img = el('pet-img');
  img.src = gifFor(pet.digimonId);
  img.alt = d.name;

  const fill = nextExp ? Math.max(0, Math.min(1, (pet.expProg - floorExp) / (nextExp - floorExp))) : 1;
  el('exp-fill').style.width = (fill * 100).toFixed(1) + '%';
  el('exp-label').textContent = nextExp ? ('EXP ' + pet.expProg + ' / ' + nextExp) : ('EXP ' + pet.expProg + ' / MAX');
  el('exp-hist').textContent = 'EXP histórica: ' + pet.expHist;

  el('bar-energy-fill').style.width = Math.max(0, Math.min(100, pet.energy / max * 100)) + '%';
  el('bar-hunger-fill').style.width = Math.max(0, Math.min(100, pet.hunger / max * 100)) + '%';
  el('bar-affection-fill').style.width = Math.max(0, Math.min(100, pet.affection / max * 100)) + '%';
  el('val-energy').textContent = fmt(pet.energy);
  el('val-hunger').textContent = fmt(pet.hunger);
  el('val-affection').textContent = fmt(pet.affection);

  const sleepTimer = el('sleep-timer');
  if (pet.sleeping && pet.sleepStart != null) {
    const sleptMin = Math.floor((Date.now() - pet.sleepStart) / 60000);
    const leftMin = Math.max(0, 480 - sleptMin);
    sleepTimer.textContent = 'Dormindo... acorda automaticamente em ' + Math.floor(leftMin / 60) + 'h' + String(leftMin % 60).padStart(2, '0');
    sleepTimer.classList.remove('hidden');
  } else {
    sleepTimer.classList.add('hidden');
  }

  // Estados dos botões
  const lowAny = pet.energy <= 5 || pet.hunger <= 5 || pet.affection <= 5;
  const locked = pet.sleeping || pet.recovery;
  el('btn-train').disabled = locked || lowAny;
  el('btn-feed').disabled = locked;
  el('btn-sleep').disabled = pet.recovery;
  el('btn-sleep').textContent = pet.sleeping ? 'Acordar' : 'Dormir';
  el('btn-play').disabled = pet.sleeping;
  el('btn-dex').disabled = locked;
  el('btn-dedigivolve').disabled = locked || !PREV[pet.digimonId];
  el('btn-history').disabled = locked;
  el('btn-status').disabled = locked;

  const canEvolve = level >= 5 && stage < 5 && !pet.sleeping && !pet.recovery;
  el('btn-digivolve').classList.toggle('hidden', !canEvolve);
}
function showMain() {
  if (!S) { renderStarter(); showScreen('screen-starter'); return; }
  if (S.pet.dead) { renderDeath(); showScreen('screen-death'); return; }
  renderMain();
  showScreen('screen-main');
}
function renderDeath() {
  const d = DIGI_BY_ID[S.pet.digimonId];
  el('death-img').src = gifFor(S.pet.digimonId);
  el('death-img').alt = d.name;
  el('death-text').textContent = d.name + ' morreu... A Energia ou a Fome chegou a 0. Cuide melhor do seu próximo Digimon!';
}

function renderDex() {
  const sorted = DIGIMON.slice().sort((a, b) => a.num - b.num);
  el('dex-count').textContent = S.discovered.length + '/39';
  el('dex-grid').innerHTML = sorted.map(d => {
    const found = S.discovered.indexOf(d.id) !== -1;
    return '<div class="dex-tile' + (found ? '' : ' undiscovered') + '" onclick="openDexDetails(\'' + d.id + '\')">' +
      '<div class="' + (found ? '' : 'silhouette') + '"><img src="' + gifFor(d.id) + '" alt=""></div>' +
      '<div class="num">Nº ' + String(d.num).padStart(3, '0') + '</div>' +
      '<div class="name">' + (found ? esc(d.name) : '???') + '</div>' +
      '</div>';
  }).join('');
}
function showDex() { renderDex(); showScreen('screen-dex'); }

function openDexDetails(id) {
  const d = DIGI_BY_ID[id];
  const found = S.discovered.indexOf(id) !== -1;
  if (!found) {
    openModal('<h3>???</h3>' +
      '<div style="text-align:center"><img src="' + gifFor(id) + '" style="width:120px;height:120px;object-fit:contain;image-rendering:pixelated;filter:brightness(0)" alt=""></div>' +
      '<p style="text-align:center">Você ainda não descobriu este Digimon.</p>' +
      '<p style="text-align:center">Nº ' + String(d.num).padStart(3, '0') + '</p>');
    return;
  }
  const isPet = S.pet.digimonId === id;
  let statsHtml = '';
  if (isPet) {
    const level = petLevel(S);
    const fa = finalAttrs(id, level, S.pet.inherited);
    statsHtml = '<p style="text-align:center"><b>Atributos atuais</b> (Nv. ' + level + ')</p><table class="status-table"><tr><th>Atributo</th><th>Base</th><th>Cresc.</th><th>Herdado</th><th>Final</th></tr>' +
      ATTRS.map(a => '<tr><td>' + ATTR_LABEL[a] + '</td><td>' + fa.base[a] + '</td><td>+' + fa.growth[a] + '</td><td>+' + (S.pet.inherited[a] || 0) + '</td><td><b>' + fa.final[a] + '</b></td></tr>').join('') + '</table>';
  } else {
    statsHtml = '<p style="text-align:center"><b>Atributos base Lv.1</b></p><table class="status-table"><tr>' + ATTRS.map(a => '<th>' + ATTR_LABEL[a] + '</th>').join('') + '</tr><tr>' + ATTRS.map(a => '<td>' + d[a] + '</td>').join('') + '</tr></table>';
  }
  openModal('<h3>' + esc(d.name) + '</h3>' +
    '<div style="text-align:center"><img src="' + gifFor(id) + '" style="width:120px;height:120px;object-fit:contain;image-rendering:pixelated" alt="' + esc(d.name) + '"></div>' +
    '<p><b>Estágio:</b> ' + STAGES[d.stage] + ' &nbsp;·&nbsp; <b>Nº:</b> ' + String(d.num).padStart(3, '0') + '</p>' +
    '<p><b>Atributo:</b> ' + esc(d.attr) + ' &nbsp;·&nbsp; <b>Tipo:</b> ' + esc(d.type) + '</p>' +
    '<p><b>Personalidade:</b> ' + esc(d.pers) + ' &nbsp;·&nbsp; <b>Montaria:</b> ' + (d.ride ? 'Sim' : 'Não') + '</p>' +
    '<p><b>Habilidade:</b> ' + esc(d.skill) + '</p>' + statsHtml);
}

function renderHistory() {
  const items = S.history.map((h, i) => {
    const d = DIGI_BY_ID[h.digimonId];
    const kind = h.kind === 'start' ? 'Começou a jornada' : (h.kind === 'evolve' ? 'Digievoluiu' : 'De-digievoluiu');
    const current = i === S.history.length - 1;
    return '<div class="hist-item' + (current ? ' current' : '') + '">' +
      '<img src="' + gifFor(h.digimonId) + '" alt="' + esc(d.name) + '">' +
      '<div class="name">' + esc(d.name) + (current ? ' ★' : '') + '</div>' +
      '<div class="kind">' + kind + ' · ' + STAGES[d.stage] + '</div>' +
      '</div>' + (current ? '' : '<div class="hist-arrow">↓</div>');
  }).join('');
  el('history-list').innerHTML = items;
}
function showHistory() { renderHistory(); showScreen('screen-history'); }

/* ---------------- Modais: Status, Alimentar, Brincar ---------------- */
function openStatusModal() {
  const pet = S.pet;
  const d = DIGI_BY_ID[pet.digimonId];
  const level = petLevel(S);
  const nextExp = nextLevelExp(d.stage, level);
  const fa = finalAttrs(pet.digimonId, level, pet.inherited);
  openModal('<h3>Status — ' + esc(d.name) + '</h3>' +
    '<div class="status-lines">' +
    '<p><b>Nível:</b> ' + level + ' (' + STAGES[d.stage] + ')</p>' +
    '<p><b>EXP de progressão:</b> ' + pet.expProg + (nextExp ? ' / ' + nextExp + ' (próximo nível)' : ' (nível máximo)') + '</p>' +
    '<p><b>EXP histórica:</b> ' + pet.expHist + '</p>' +
    '</div>' +
    '<table class="status-table"><tr><th>Atributo</th><th>Base</th><th>Cresc.</th><th>Herdado</th><th>Final</th></tr>' +
    ATTRS.map(a => '<tr><td>' + ATTR_LABEL[a] + '</td><td>' + fa.base[a] + '</td><td>+' + fa.growth[a] + '</td><td>+' + (pet.inherited[a] || 0) + '</td><td><b>' + fa.final[a] + '</b></td></tr>').join('') +
    '</table>' +
    '<p style="margin-top:8px;font-size:12px">O valor entre parênteses no jogo é o bônus herdado. O crescimento vem do nível atual; o bônus herdado vem das digievoluções anteriores.</p>');
}
function openFeedModal() {
  const now = Date.now();
  const waterReady = now >= S.pet.waterReadyAt;
  const waterLabel = waterReady ? 'Pronta!' : ('Pronta em ' + fmtTime(S.pet.waterReadyAt - now));
  const rows = FOOD_ORDER.map(fid => {
    const f = FOODS[fid];
    const qty = S.inventory[fid] || 0;
    return '<button class="opt-item" onclick="feedFood(\'' + fid + '\')" ' + (qty <= 0 ? 'disabled' : '') + '>' +
      '<img src="' + f.img + '" alt="' + f.name + '">' +
      '<span><span class="opt-name">' + f.name + '</span><br><span class="opt-desc">O efeito depende da preferência do Digimon</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  openModal('<h3>Alimentar</h3><div class="opt-list">' + rows +
    '<button class="opt-item" onclick="drinkWater()">' +
    '<img src="assets/agua.png" alt="Água">' +
    '<span><span class="opt-name">Água</span><br><span class="opt-desc">+2 Fome · grátis · 1x a cada 30 min</span></span>' +
    '<span class="opt-qty" id="water-cd">' + waterLabel + '</span></button>' +
    '</div>');
}
function feedFood(fid) {
  applyTimePassage(S, Date.now());
  const res = doFeed(S, fid);
  save();
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  if (res.kind === 'fav') say(SPEECH.favFood);
  else if (res.kind === 'bad') say(SPEECH.badFood);
  else say(SPEECH.neutralFood);
  if (checkDeath(S)) { save(); renderDeath(); showScreen('screen-death'); return; }
  renderMain();
}
function drinkWater() {
  applyTimePassage(S, Date.now());
  const res = doWater(S, Date.now());
  save();
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  say(SPEECH.water);
  renderMain();
}
function openPlayModal() {
  const now = Date.now();
  const caressReady = now >= S.pet.caressReadyAt;
  const caressLabel = S.pet.recovery
    ? (caressReady ? 'Pronto!' : ('Pronto em ' + fmtTime(S.pet.caressReadyAt - now)))
    : 'Só na recuperação';
  const rows = Object.keys(TOYS).map(tid => {
    const t = TOYS[tid];
    const qty = S.toys[tid] || 0;
    return '<button class="opt-item" onclick="useToyUI(\'' + tid + '\')" ' + (qty <= 0 ? 'disabled' : '') + '>' +
      '<img src="' + t.img + '" alt="' + t.name + '">' +
      '<span><span class="opt-name">' + t.name + '</span><br><span class="opt-desc">+' + t.carinho + ' Carinho · +' + t.exp + ' EXP · −5 Energia</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  openModal('<h3>Brincar</h3><div class="opt-list">' + rows +
    '<button class="opt-item" onclick="useCaressUI()" ' + (!S.pet.recovery || !caressReady ? 'disabled' : '') + '>' +
    '<img src="' + gifFor(S.pet.digimonId) + '" alt="Carinho">' +
    '<span><span class="opt-name">Carinho</span><br><span class="opt-desc">+5 Carinho · grátis · só durante a recuperação · 1x a cada 30 min</span></span>' +
    '<span class="opt-qty" id="caress-cd">' + caressLabel + '</span></button>' +
    '</div>');
}
function useToyUI(tid) {
  applyTimePassage(S, Date.now());
  const res = doToy(S, tid);
  save();
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  say(tid === 'ursinho' ? SPEECH.toy1 : SPEECH.toy2);
  if (checkDeath(S)) { save(); renderDeath(); showScreen('screen-death'); return; }
  renderMain();
}
function useCaressUI() {
  applyTimePassage(S, Date.now());
  const res = doCaress(S, Date.now());
  save();
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  say(SPEECH.caress);
  renderMain();
}

/* ---------------- Sono ---------------- */
function toggleSleep() {
  applyTimePassage(S, Date.now());
  const pet = S.pet;
  if (pet.sleeping) {
    pet.sleeping = false;
    pet.sleepStart = null;
    save();
    say(SPEECH.wake);
    renderMain();
  } else {
    if (pet.recovery) { showMsg('Recupere o Carinho primeiro.'); return; }
    pet.sleeping = true;
    pet.sleepStart = Date.now();
    save();
    say(SPEECH.sleep);
    renderMain();
  }
}

/* ---------------- Digievolução / De-digievolução (interface) ---------------- */
let evoSelected = null;
function openDigivolveModal() {
  const pet = S.pet;
  const cur = DIGI_BY_ID[pet.digimonId];
  const options = EVOLVE[pet.digimonId] || [];
  if (!options.length) return;
  const prev = transferPreview(S);
  const bonusLines = ATTRS.filter(a => prev.added[a] > 0).map(a => ATTR_LABEL[a] + ' +' + prev.added[a]).join(' · ');
  evoSelected = options[0];
  const choices = options.map(id => {
    const d = DIGI_BY_ID[id];
    return '<button class="evo-choice' + (id === evoSelected ? ' selected' : '') + '" data-evo="' + id + '" onclick="selectEvoTarget(\'' + id + '\')">' +
      '<img src="' + gifFor(id) + '" alt="' + esc(d.name) + '">' +
      '<div class="name">' + esc(d.name) + '</div><div>' + STAGES[d.stage] + '</div></button>';
  }).join('');
  openModal('<h3>DIGIEVOLUIR?</h3>' +
    '<div class="evo-preview"><img src="' + gifFor(pet.digimonId) + '" alt="' + esc(cur.name) + '"> ' + esc(cur.name) + ' → ?</div>' +
    '<p style="text-align:center">Escolha a próxima forma:</p>' +
    '<div class="evo-choices">' + choices + '</div>' +
    '<div class="transfer-list"><b>Bônus transferido:</b><br>' + (bonusLines || 'Nenhum bônus neste nível (a digievolução no Nv. 5 não transfere bônus).') + '</div>' +
    '<div class="modal-btns"><button class="btn" onclick="closeModal()">Cancelar</button>' +
    '<button class="btn btn-evolve" onclick="confirmDigivolve()">Digievoluir</button></div>');
}
function selectEvoTarget(id) {
  evoSelected = id;
  document.querySelectorAll('.evo-choice').forEach(b => b.classList.toggle('selected', b.getAttribute('data-evo') === id));
  const d = DIGI_BY_ID[id];
  const pv = document.querySelector('.evo-preview');
  if (pv) pv.innerHTML = '<img src="' + gifFor(S.pet.digimonId) + '" alt=""> ' + esc(DIGI_BY_ID[S.pet.digimonId].name) + ' → <img src="' + gifFor(id) + '" alt=""> ' + esc(d.name);
}
function confirmDigivolve() {
  if (!evoSelected) return;
  applyTimePassage(S, Date.now());
  const res = doDigivolve(S, evoSelected);
  save();
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  say(SPEECH.evolve, true);
  renderMain();
}
function openDedigivolveModal() {
  const pet = S.pet;
  const prevId = PREV[pet.digimonId];
  if (!prevId) return;
  const cur = DIGI_BY_ID[pet.digimonId];
  const prev = DIGI_BY_ID[prevId];
  const restartLevel = prev.stage === 0 ? 1 : 0;
  openModal('<div class="warning">⚠️</div><h3>De-Digievoluir?</h3>' +
    '<div class="evo-preview"><img src="' + gifFor(pet.digimonId) + '" alt="' + esc(cur.name) + '"> ' + esc(cur.name) + ' vai voltar para ' + esc(prev.name) + ' <img src="' + gifFor(prevId) + '" alt="' + esc(prev.name) + '"></div>' +
    '<p><b>Atenção:</b> ao de-digievoluir, a EXP de progressão volta para 0 e o Digimon retorna ao Nv. ' + restartLevel + ' do estágio anterior, começando um novo ciclo de treinamento. A EXP histórica e os bônus de atributos são preservados. Energia, Fome e Carinho perdem 10 pontos cada.</p>' +
    '<div class="modal-btns"><button class="btn" onclick="closeModal()">Cancelar</button>' +
    '<button class="btn" style="background:#f0c040" onclick="confirmDedigivolve()">Confirmar</button></div>');
}
function confirmDedigivolve() {
  applyTimePassage(S, Date.now());
  const res = doDedigivolve(S);
  save();
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  say(SPEECH.dedigivolve);
  renderMain();
}
function openModeModal() {
  openModal('<h3>Treinar — Digimon Card Battle</h3><div class="opt-list">' +
    '<button class="opt-item" onclick="startMatchUI(\'classic\')">' +
    '<img src="assets/ciclo-atributos.png" alt="Modo Clássico">' +
    '<span><span class="opt-name">Modo Clássico</span><br><span class="opt-desc">3 cartas sorteadas entre os 39 Digimon, com os atributos base Lv.1. Vitória: +20 EXP.</span></span></button>' +
    '<button class="opt-item" onclick="startMatchUI(\'character\')">' +
    '<img src="' + gifFor(S.pet.digimonId) + '" alt="Carta de Personagem">' +
    '<span><span class="opt-name">Jogar Carta de Personagem</span><br><span class="opt-desc">O seu Digimon entra na mão com os atributos atuais dele. Vitória: +70 EXP (+20 e bônus de +50).</span></span></button>' +
    '</div>');
}
function openMinigameInfo() {
  openModal('<h3>Custo da partida</h3>' +
    '<p>Custo da partida: −5 de Energia e −5 de Fome (descontados ao final da partida).</p>' +
    '<p>Se perder a partida: −5 de Carinho.</p>' +
    '<p>Vitória no Modo Clássico: +20 EXP. Vitória no modo Carta de Personagem: +70 EXP.</p>');
}

/* ---------------- Mini jogo: Digimon Card Battle ---------------- */
let MG = null; // estado da partida (só em memória; recarregar a página encerra a partida sem custo)

function makeCard(id, isCharacter, charAttrs) {
  const d = DIGI_BY_ID[id];
  const attrs = isCharacter ? charAttrs : baseStats(id);
  return {
    id: id, name: d.name, stageIdx: d.stage, attr: d.attr,
    img: gifFor(id), total: totalOf(attrs), isCharacter: !!isCharacter, stats: attrs,
  };
}
function startMatchUI(mode) {
  closeModal();
  applyTimePassage(S, Date.now());
  const pet = S.pet;
  if (pet.sleeping) { showMsg('O Digimon está dormindo.'); return; }
  if (pet.recovery) { showMsg('Recupere o Carinho primeiro.'); return; }
  if (pet.energy <= 5 || pet.hunger <= 5 || pet.affection <= 5) {
    showMsg('Treinar está bloqueado: Energia, Fome ou Carinho em 5 ou menos.');
    return;
  }
  startMatch(mode);
}
function startMatch(mode) {
  const pool = shuffle(DIGIMON.map(d => d.id));
  let playerHand, oppHand;
  if (mode === 'character') {
    const pet = S.pet;
    const level = petLevel(S);
    const fa = finalAttrs(pet.digimonId, level, pet.inherited);
    const charCard = makeCard(pet.digimonId, true, fa.final);
    const rest = pool.filter(id => id !== pet.digimonId);
    playerHand = shuffle([charCard, makeCard(rest[0]), makeCard(rest[1])]);
    oppHand = [makeCard(rest[2]), makeCard(rest[3]), makeCard(rest[4])];
  } else {
    playerHand = [makeCard(pool[0]), makeCard(pool[1]), makeCard(pool[2])];
    oppHand = [makeCard(pool[3]), makeCard(pool[4]), makeCard(pool[5])];
  }
  MG = {
    mode: mode, playerHand: playerHand, oppHand: oppHand,
    round: 1, scoreP: 0, scoreO: 0, selected: -1, over: false, result: null,
    autoReturnTimer: null,
  };
  el('mg-subtitle').textContent = mode === 'character' ? 'Treinamento — Carta de Personagem' : 'Treinamento — Modo Clássico';
  el('mg-result').classList.add('hidden');
  el('mg-result').innerHTML = '';
  el('mg-area').classList.remove('hidden');
  el('mg-again-btn').classList.add('hidden');
  el('mg-back-btn').classList.remove('hidden');
  renderMinigame();
  showScreen('screen-minigame');
}
function cardHtml(card, opts) {
  opts = opts || {};
  const advBadge = opts.advantage ? '<span class="adv-badge">Vantagem de Atributo</span>' : '';
  const charBadge = card.isCharacter ? '<span class="char-badge">Seu Digimon</span>' : '';
  const cls = 'mg-card' + (card.isCharacter ? ' character' : '') + (opts.selected ? ' selected' : '') + (opts.played ? ' played' : '');
  const click = opts.onclick ? ' onclick="' + opts.onclick + '"' : '';
  return '<div class="' + cls + '" style="background:' + stageColor(card.stageIdx) + '"' + click + '>' +
    charBadge + advBadge +
    '<div class="card-name">' + esc(card.name) + '</div>' +
    '<div class="card-stage">' + STAGES[card.stageIdx] + '</div>' +
    '<img class="card-img" src="' + card.img + '" alt="' + esc(card.name) + '">' +
    '<div class="card-attr"><img src="' + ATTR_ICON[card.attr] + '" alt="' + esc(card.attr) + '"> ' + esc(card.attr) + '</div>' +
    '<div class="card-total"><small>TOTAL</small>' + card.total + '</div>' +
    '</div>';
}
function oppBackHtml(card) {
  return '<div class="mg-card-back" style="background:' + stageColor(card.stageIdx) + '">' +
    '<div class="back-mark">?</div>' +
    '<img src="' + ATTR_ICON[card.attr] + '" alt="' + esc(card.attr) + '">' +
    '<div class="back-attr">' + esc(card.attr) + '</div>' +
    '</div>';
}
function renderMinigame() {
  if (!MG) return;
  el('mg-score').textContent = 'Você ' + MG.scoreP + ' x ' + MG.scoreO + ' Adversário';
  el('mg-opp-hand').innerHTML = MG.oppHand.map(oppBackHtml).join('') || '<div style="color:#f4f1e6">Sem cartas restantes</div>';
  el('mg-player-hand').innerHTML = MG.playerHand.map((c, i) =>
    cardHtml(c, { selected: MG.selected === i, onclick: 'selectCard(' + i + ')' })).join('') || '<div style="color:#f4f1e6">Sem cartas restantes</div>';
  el('mg-play-btn').disabled = MG.selected < 0 || MG.over;
  el('mg-play-btn').textContent = 'Jogar' + (MG.round <= 3 ? ' — Rodada ' + MG.round + '/3' : '');
}
function selectCard(i) {
  if (!MG || MG.over) return;
  MG.selected = i;
  renderMinigame();
}
function playSelectedCard() {
  if (!MG || MG.selected < 0 || MG.over) return;
  const cardP = MG.playerHand.splice(MG.selected, 1)[0];
  MG.selected = -1;
  const oppIdx = Math.floor(Math.random() * MG.oppHand.length);
  const cardO = MG.oppHand.splice(oppIdx, 1)[0];
  const res = resolveRound(cardP, cardO);
  if (res.winner === 'player') MG.scoreP++;
  else if (res.winner === 'opp') MG.scoreO++;
  const adv = advantageOf(cardP.attr, cardO.attr);
  const isLast = MG.round >= 3;
  const btnLabel = isLast ? 'Ver resultado' : 'Próxima rodada';
  openModal('<h3>Rodada ' + MG.round + ' de 3</h3>' +
    '<div class="round-cards">' + cardHtml(cardP, { advantage: adv === 'a' }) +
    '<div class="vs">VS</div>' + cardHtml(cardO, { advantage: adv === 'b' }) + '</div>' +
    '<p class="round-result-text">' + esc(res.text) + '</p>' +
    '<p style="text-align:center">Placar: Você ' + MG.scoreP + ' x ' + MG.scoreO + ' Adversário</p>' +
    '<div class="modal-btns"><button class="btn" onclick="nextRound()">' + btnLabel + '</button></div>');
  renderMinigame();
}
function nextRound() {
  closeModal();
  if (!MG) return;
  if (MG.round >= 3) { endMatch(); return; }
  MG.round++;
  renderMinigame();
}
function endMatch() {
  if (!MG) return;
  MG.over = true;
  const mode = MG.mode;
  const win = MG.scoreP > MG.scoreO;
  const loss = MG.scoreP < MG.scoreO;
  const pet = S.pet;
  // Custos ao final da partida (vitória, derrota ou empate)
  pet.energy = Math.max(0, pet.energy - 5);
  pet.hunger = Math.max(0, pet.hunger - 5);
  if (loss) pet.affection = Math.max(0, pet.affection - 5);
  if (pet.affection <= 0) { pet.affection = 0; pet.recovery = true; }

  let rewardHtml = '';
  let expGain = 0;
  if (win) {
    expGain = mode === 'character' ? 70 : 20;
    addExp(S, expGain);
    const foods = randomFoods();
    const toys = randomToys();
    const foodLines = Object.keys(foods).map(f =>
      '<div class="reward-line"><img src="' + FOODS[f].img + '" alt="' + FOODS[f].name + '"> +' + foods[f] + ' ' + FOODS[f].name + '</div>').join('');
    const toyLines = Object.keys(toys).map(t =>
      '<div class="reward-line"><img src="' + TOYS[t].img + '" alt="' + TOYS[t].name + '"> +' + toys[t] + ' ' + TOYS[t].name + '</div>').join('');
    Object.keys(foods).forEach(f => { S.inventory[f] = (S.inventory[f] || 0) + foods[f]; });
    Object.keys(toys).forEach(t => { S.toys[t] = (S.toys[t] || 0) + toys[t]; });
    rewardHtml = '<div class="reward-list">' +
      '<div class="reward-line"><span class="exp-line">+' + (mode === 'character' ? 20 : expGain) + ' EXP</span></div>' +
      (mode === 'character' ? '<div class="reward-line"><span class="exp-line">+50 EXP — bônus Carta de Personagem</span></div>' : '') +
      foodLines + toyLines + '</div>';
  }
  const died = checkDeath(S);
  save();
  MG.result = win ? 'win' : (loss ? 'lose' : 'draw');

  el('mg-area').classList.add('hidden');
  const boxClass = win ? 'win' : (loss ? 'lose' : 'draw');
  const title = win ? 'Vitória' : (loss ? 'Derrota' : 'EMPATE');
  const lowNote = (pet.energy <= 5 || pet.hunger <= 5 || pet.affection <= 5)
    ? '<p style="margin-top:10px;font-size:13px">Status baixos — voltando para a tela principal em instantes...</p>' : '';
  const deathNote = died ? '<p style="margin-top:10px;font-size:13px;color:#c00"><b>Seu Digimon morreu...</b></p>' : '';
  el('mg-result').innerHTML =
    '<div class="result-box ' + boxClass + '"><h3>' + title + '</h3>' +
    '<p>Placar final: Você ' + MG.scoreP + ' x ' + MG.scoreO + ' Adversário</p>' +
    (win ? rewardHtml : '') +
    (loss ? '<div class="reward-list"><div class="reward-line">−5 de Carinho</div></div>' : '') +
    (!win && !loss ? '<p>Foi um empate — sem recompensa desta vez.</p>' : '') +
    lowNote + deathNote + '</div>';
  el('mg-result').classList.remove('hidden');
  el('mg-again-btn').classList.toggle('hidden', died);
  el('mg-back-btn').classList.remove('hidden');
  el('mg-play-btn').disabled = true;
  if (win) say(SPEECH.win);
  else if (loss) say(SPEECH.lose);
  else say(SPEECH.draw);

  if (pet.energy <= 5 || pet.hunger <= 5 || pet.affection <= 5) {
    MG.autoReturnTimer = setTimeout(() => {
      if (currentScreen === 'screen-minigame') exitMinigame();
    }, 6000);
  }
}
function rematch() {
  if (!MG) return;
  if (MG.autoReturnTimer) { clearTimeout(MG.autoReturnTimer); MG.autoReturnTimer = null; }
  const mode = MG.mode;
  if (S.pet.dead) { showMain(); return; }
  startMatch(mode);
}
function exitMinigame() {
  if (MG && MG.autoReturnTimer) { clearTimeout(MG.autoReturnTimer); MG.autoReturnTimer = null; }
  MG = null;
  closeModal();
  showMain();
}

/* ---------------- Relógio: decaimento, contagens, auto-acordar ---------------- */
let saveCounter = 0;
function updateCooldownLabels() {
  const now = Date.now();
  const w = el('water-cd');
  if (w && S) w.textContent = now >= S.pet.waterReadyAt ? 'Pronta!' : ('Pronta em ' + fmtTime(S.pet.waterReadyAt - now));
  const c = el('caress-cd');
  if (c && S) {
    c.textContent = !S.pet.recovery ? 'Só na recuperação'
      : (now >= S.pet.caressReadyAt ? 'Pronto!' : ('Pronto em ' + fmtTime(S.pet.caressReadyAt - now)));
  }
}
function tick() {
  if (!S) return;
  const res = applyTimePassage(S, Date.now());
  if (res.died) {
    save();
    if (currentScreen !== 'screen-minigame' && currentScreen !== 'screen-death') {
      closeModal();
      renderDeath();
      showScreen('screen-death');
    }
    return;
  }
  if (res.woke && currentScreen === 'screen-main') say(SPEECH.wake);
  if (currentScreen === 'screen-main') renderMain();
  updateCooldownLabels();
  saveCounter++;
  if (saveCounter % 10 === 0) save();
}

/* ---------------- Inicialização ---------------- */
function init() {
  S = loadSave();
  if (S) {
    const res = applyTimePassage(S, Date.now());
    save();
    if (S.pet.dead) {
      renderDeath();
      showScreen('screen-death');
    } else {
      showMain();
      if (res.woke) say(SPEECH.wake);
    }
  } else {
    renderStarter();
    showScreen('screen-starter');
  }
  setInterval(tick, 1000);
}
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', init);
}

/* Exporta a lógica pura para testes em Node (no navegador, module não existe). */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    DIGIMON, DIGI_BY_ID, EVOLVE, PREV, STAGES, STAGE_MAX, LEVEL_TABLE, ATTRS,
    FOODS, TOYS, levelFor, nextLevelExp, levelFloorExp, evolveReqExp,
    growthPct, transferPct, baseStats, ownGrowth, finalAttrs, computeTransfer,
    totalOf, advantageOf, upsetChance, resolveRound, randomFoods, randomToys,
    shuffle, foodPreference, newGameState, applyTimePassage, transferPreview,
    doDigivolve, doDedigivolve, doFeed, doWater, doToy, doCaress, checkDeath,
    addExp, petLevel, petStageIdx, statMax,
  };
}
