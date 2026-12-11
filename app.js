/* ============================================================================
   TS-Digimon — versão standalone (HTML/CSS/JS, localStorage)
   Cópia standalone da versão do Muse. O jogo do Muse continua sendo a
   versão principal; esta é uma exportação jogável para GitHub Pages.
   Regras: DOCUMENTAÇÃO OFICIAL v1.0 (novo-sistema-progressao.md),
   v3-spec.md, novos-modos-mini-jogo.md, especificacao-sistema-equipe-3-digimons.pdf
   e Regras-Mini-Jogo-Digimon-Card-Battle.md
   ============================================================================ */
'use strict';

/* ---------------- Dados dos 39 Digimon (Grindosaur / Time Stranger, Lv.1) --- */
// hp/sp/atk/def/int/spi/spd = valores base Lv.1. TOTAL do mini jogo =
// HP+SP+ATK+DEF+INT+SPI+SPD (soma dos 7 atributos; DEF não é exibida na
// carta). num = nº do Grindosaur.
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
/* TOTAL do mini jogo e do Status: soma dos 7 atributos, incluindo DEF. */
function totalOf(attrs) {
  return attrs.hp + attrs.sp + attrs.atk + attrs.def + attrs.int + attrs.spi + attrs.spd;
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

/* ---------------- Estado (localStorage) — v2: equipe de até 3 ----------------
   Save v2 (mesma chave): { version:2, team:[membro|null x3], selected,
   unlock2, unlock3, sleeping, sleepStart, lastSeen, discovered, inventory,
   toys }. Cada membro: { digimonId, energy, hunger, affection, expProg,
   expHist, inherited, records, history, waterReadyAt, caressReadyAt,
   recovery, dead }. Sono é coletivo; estoque e coleção são compartilhados. */
let S = null;            // estado salvo
let currentScreen = 'screen-starter';
let bubbleTimer = null;
let msgTimer = null;
let pendingSlot = 0;     // slot aguardando escolha de inicial
let menuOpen = false;

const STARTERS = ['botamon', 'punimon', 'pabumon', 'poyomon'];

function emptyInherited() { const o = {}; ATTRS.forEach(a => { o[a] = 0; }); return o; }
function newMember(starterId) {
  return {
    digimonId: starterId, energy: 50, hunger: 50, affection: 50,
    expProg: 0, expHist: 0, inherited: emptyInherited(), records: {},
    history: [{ digimonId: starterId, kind: 'start' }],
    waterReadyAt: 0, caressReadyAt: 0, recovery: false, dead: false,
  };
}
function newGameState(starterId, now) {
  return {
    version: 2,
    team: [newMember(starterId), null, null],
    selected: 0, unlock2: false, unlock3: false,
    sleeping: false, sleepStart: null, lastSeen: now || Date.now(),
    discovered: [starterId],
    inventory: { carne: 2, cenoura: 2, frutas: 2 },
    toys: { ursinho: 0, bola: 0 },
  };
}
function num(v, dflt) { return (typeof v === 'number' && isFinite(v)) ? v : dflt; }
function normalizeMember(m, fallbackHistory) {
  if (!m || !DIGI_BY_ID[m.digimonId]) return null;
  const inherited = emptyInherited();
  if (m.inherited) ATTRS.forEach(a => { inherited[a] = num(m.inherited[a], 0); });
  const records = {};
  if (m.records && typeof m.records === 'object') {
    Object.keys(m.records).forEach(k => {
      if (m.records[k] && typeof m.records[k] === 'object') {
        records[k] = {};
        ATTRS.forEach(a => { records[k][a] = num(m.records[k][a], 0); });
      }
    });
  }
  let history = Array.isArray(m.history) ? m.history : fallbackHistory;
  history = (history || []).filter(h => h && DIGI_BY_ID[h.digimonId])
    .map(h => ({ digimonId: h.digimonId, kind: h.kind || 'start' }));
  if (!history.length) history = [{ digimonId: m.digimonId, kind: 'start' }];
  return {
    digimonId: m.digimonId,
    energy: num(m.energy, 50), hunger: num(m.hunger, 50), affection: num(m.affection, 50),
    expProg: num(m.expProg, 0), expHist: num(m.expHist, 0),
    inherited: inherited, records: records, history: history,
    waterReadyAt: num(m.waterReadyAt, 0), caressReadyAt: num(m.caressReadyAt, 0),
    recovery: !!m.recovery, dead: !!m.dead,
  };
}
function normalizeStock(obj, keys, dflt) {
  const out = {};
  keys.forEach(k => { out[k] = Math.max(0, Math.floor(num(obj && obj[k], dflt))); });
  return out;
}
/* Migração v1 -> v2 (idempotente e tolerante) + defaulting de campos. */
function migrateSave(raw, now) {
  if (!raw || typeof raw !== 'object') return null;
  now = now || Date.now();
  let st;
  if (Array.isArray(raw.team)) {
    // já é v2 (ou formato parcial): normaliza sem perder dados
    st = {
      version: 2,
      team: [0, 1, 2].map(i => normalizeMember(raw.team[i])),
      selected: Math.max(0, Math.min(2, Math.floor(num(raw.selected, 0)))),
      unlock2: !!raw.unlock2, unlock3: !!raw.unlock3,
      sleeping: !!raw.sleeping,
      sleepStart: raw.sleepStart == null ? null : num(raw.sleepStart, null),
      lastSeen: num(raw.lastSeen, now),
      discovered: Array.isArray(raw.discovered) ? raw.discovered.filter(id => DIGI_BY_ID[id]) : [],
      inventory: normalizeStock(raw.inventory, FOOD_ORDER, 0),
      toys: normalizeStock(raw.toys, Object.keys(TOYS), 0),
    };
  } else if (raw.pet && DIGI_BY_ID[raw.pet.digimonId]) {
    // v1: um único pet -> slot 1; histórico global -> histórico do membro
    const member = normalizeMember(raw.pet, raw.history);
    const stage = DIGI_BY_ID[member.digimonId].stage;
    st = {
      version: 2,
      team: [member, null, null],
      selected: 0,
      unlock2: stage >= 2,           // Criança ou acima abre o slot 2
      unlock3: stage >= 3,           // Adulto ou acima abre o slot 3
      sleeping: !!raw.pet.sleeping,
      sleepStart: raw.pet.sleepStart == null ? null : num(raw.pet.sleepStart, null),
      lastSeen: num(raw.pet.lastSeen, now),
      discovered: Array.isArray(raw.discovered) ? raw.discovered.filter(id => DIGI_BY_ID[id]) : [],
      inventory: normalizeStock(raw.inventory, FOOD_ORDER, 0),
      toys: normalizeStock(raw.toys, Object.keys(TOYS), 0),
    };
  } else {
    return null;
  }
  st.team.forEach(m => {
    if (m && st.discovered.indexOf(m.digimonId) === -1) st.discovered.push(m.digimonId);
  });
  if (!st.team.some(m => m)) return null;
  if (st.sleeping && st.sleepStart == null) { st.sleeping = false; }
  updateUnlocks(st);
  ensureSelected(st);
  return st;
}
function save() {
  try { if (typeof localStorage !== 'undefined') localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* armazenamento indisponível */ }
}
function loadSave() {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return migrateSave(JSON.parse(raw), Date.now());
  } catch (e) { return null; }
}

/* ---------------- Equipe: helpers ---------------- */
function memberStageIdx(m) { return DIGI_BY_ID[m.digimonId].stage; }
function memberLevel(m) { return levelFor(memberStageIdx(m), m.expProg); }
function memberMax(m) { return STAGE_MAX[memberStageIdx(m)]; }
function selMember(st) { return st.team[st.selected] || null; }
function aliveSlots(st) {
  const out = [];
  st.team.forEach((m, i) => { if (m && !m.dead) out.push(i); });
  return out;
}
function slotUnlocked(st, i) { return i === 0 || (i === 1 ? st.unlock2 : st.unlock3); }
/* Desbloqueios permanentes: slot 2 com um Criança+ na equipe; slot 3 com um
   Adulto+. Nunca volta a travar (de-digievolução/morte não relockam). */
function updateUnlocks(st) {
  st.team.forEach(m => {
    if (!m) return;
    const stage = memberStageIdx(m);
    if (stage >= 2) st.unlock2 = true;
    if (stage >= 3) st.unlock3 = true;
  });
  if (st.unlock3) st.unlock2 = true;
}
/* Se o principal morreu/está vazio e há outro vivo, seleciona o primeiro vivo.
   Se todos morreram, mantém a seleção (o slot morto permite substituição). */
function ensureSelected(st) {
  const cur = st.team[st.selected];
  if (cur && !cur.dead) return false;
  const alive = aliveSlots(st);
  if (alive.length) { st.selected = alive[0]; return true; }
  return false;
}
function addExpMember(m, n) { m.expProg += n; m.expHist += n; }
/* Escolhe/substitui o membro de um slot por um Bebê I inicial. */
function chooseStarterInto(st, slot, starterId) {
  if (!slotUnlocked(st, slot)) return { ok: false, error: 'Slot bloqueado.' };
  if (STARTERS.indexOf(starterId) === -1) return { ok: false, error: 'Inicial inválido.' };
  st.team[slot] = newMember(starterId);
  if (st.discovered.indexOf(starterId) === -1) st.discovered.push(starterId);
  st.selected = slot;
  return { ok: true };
}
function isLowMember(m) { return !!m && !m.dead && (m.energy <= 10 || m.hunger <= 10 || m.affection <= 5); }
function lowSlots(st) {
  const out = [];
  st.team.forEach((m, i) => { if (isLowMember(m)) out.push(i); });
  return out;
}
/* Elegível para o mini jogo: vivo, Energia>10, Fome>10, Carinho>5, sem
   recuperação e equipe acordada. */
function isEligible(st, m) {
  return !!m && !m.dead && !m.recovery && !st.sleeping &&
    m.energy > 10 && m.hunger > 10 && m.affection > 5;
}
function eligibleSlots(st) {
  const out = [];
  st.team.forEach((m, i) => { if (isEligible(st, m)) out.push(i); });
  return out;
}
function canTrain(st) {
  if (st.sleeping) return { ok: false, error: 'A equipe está dormindo.' };
  const elig = eligibleSlots(st);
  if (!elig.length) {
    return { ok: false, error: 'Nenhum Digimon pode treinar agora: é preciso Energia e Fome acima de 10 e Carinho acima de 5 (sem estar em recuperação).' };
  }
  return { ok: true, eligible: elig };
}

/* ---------------- Passagem do tempo (todos os membros, sono coletivo) ---- */
function applyAwakeDecay(m, hours) {
  m.energy = Math.max(0, m.energy - 1 * hours);
  m.hunger = Math.max(0, m.hunger - 1 * hours);
  m.affection = Math.max(0, m.affection - 0.5 * hours);
}
function applySleepSegment(m, hours) {
  m.energy = Math.min(memberMax(m), m.energy + 12.5 * hours); // +6,25 a cada 30 min
  m.hunger = Math.max(0, m.hunger - 0.5 * hours);
  // Carinho não muda dormindo
}
function settleMember(m) {
  if (m.affection <= 0) { m.affection = 0; m.recovery = true; }
  if (m.affection >= 50) m.recovery = false;
}
function checkMemberDeath(m) {
  if (!m.dead && (m.energy <= 0 || m.hunger <= 0)) {
    m.energy = Math.max(0, m.energy);
    m.hunger = Math.max(0, m.hunger);
    m.dead = true;
    return true;
  }
  return false;
}
/* Aplica o tempo decorrido desde lastSeen em segmentos (acordado antes do
   sono, dormindo até o teto de 8h, acordado depois) — sempre pelo DELTA do
   segmento, nunca pelo total dormido a cada chamada. */
function applyTimePassage(st, now) {
  const result = { woke: false, died: [], diedNames: [] };
  if (!st || !st.team) return result;
  let elapsed = now - st.lastSeen;
  if (elapsed <= 0) { st.lastSeen = now; return result; }
  const H = 3600000;
  let segments; // [{kind:'awake'|'sleep', hours}]
  if (st.sleeping && st.sleepStart != null) {
    const sleepEnd = st.sleepStart + 8 * H;
    const beforeMs = Math.max(0, Math.min(now, st.sleepStart) - st.lastSeen);
    const sleepMs = Math.max(0, Math.min(now, sleepEnd) - Math.max(st.lastSeen, st.sleepStart));
    const afterMs = Math.max(0, now - Math.max(st.lastSeen, sleepEnd));
    segments = [
      { kind: 'awake', hours: beforeMs / H },
      { kind: 'sleep', hours: sleepMs / H },
      { kind: 'awake', hours: afterMs / H },
    ];
    if (now >= sleepEnd) { st.sleeping = false; st.sleepStart = null; result.woke = true; }
  } else {
    segments = [{ kind: 'awake', hours: elapsed / H }];
  }
  st.team.forEach((m, i) => {
    if (!m || m.dead) return;
    segments.forEach(seg => {
      if (m.dead || seg.hours <= 0) return;
      if (seg.kind === 'sleep') applySleepSegment(m, seg.hours);
      else applyAwakeDecay(m, seg.hours);
      settleMember(m);
      if (checkMemberDeath(m)) { result.died.push(i); result.diedNames.push(DIGI_BY_ID[m.digimonId].name); }
    });
    settleMember(m);
  });
  st.lastSeen = now;
  if (!aliveSlots(st).length) { st.sleeping = false; st.sleepStart = null; }
  ensureSelected(st);
  return result;
}

/* ---------------- Digievolução / De-digievolução (regras v1.0) ---------------- */
function transferPreview(st, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  const cur = DIGI_BY_ID[m.digimonId];
  const level = levelFor(cur.stage, m.expProg);
  const base = baseStats(m.digimonId);
  const transfer = computeTransfer(base, level);
  const rec = m.records[cur.stage] || {};
  const added = {};
  ATTRS.forEach(a => { added[a] = Math.max(0, transfer[a] - (rec[a] || 0)); });
  return { transfer, added, level };
}
function doDigivolve(st, targetId, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  if (!m || m.dead) return { ok: false, error: 'Digimon indisponível.' };
  const cur = DIGI_BY_ID[m.digimonId];
  const stage = cur.stage;
  const level = levelFor(stage, m.expProg);
  if (st.sleeping) return { ok: false, error: 'A equipe está dormindo.' };
  if (m.recovery) return { ok: false, error: 'Recupere o Carinho primeiro.' };
  if (level < 5) return { ok: false, error: 'Ainda não pode digievoluir (precisa do Nv. 5).' };
  if (!EVOLVE[m.digimonId] || EVOLVE[m.digimonId].indexOf(targetId) === -1) {
    return { ok: false, error: 'Evolução inválida.' };
  }
  const prev = transferPreview(st, slot == null ? st.selected : slot);
  const rec = m.records[stage] || {};
  ATTRS.forEach(a => {
    rec[a] = Math.max(rec[a] || 0, prev.transfer[a]);
    m.inherited[a] = (m.inherited[a] || 0) + prev.added[a];
  });
  m.records[stage] = rec;
  m.expProg = 0; // a nova forma começa no Nv. 0 (EXP histórica preservada)
  const newMax = STAGE_MAX[DIGI_BY_ID[targetId].stage];
  m.energy = Math.min(newMax, m.energy + 10);
  m.hunger = Math.min(newMax, m.hunger + 10);
  m.affection = Math.min(newMax, m.affection + 10);
  m.digimonId = targetId;
  if (st.discovered.indexOf(targetId) === -1) st.discovered.push(targetId);
  m.history.push({ digimonId: targetId, kind: 'evolve' });
  updateUnlocks(st);
  return { ok: true, transfer: prev.transfer, added: prev.added };
}
function doDedigivolve(st, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  if (!m || m.dead) return { ok: false, error: 'Digimon indisponível.' };
  const prevId = PREV[m.digimonId];
  if (!prevId) return { ok: false, error: 'Não há forma anterior.' };
  if (st.sleeping) return { ok: false, error: 'A equipe está dormindo.' };
  if (m.recovery) return { ok: false, error: 'Recupere o Carinho primeiro.' };
  m.expProg = 0; // novo ciclo; EXP histórica e bônus preservados
  m.digimonId = prevId;
  m.energy = Math.max(1, m.energy - 10);
  m.hunger = Math.max(1, m.hunger - 10);
  m.affection = Math.max(0, m.affection - 10);
  settleMember(m);
  m.history.push({ digimonId: prevId, kind: 'dedigivolve' });
  // desbloqueios de slot são permanentes: não relocka
  return { ok: true, prevId };
}

/* ---------------- Ações do dia a dia (só o membro selecionado) ---------------- */
function careGuard(st, m) {
  if (!m) return 'Nenhum Digimon selecionado.';
  if (m.dead) return 'Este Digimon morreu. Toque no slot dele para escolher um substituto.';
  if (st.sleeping) return 'A equipe está dormindo.';
  if (m.recovery) return 'Recupere o Carinho primeiro.';
  return null;
}
function doFeed(st, foodId, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  const err = careGuard(st, m);
  if (err) return { ok: false, error: err };
  if ((st.inventory[foodId] || 0) <= 0) return { ok: false, error: 'Você não tem ' + FOODS[foodId].name + ' no estoque.' };
  const pref = foodPreference(m.digimonId);
  const max = memberMax(m);
  let kind = 'neutral';
  if (foodId === pref.fav) {
    m.hunger = Math.min(max, m.hunger + 15);
    m.energy = Math.min(max, m.energy + 5);
    addExpMember(m, 10);
    kind = 'fav';
  } else if (foodId === pref.disliked) {
    m.hunger = Math.max(0, m.hunger - 5);
    kind = 'bad';
  } else {
    m.hunger = Math.min(max, m.hunger + 10);
  }
  st.inventory[foodId]--;
  return { ok: true, kind };
}
function doWater(st, now, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  const err = careGuard(st, m);
  if (err) return { ok: false, error: err };
  if (now < m.waterReadyAt) return { ok: false, error: 'A Água estará pronta em ' + fmtTime(m.waterReadyAt - now) + '.' };
  m.hunger = Math.min(memberMax(m), m.hunger + 2);
  m.waterReadyAt = now + 30 * 60 * 1000;
  return { ok: true };
}
function doToy(st, toyId, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  const toy = TOYS[toyId];
  const err = careGuard(st, m);
  if (err) return { ok: false, error: err };
  if ((st.toys[toyId] || 0) <= 0) return { ok: false, error: 'Você não tem ' + toy.name + ' no estoque.' };
  if (m.energy <= 10) return { ok: false, error: 'Energia muito baixa para brincar (10 ou menos).' };
  m.energy = Math.max(0, m.energy - 5);
  m.affection = Math.min(memberMax(m), m.affection + toy.carinho);
  addExpMember(m, toy.exp);
  st.toys[toyId]--;
  settleMember(m);
  return { ok: true };
}
function doCaress(st, now, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  if (!m || m.dead) return { ok: false, error: 'Digimon indisponível.' };
  if (st.sleeping) return { ok: false, error: 'A equipe está dormindo.' };
  if (!m.recovery) return { ok: false, error: 'O Carinho gratuito só está disponível durante a recuperação.' };
  if (now < m.caressReadyAt) return { ok: false, error: 'O Carinho estará pronto em ' + fmtTime(m.caressReadyAt - now) + '.' };
  m.affection = Math.min(memberMax(m), m.affection + 5);
  m.caressReadyAt = now + 30 * 60 * 1000;
  settleMember(m);
  return { ok: true };
}
/* Verifica morte de todos; retorna slots que morreram agora. */
function checkDeath(st) {
  const died = [];
  st.team.forEach((m, i) => { if (m && checkMemberDeath(m)) died.push(i); });
  if (died.length) ensureSelected(st);
  return died;
}

/* ---------------- Mini jogo: lógica de partida (equipe) ---------------- */
function makeCard(id, isCharacter, charAttrs, slot) {
  const d = DIGI_BY_ID[id];
  const attrs = isCharacter ? charAttrs : baseStats(id);
  return {
    id: id, name: d.name, stageIdx: d.stage, attr: d.attr,
    img: gifFor(id), total: totalOf(attrs), isCharacter: !!isCharacter,
    stats: attrs, slot: slot == null ? null : slot,
  };
}
/* Monta a partida com snapshot: principal, participantes (elegíveis nos dois
   modos) e cartas. Bloqueados/mortos nunca viram carta de personagem. */
function buildMatch(st, mode, rng) {
  const check = canTrain(st);
  if (!check.ok) return { ok: false, error: check.error };
  const participants = check.eligible.slice();
  const principalSlot = st.selected;
  const pool = shuffle(DIGIMON.map(d => d.id), rng);
  let playerHand;
  if (mode === 'character') {
    playerHand = participants.map(slot => {
      const m = st.team[slot];
      const fa = finalAttrs(m.digimonId, memberLevel(m), m.inherited);
      return makeCard(m.digimonId, true, fa.final, slot); // snapshot dos atributos finais
    });
    const inHand = playerHand.map(c => c.id);
    const rest = pool.filter(id => inHand.indexOf(id) === -1);
    let k = 0;
    while (playerHand.length < 3) { playerHand.push(makeCard(rest[k++])); }
    playerHand = shuffle(playerHand, rng);
    const handIds = playerHand.map(c => c.id);
    const oppPool = pool.filter(id => handIds.indexOf(id) === -1);
    var oppHand = [makeCard(oppPool[0]), makeCard(oppPool[1]), makeCard(oppPool[2])];
  } else {
    playerHand = [makeCard(pool[0]), makeCard(pool[1]), makeCard(pool[2])];
    oppHand = [makeCard(pool[3]), makeCard(pool[4]), makeCard(pool[5])];
  }
  return {
    ok: true, mode: mode, principalSlot: principalSlot,
    participantSlots: participants, aliveSlots: aliveSlots(st),
    playerHand: playerHand, oppHand: oppHand,
    round: 1, scoreP: 0, scoreO: 0, selected: -1, over: false, result: null,
  };
}
/* Aplica o fim da partida: EXP de vitória para TODOS os vivos (inclusive
   bloqueados), custos só para os participantes. Retorna o resumo. */
function applyMatchEnd(st, match, outcome, rng) {
  const win = outcome === 'win';
  const loss = outcome === 'lose';
  const expLines = [];
  if (win) {
    match.aliveSlots.forEach(slot => {
      const m = st.team[slot];
      if (!m) return;
      const principal = slot === match.principalSlot;
      const amount = match.mode === 'character'
        ? (principal ? 90 : 70)
        : (principal ? 40 : 20);
      addExpMember(m, amount);
      expLines.push({ slot: slot, name: DIGI_BY_ID[m.digimonId].name, amount: amount, principal: principal });
    });
  }
  const foods = win ? randomFoods(rng) : {};
  const toys = win ? randomToys(rng) : {};
  Object.keys(foods).forEach(f => { st.inventory[f] = (st.inventory[f] || 0) + foods[f]; });
  Object.keys(toys).forEach(t => { st.toys[t] = (st.toys[t] || 0) + toys[t]; });
  match.participantSlots.forEach(slot => {
    const m = st.team[slot];
    if (!m || m.dead) return;
    m.energy = Math.max(0, m.energy - 5);
    m.hunger = Math.max(0, m.hunger - 5);
    if (loss) m.affection = Math.max(0, m.affection - 5);
    settleMember(m);
  });
  const died = checkDeath(st);
  const low = lowSlots(st);
  return {
    win: win, loss: loss, expLines: expLines, foods: foods, toys: toys,
    died: died, diedNames: died.map(i => DIGI_BY_ID[st.team[i].digimonId].name),
    lowSlots: low, lowNames: low.map(i => DIGI_BY_ID[st.team[i].digimonId].name),
    autoReturn: low.length > 0,
  };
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
  msgTimer = setTimeout(() => { m.classList.add('hidden'); }, 4500);
}
function openModal(html) {
  el('modal-content').innerHTML = html;
  el('modal-overlay').classList.remove('hidden');
}
function closeModal() { el('modal-overlay').classList.add('hidden'); }
function gifFor(id) { return 'assets/' + id + '.gif'; }
function stageColor(idx) { return STAGE_COLORS[idx]; }

/* ---------------- Menu lateral ---------------- */
function setMenu(open) {
  menuOpen = open;
  const menu = el('side-menu');
  const catcher = el('menu-catcher');
  if (menu) menu.classList.toggle('hidden', !open);
  if (catcher) catcher.classList.toggle('hidden', !open);
}
function toggleMenu() {
  if (!menuOpen) {
    const m = selMember(S);
    if (S.sleeping) { showMsg('A equipe está dormindo.'); return; }
    if (m && !m.dead && m.recovery) { showMsg('Recupere o Carinho primeiro.'); return; }
  }
  setMenu(!menuOpen);
}
function closeMenu() { setMenu(false); }
function openDexFromMenu() { closeMenu(); showDex(); }

/* ---------------- Telas: escolha de inicial (por slot), principal -------- */
function renderStarter() {
  const adding = !!(S && S.team.some(m => m));
  el('starter-title').textContent = adding
    ? 'Escolha um Digimon para o slot ' + (pendingSlot + 1) + '!'
    : 'Escolha o seu Digimon!';
  el('starter-hint').textContent = adding
    ? 'Selecione um Digimon Bebê I para entrar na equipe. O estoque e a coleção são mantidos.'
    : 'Selecione um Digimon Bebê I para começar a sua jornada.';
  el('starter-cancel').classList.toggle('hidden', !adding);
  el('starter-grid').innerHTML = STARTERS.map(id => {
    const d = DIGI_BY_ID[id];
    return '<div class="starter-card" onclick="chooseStarter(\'' + id + '\')">' +
      '<img src="' + gifFor(id) + '" alt="' + esc(d.name) + '">' +
      '<div class="name">' + esc(d.name) + '</div>' +
      '<div class="stats">HP ' + d.hp + ' · ATK ' + d.atk + '</div>' +
      '<div class="stats">Bebê I · Nº ' + String(d.num).padStart(3, '0') + '</div>' +
      '</div>';
  }).join('');
}
function showStarterForSlot(slot) {
  pendingSlot = slot;
  closeMenu();
  renderStarter();
  showScreen('screen-starter');
}
function cancelStarter() { showMain(); }
function chooseStarter(id) {
  if (!S || !S.team.some(m => m)) {
    S = newGameState(id);
  } else {
    const res = chooseStarterInto(S, pendingSlot, id);
    if (!res.ok) { showMain(); showMsg(res.error); return; }
  }
  save();
  showMain();
  say('Olá! Eu sou ' + DIGI_BY_ID[id].name + '!');
}

function renderSlots() {
  el('team-slots').innerHTML = S.team.map((m, i) => {
    if (!slotUnlocked(S, i)) {
      const text = i === 2 ? 'Abre com um Adulto na equipe' : 'Abre com um Criança na equipe';
      return '<button class="team-slot locked" onclick="tapSlot(' + i + ')">' +
        '<span class="slot-lock">🔒</span><span class="slot-name">Slot ' + (i + 1) + '</span>' +
        '<span class="slot-sub">' + text + '</span></button>';
    }
    if (!m) {
      return '<button class="team-slot empty" onclick="tapSlot(' + i + ')">' +
        '<span class="slot-plus">+</span><span class="slot-name">Slot ' + (i + 1) + ' vazio</span>' +
        '<span class="slot-sub">Toque para escolher</span></button>';
    }
    const d = DIGI_BY_ID[m.digimonId];
    const cls = 'team-slot' + (i === S.selected ? ' principal' : '') + (m.dead ? ' dead' : '');
    return '<button class="' + cls + '" onclick="tapSlot(' + i + ')">' +
      '<img src="' + gifFor(m.digimonId) + '" alt="' + esc(d.name) + '">' +
      '<span class="slot-name">' + esc(d.name) + (i === S.selected ? ' ★' : '') + '</span>' +
      '<span class="slot-sub">' + (m.dead ? 'Morreu — toque p/ substituir' : STAGES[d.stage] + ' · Nv. ' + memberLevel(m)) + '</span>' +
      '</button>';
  }).join('');
}
function tapSlot(i) {
  if (!slotUnlocked(S, i)) {
    showMsg(i === 2 ? 'Abre com um Adulto na equipe.' : 'Abre com um Criança na equipe.');
    return;
  }
  const m = S.team[i];
  if (!m || m.dead) { showStarterForSlot(i); return; }
  S.selected = i;
  save();
  renderMain();
}

function renderMain() {
  if (!S) return;
  ensureSelected(S);
  renderSlots();
  const m = selMember(S);
  const hasAlive = !!(m && !m.dead);
  const d = m ? DIGI_BY_ID[m.digimonId] : null;

  if (m) {
    const stage = d.stage;
    const level = memberLevel(m);
    const max = STAGE_MAX[stage];
    const nextExp = nextLevelExp(stage, level);
    const floorExp = levelFloorExp(stage, level);
    el('pet-name').textContent = d.name;
    el('pet-stage').textContent = STAGES[stage];
    el('pet-level').textContent = 'Nv. ' + level;
    el('pet-sleeping').classList.toggle('hidden', !(S.sleeping && hasAlive));
    const img = el('pet-img');
    img.src = gifFor(m.digimonId);
    img.alt = d.name;
    img.classList.toggle('dead-img', m.dead);
    const fill = nextExp ? Math.max(0, Math.min(1, (m.expProg - floorExp) / (nextExp - floorExp))) : 1;
    el('exp-fill').style.width = (fill * 100).toFixed(1) + '%';
    el('exp-label').textContent = nextExp ? ('EXP ' + m.expProg + ' / ' + nextExp) : ('EXP ' + m.expProg + ' / MAX');
    el('exp-hist').textContent = 'EXP histórica: ' + m.expHist;
    el('bar-energy-fill').style.width = Math.max(0, Math.min(100, m.energy / max * 100)) + '%';
    el('bar-hunger-fill').style.width = Math.max(0, Math.min(100, m.hunger / max * 100)) + '%';
    el('bar-affection-fill').style.width = Math.max(0, Math.min(100, m.affection / max * 100)) + '%';
    el('val-energy').textContent = fmt(m.energy);
    el('val-hunger').textContent = fmt(m.hunger);
    el('val-affection').textContent = fmt(m.affection);
  } else {
    el('pet-name').textContent = '—';
    el('pet-stage').textContent = '—';
    el('pet-level').textContent = 'Nv. —';
    el('pet-sleeping').classList.add('hidden');
  }

  const sleepTimer = el('sleep-timer');
  if (S.sleeping && S.sleepStart != null) {
    const sleptMin = Math.floor((Date.now() - S.sleepStart) / 60000);
    const leftMin = Math.max(0, 480 - sleptMin);
    sleepTimer.textContent = 'Dormindo... recuperando energia. Acorda automaticamente em ' + Math.floor(leftMin / 60) + 'h' + String(leftMin % 60).padStart(2, '0') + '.';
    sleepTimer.classList.remove('hidden');
  } else {
    sleepTimer.classList.add('hidden');
  }

  // Estados dos botões (principal selecionado; Treinar depende da equipe)
  const recovery = hasAlive && m.recovery;
  const locked = !hasAlive || S.sleeping || recovery;
  el('btn-train').disabled = !canTrain(S).ok;
  el('btn-feed').disabled = locked;
  el('btn-sleep').disabled = !hasAlive || recovery;
  el('btn-sleep').textContent = S.sleeping ? 'Acordar' : 'Dormir';
  el('btn-play').disabled = !hasAlive || S.sleeping;
  el('btn-history').disabled = locked;
  el('btn-dedigivolve').disabled = locked || !m || !PREV[m.digimonId];
  el('btn-status').disabled = locked;
  el('btn-menu').disabled = S.sleeping || recovery;

  const canEvolve = hasAlive && d && memberLevel(m) >= 5 && d.stage < 5 && !S.sleeping && !m.recovery;
  el('btn-digivolve').classList.toggle('hidden', !canEvolve);
}
function showMain() {
  if (!S) { pendingSlot = 0; renderStarter(); showScreen('screen-starter'); return; }
  closeMenu();
  renderMain();
  showScreen('screen-main');
}
function afterCareAction(diedSlots) {
  save();
  if (diedSlots && diedSlots.length) {
    const names = diedSlots.map(i => DIGI_BY_ID[S.team[i].digimonId].name).join(', ');
    renderMain();
    showMsg(names + ' morreu... Toque no slot para escolher um substituto.');
    return true;
  }
  renderMain();
  return false;
}

/* ---------------- Coleção e histórico ---------------- */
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
  const m = selMember(S);
  let statsHtml = '';
  if (m && !m.dead && m.digimonId === id) {
    const level = memberLevel(m);
    const fa = finalAttrs(id, level, m.inherited);
    statsHtml = '<p style="text-align:center"><b>Atributos atuais</b> (Nv. ' + level + ')</p><table class="status-table"><tr><th>Atributo</th><th>Base</th><th>Cresc.</th><th>Herdado</th><th>Final</th></tr>' +
      ATTRS.map(a => '<tr><td>' + ATTR_LABEL[a] + '</td><td>' + fa.base[a] + '</td><td>+' + fa.growth[a] + '</td><td>+' + (m.inherited[a] || 0) + '</td><td><b>' + fa.final[a] + '</b></td></tr>').join('') + '</table>';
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
  const m = selMember(S);
  const history = m ? m.history : [];
  el('history-hint').textContent = m
    ? 'Histórico de ' + DIGI_BY_ID[m.digimonId].name + ' — do Bebê I até a forma atual.'
    : 'Do Bebê I até a forma atual.';
  el('history-list').innerHTML = history.map((h, i) => {
    const d = DIGI_BY_ID[h.digimonId];
    const kind = h.kind === 'start' ? 'Começou a jornada' : (h.kind === 'evolve' ? 'Digievoluiu' : 'De-digievoluiu');
    const current = i === history.length - 1;
    return '<div class="hist-item' + (current ? ' current' : '') + '">' +
      '<img src="' + gifFor(h.digimonId) + '" alt="' + esc(d.name) + '">' +
      '<div class="name">' + esc(d.name) + (current ? ' ★' : '') + '</div>' +
      '<div class="kind">' + kind + ' · ' + STAGES[d.stage] + '</div>' +
      '</div>' + (current ? '' : '<div class="hist-arrow">↓</div>');
  }).join('');
}
function showHistory() { renderHistory(); showScreen('screen-history'); }

/* ---------------- Modais: Status, Alimentar, Brincar ---------------- */
function statusTotal(m) {
  const fa = finalAttrs(m.digimonId, memberLevel(m), m.inherited);
  return totalOf(fa.final);
}
function openStatusModal() {
  const m = selMember(S);
  if (!m) return;
  const d = DIGI_BY_ID[m.digimonId];
  const level = memberLevel(m);
  const nextExp = nextLevelExp(d.stage, level);
  const fa = finalAttrs(m.digimonId, level, m.inherited);
  openModal('<h3>Status — ' + esc(d.name) + '</h3>' +
    '<div class="status-lines">' +
    '<p><b>Nível:</b> ' + level + ' (' + STAGES[d.stage] + ')</p>' +
    '<p><b>EXP de progressão:</b> ' + m.expProg + (nextExp ? ' / ' + nextExp + ' (próximo nível)' : ' (nível máximo)') + '</p>' +
    '<p><b>EXP histórica:</b> ' + m.expHist + '</p>' +
    '</div>' +
    '<table class="status-table"><tr><th>Atributo</th><th>Base</th><th>Cresc.</th><th>Herdado</th><th>Final</th></tr>' +
    ATTRS.map(a => '<tr><td>' + ATTR_LABEL[a] + '</td><td>' + fa.base[a] + '</td><td>+' + fa.growth[a] + '</td><td>+' + (m.inherited[a] || 0) + '</td><td><b>' + fa.final[a] + '</b></td></tr>').join('') +
    '</table>' +
    '<div class="status-total">TOTAL <span>' + totalOf(fa.final) + '</span></div>' +
    '<p style="margin-top:8px;font-size:12px">O TOTAL é a soma dos 7 atributos finais (incluindo DEF) — o mesmo TOTAL da carta de personagem no mini jogo. O crescimento vem do nível atual; o bônus herdado vem das digievoluções anteriores.</p>');
}
function openFeedModal() {
  const m = selMember(S);
  if (!m) return;
  const now = Date.now();
  const waterReady = now >= m.waterReadyAt;
  const waterLabel = waterReady ? 'Pronta!' : ('Pronta em ' + fmtTime(m.waterReadyAt - now));
  const rows = FOOD_ORDER.map(fid => {
    const f = FOODS[fid];
    const qty = S.inventory[fid] || 0;
    return '<button class="opt-item" onclick="feedFood(\'' + fid + '\')" ' + (qty <= 0 ? 'disabled' : '') + '>' +
      '<img src="' + f.img + '" alt="' + f.name + '">' +
      '<span><span class="opt-name">' + f.name + '</span><br><span class="opt-desc">O efeito depende da preferência do Digimon</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  openModal('<h3>Alimentar ' + esc(DIGI_BY_ID[m.digimonId].name) + '</h3><div class="opt-list">' + rows +
    '<button class="opt-item" onclick="drinkWater()">' +
    '<img src="assets/agua.png" alt="Água">' +
    '<span><span class="opt-name">Água</span><br><span class="opt-desc">+2 Fome · grátis · 1x a cada 30 min</span></span>' +
    '<span class="opt-qty" id="water-cd">' + waterLabel + '</span></button>' +
    '</div>');
}
function feedFood(fid) {
  applyTimePassage(S, Date.now());
  const res = doFeed(S, fid);
  closeModal();
  if (!res.ok) { save(); showMsg(res.error); renderMain(); return; }
  if (!afterCareAction(checkDeath(S))) {
    if (res.kind === 'fav') say(SPEECH.favFood);
    else if (res.kind === 'bad') say(SPEECH.badFood);
    else say(SPEECH.neutralFood);
  }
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
  const m = selMember(S);
  if (!m) return;
  const now = Date.now();
  const caressReady = now >= m.caressReadyAt;
  const caressLabel = m.recovery
    ? (caressReady ? 'Pronto!' : ('Pronto em ' + fmtTime(m.caressReadyAt - now)))
    : 'Só na recuperação';
  const rows = Object.keys(TOYS).map(tid => {
    const t = TOYS[tid];
    const qty = S.toys[tid] || 0;
    const toyBlocked = qty <= 0 || m.energy <= 10 || m.recovery;
    return '<button class="opt-item" onclick="useToyUI(\'' + tid + '\')" ' + (toyBlocked ? 'disabled' : '') + '>' +
      '<img src="' + t.img + '" alt="' + t.name + '">' +
      '<span><span class="opt-name">' + t.name + '</span><br><span class="opt-desc">+' + t.carinho + ' Carinho · +' + t.exp + ' EXP · −5 Energia</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  openModal('<h3>Brincar com ' + esc(DIGI_BY_ID[m.digimonId].name) + '</h3><div class="opt-list">' + rows +
    '<button class="opt-item" onclick="useCaressUI()" ' + (!m.recovery || !caressReady ? 'disabled' : '') + '>' +
    '<img src="' + gifFor(m.digimonId) + '" alt="Carinho">' +
    '<span><span class="opt-name">Carinho</span><br><span class="opt-desc">+5 Carinho · grátis · só durante a recuperação · 1x a cada 30 min</span></span>' +
    '<span class="opt-qty" id="caress-cd">' + caressLabel + '</span></button>' +
    '</div>');
}
function useToyUI(tid) {
  applyTimePassage(S, Date.now());
  const res = doToy(S, tid);
  closeModal();
  if (!res.ok) { save(); showMsg(res.error); renderMain(); return; }
  if (!afterCareAction(checkDeath(S))) say(tid === 'ursinho' ? SPEECH.toy1 : SPEECH.toy2);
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

/* ---------------- Sono coletivo ---------------- */
function toggleSleep() {
  applyTimePassage(S, Date.now());
  if (S.sleeping) {
    S.sleeping = false;
    S.sleepStart = null;
    save();
    say(SPEECH.wake);
    renderMain();
  } else {
    const m = selMember(S);
    if (!m || m.dead) { showMsg('Escolha um Digimon primeiro.'); return; }
    if (m.recovery) { showMsg('Recupere o Carinho do principal primeiro (ou selecione outro membro).'); return; }
    S.sleeping = true;
    S.sleepStart = Date.now();
    save();
    say(SPEECH.sleep);
    renderMain();
  }
}

/* ---------------- Digievolução / De-digievolução (interface) ---------------- */
let evoSelected = null;
function openDigivolveModal() {
  const m = selMember(S);
  if (!m) return;
  const cur = DIGI_BY_ID[m.digimonId];
  const options = EVOLVE[m.digimonId] || [];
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
    '<div class="evo-preview"><img src="' + gifFor(m.digimonId) + '" alt="' + esc(cur.name) + '"> ' + esc(cur.name) + ' → ?</div>' +
    '<p style="text-align:center">Escolha a próxima forma:</p>' +
    '<div class="evo-choices">' + choices + '</div>' +
    '<div class="transfer-list"><b>Bônus transferido:</b><br>' + (bonusLines || 'Nenhum bônus neste nível (a digievolução no Nv. 5 não transfere bônus).') + '</div>' +
    '<p style="text-align:center">A nova forma começa no <b>Nv. 0</b> — a EXP de progressão é zerada (a EXP histórica e os bônus são preservados).</p>' +
    '<div class="modal-btns"><button class="btn" onclick="closeModal()">Cancelar</button>' +
    '<button class="btn btn-evolve" onclick="confirmDigivolve()">Digievoluir</button></div>');
}
function selectEvoTarget(id) {
  evoSelected = id;
  document.querySelectorAll('.evo-choice').forEach(b => b.classList.toggle('selected', b.getAttribute('data-evo') === id));
  const m = selMember(S);
  const d = DIGI_BY_ID[id];
  const pv = document.querySelector('.evo-preview');
  if (pv && m) pv.innerHTML = '<img src="' + gifFor(m.digimonId) + '" alt=""> ' + esc(DIGI_BY_ID[m.digimonId].name) + ' → <img src="' + gifFor(id) + '" alt=""> ' + esc(d.name);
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
  const m = selMember(S);
  if (!m) return;
  const prevId = PREV[m.digimonId];
  if (!prevId) return;
  const cur = DIGI_BY_ID[m.digimonId];
  const prev = DIGI_BY_ID[prevId];
  const restartLevel = prev.stage === 0 ? 1 : 0;
  openModal('<div class="warning">⚠️</div><h3>De-Digievoluir?</h3>' +
    '<div class="evo-preview"><img src="' + gifFor(m.digimonId) + '" alt="' + esc(cur.name) + '"> ' + esc(cur.name) + ' vai voltar para ' + esc(prev.name) + ' <img src="' + gifFor(prevId) + '" alt="' + esc(prev.name) + '"></div>' +
    '<p><b>Atenção:</b> ao de-digievoluir, a EXP de progressão volta para 0 e o Digimon retorna ao Nv. ' + restartLevel + ' do estágio anterior, começando um novo ciclo de treinamento. A EXP histórica e os bônus de atributos são preservados. Energia, Fome e Carinho perdem 10 pontos cada. Os slots da equipe já abertos continuam abertos.</p>' +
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
  applyTimePassage(S, Date.now());
  save();
  const check = canTrain(S);
  if (!check.ok) { renderMain(); showMsg(check.error); return; }
  const m = selMember(S);
  const principalImg = m && !m.dead ? gifFor(m.digimonId) : 'assets/ciclo-atributos.png';
  openModal('<h3>Treinar — Digimon Card Battle</h3><div class="opt-list">' +
    '<button class="opt-item" onclick="startMatchUI(\'classic\')">' +
    '<img src="assets/ciclo-atributos.png" alt="Modo Clássico">' +
    '<span><span class="opt-name">Modo Clássico</span><br><span class="opt-desc">3 cartas sorteadas entre os 39 Digimon, com os atributos base Lv.1. Vitória: principal +40 EXP, demais membros +20 EXP.</span></span></button>' +
    '<button class="opt-item" onclick="startMatchUI(\'character\')">' +
    '<img src="' + principalImg + '" alt="Carta de Personagem">' +
    '<span><span class="opt-name">Jogar Carta de Personagem</span><br><span class="opt-desc">Os membros elegíveis da equipe entram na mão com os atributos atuais. Vitória: principal +90 EXP, demais membros +70 EXP.</span></span></button>' +
    '</div>');
}
function openMinigameInfo() {
  openModal('<h3>Custo da partida</h3>' +
    '<p>Só os Digimon que participam da partida pagam o custo ao final: −5 de Energia e −5 de Fome (vitória, derrota ou empate). Quem está bloqueado não participa e não paga.</p>' +
    '<p>Se perder a partida: os participantes perdem também −5 de Carinho.</p>' +
    '<p>Vitória no Modo Clássico: principal +40 EXP e cada outro membro vivo +20 EXP. Vitória no modo Carta de Personagem: principal +90 EXP e cada outro membro vivo +70 EXP.</p>' +
    '<p>O TOTAL das cartas soma os 7 atributos, incluindo a DEF (que não é exibida na carta).</p>');
}

/* ---------------- Mini jogo: interface ---------------- */
let MG = null; // estado da partida (só em memória; recarregar encerra sem custo)

function startMatchUI(mode) {
  closeModal();
  applyTimePassage(S, Date.now());
  const check = canTrain(S);
  if (!check.ok) { save(); renderMain(); showMsg(check.error); return; }
  startMatch(mode);
}
function startMatch(mode) {
  const match = buildMatch(S, mode);
  if (!match.ok) { showMain(); showMsg(match.error); return false; }
  MG = match;
  el('mg-subtitle').textContent = mode === 'character' ? 'Treinamento — Carta de Personagem' : 'Treinamento — Modo Clássico';
  el('mg-result').classList.add('hidden');
  el('mg-result').innerHTML = '';
  el('mg-area').classList.remove('hidden');
  el('mg-again-btn').classList.add('hidden');
  el('mg-back-btn').classList.remove('hidden');
  renderMinigame();
  showScreen('screen-minigame');
  return true;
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
  const outcome = MG.scoreP > MG.scoreO ? 'win' : (MG.scoreP < MG.scoreO ? 'lose' : 'draw');
  const summary = applyMatchEnd(S, MG, outcome);
  save();
  MG.result = outcome;

  if (summary.autoReturn) {
    // Qualquer membro baixo: volta imediatamente, sem tela de resultado,
    // para não permitir outra partida que colocaria a equipe em risco.
    const names = summary.lowNames.join(', ');
    const diedNote = summary.diedNames.length ? ' ' + summary.diedNames.join(', ') + ' morreu...' : '';
    exitMinigame();
    showMsg('Partida encerrada. Cuide da equipe: ' + names + ' está com Energia/Fome em 10 ou menos, ou Carinho em 5 ou menos.' + diedNote);
    return;
  }

  let rewardHtml = '';
  if (summary.win) {
    const expLines = summary.expLines.map(l =>
      '<div class="reward-line"><span class="exp-line">+' + l.amount + ' EXP — ' + esc(l.name) + (l.principal ? ' (principal)' : '') + '</span></div>').join('');
    const foodLines = Object.keys(summary.foods).map(f =>
      '<div class="reward-line"><img src="' + FOODS[f].img + '" alt="' + FOODS[f].name + '"> +' + summary.foods[f] + ' ' + FOODS[f].name + '</div>').join('');
    const toyLines = Object.keys(summary.toys).map(t =>
      '<div class="reward-line"><img src="' + TOYS[t].img + '" alt="' + TOYS[t].name + '"> +' + summary.toys[t] + ' ' + TOYS[t].name + '</div>').join('');
    rewardHtml = '<div class="reward-list">' + expLines + foodLines + toyLines + '</div>';
  }
  el('mg-area').classList.add('hidden');
  const boxClass = summary.win ? 'win' : (summary.loss ? 'lose' : 'draw');
  const title = summary.win ? 'Vitória' : (summary.loss ? 'Derrota' : 'EMPATE');
  const deathNote = summary.diedNames.length
    ? '<p style="margin-top:10px;font-size:13px;color:#c00"><b>' + esc(summary.diedNames.join(', ')) + ' morreu...</b> Toque no slot na tela principal para escolher um substituto.</p>' : '';
  el('mg-result').innerHTML =
    '<div class="result-box ' + boxClass + '"><h3>' + title + '</h3>' +
    '<p>Placar final: Você ' + MG.scoreP + ' x ' + MG.scoreO + ' Adversário</p>' +
    (summary.win ? rewardHtml : '') +
    (summary.loss ? '<div class="reward-list"><div class="reward-line">Participantes: −5 de Carinho</div></div>' : '') +
    (!summary.win && !summary.loss ? '<p>Foi um empate — sem recompensa desta vez.</p>' : '') +
    deathNote + '</div>';
  el('mg-result').classList.remove('hidden');
  el('mg-again-btn').classList.remove('hidden');
  el('mg-back-btn').classList.remove('hidden');
  el('mg-play-btn').disabled = true;
  if (summary.win) say(SPEECH.win);
  else if (summary.loss) say(SPEECH.lose);
  else say(SPEECH.draw);
}
function rematch() {
  if (!MG) return;
  const mode = MG.mode;
  applyTimePassage(S, Date.now());
  save();
  const low = lowSlots(S);
  if (low.length) {
    const names = low.map(i => DIGI_BY_ID[S.team[i].digimonId].name).join(', ');
    exitMinigame();
    showMsg('Cuide da equipe primeiro: ' + names + ' está com Energia/Fome em 10 ou menos, ou Carinho em 5 ou menos.');
    return;
  }
  const check = canTrain(S);
  if (!check.ok) {
    exitMinigame();
    showMsg(check.error);
    return;
  }
  startMatch(mode); // principal = selecionado no início da revanche
}
function exitMinigame() {
  MG = null;
  closeModal();
  showMain();
}

/* ---------------- Relógio: decaimento, contagens, auto-acordar ---------------- */
let saveCounter = 0;
function updateCooldownLabels() {
  const now = Date.now();
  const m = S ? selMember(S) : null;
  if (!m) return;
  const w = el('water-cd');
  if (w) w.textContent = now >= m.waterReadyAt ? 'Pronta!' : ('Pronta em ' + fmtTime(m.waterReadyAt - now));
  const c = el('caress-cd');
  if (c) {
    c.textContent = !m.recovery ? 'Só na recuperação'
      : (now >= m.caressReadyAt ? 'Pronto!' : ('Pronto em ' + fmtTime(m.caressReadyAt - now)));
  }
}
function tick() {
  if (!S) return;
  const res = applyTimePassage(S, Date.now());
  if (res.died.length) {
    save();
    if (currentScreen === 'screen-main') {
      closeModal();
      renderMain();
      showMsg(res.diedNames.join(', ') + ' morreu... Toque no slot para escolher um substituto.');
    }
  } else if (res.woke && currentScreen === 'screen-main') {
    say(SPEECH.wake);
  }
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
    save(); // grava já no formato v2 (migração aplicada)
    showMain();
    if (res.died.length) {
      showMsg(res.diedNames.join(', ') + ' morreu enquanto você estava fora... Toque no slot para escolher um substituto.');
    } else if (res.woke) {
      say(SPEECH.wake);
    }
  } else {
    pendingSlot = 0;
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
    FOODS, TOYS, STARTERS, SAVE_KEY, levelFor, nextLevelExp, levelFloorExp,
    evolveReqExp, growthPct, transferPct, baseStats, ownGrowth, finalAttrs,
    computeTransfer, totalOf, advantageOf, upsetChance, resolveRound,
    randomFoods, randomToys, shuffle, foodPreference, newMember, newGameState,
    migrateSave, memberStageIdx, memberLevel, memberMax, selMember, aliveSlots,
    slotUnlocked, updateUnlocks, ensureSelected, addExpMember, chooseStarterInto,
    isLowMember, lowSlots, isEligible, eligibleSlots, canTrain,
    applyTimePassage, transferPreview, doDigivolve, doDedigivolve, doFeed,
    doWater, doToy, doCaress, checkDeath, makeCard, buildMatch, applyMatchEnd,
    statusTotal,
  };
}
