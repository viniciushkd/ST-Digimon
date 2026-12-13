/* ============================================================================
   TS-Digimon — versão standalone (HTML/CSS/JS, localStorage)
   Cópia standalone da versão do Muse. O jogo do Muse continua sendo a
   versão principal; esta é uma exportação jogável para GitHub Pages.
   Regras: DOCUMENTAÇÃO OFICIAL v1.0 (novo-sistema-progressao.md),
   v3-spec.md, novos-modos-mini-jogo.md, especificacao-sistema-equipe-3-digimons.pdf,
   Regras-Mini-Jogo-Digimon-Card-Battle.md e
   desafio-dos-chefoes-decisoes.md (modo Batalha).
   ============================================================================ */
'use strict';

/* ---------------- Dados dos 45 Digimon (Grindosaur / Time Stranger, Lv.1) ---
   hp/sp/atk/def/int/spi/spd = valores base Lv.1. TOTAL do mini jogo =
   HP+SP+ATK+DEF+INT+SPI+SPD (soma dos 7 atributos; DEF não é exibida na
   carta). num = nº do Grindosaur.
   skill = habilidade assinatura (modo Batalha): { name, power, kind, spCost }.
   power = potência do Grindosaur (golpes múltiplos somados, ex.: 25x3 = 75);
   kind = 'fis' (ATK x DEF) ou 'mag' (INT x SPI); spCost = custo real de SP
   do Grindosaur quando coletado; null = custo reserva de 30% do SP final
   (Patamon, Palmon, Hououmon e Rosemon, cujas páginas estavam
   inacessíveis/incompletas na coleta). power null = categoria Média (1,50x)
   (Palmon e Hououmon, sem potência publicada). */
const DIGIMON = [
  { id:'botamon',            name:'Botamon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Ousado',     hp:308,  sp:200,  atk:125, def:135, int:150,  spi:130, spd:115, num:6,   ride:false, skill:{ name:'Acid Bubbles',        power:0,  kind:'fis', spCost:null } },
  { id:'koromon',            name:'Koromon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Ousado',     hp:399,  sp:136,  atk:215, def:155, int:80,   spi:110, spd:140, num:9,   ride:false, skill:{ name:'Bubbles',              power:40, kind:'fis', spCost:null } },
  { id:'agumon',             name:'Agumon',             stage:2, attr:'Vacina',    type:'Reptile',    pers:'Ousado',     hp:595,  sp:176,  atk:375, def:250, int:105,  spi:150, spd:205, num:21,  ride:false, skill:{ name:'Pepper Breath',        power:50, kind:'fis', spCost:55 } },
  { id:'greymon',            name:'Greymon',            stage:3, attr:'Vacina',    type:'Dinosaur',   pers:'Ousado',     hp:896,  sp:304,  atk:425, def:300, int:155,  spi:235, spd:275, num:90,  ride:true,  skill:{ name:'Mega Flame',           power:40, kind:'fis', spCost:null } },
  { id:'metalgreymon',       name:'MetalGreymon',       stage:4, attr:'Vacina',    type:'Android',    pers:'Ousado',     hp:1631, sp:528,  atk:930, def:795, int:450,  spi:575, spd:565, num:223, ride:true,  skill:{ name:'Giga Destroyer',       power:90, kind:'fis', spCost:null } },
  { id:'wargreymon',         name:'WarGreymon',         stage:5, attr:'Vacina',    type:'Dragon Man', pers:'Ousado',     hp:1917, sp:640,  atk:1120,def:905, int:645,  spi:735, spd:785, num:312, ride:true,  skill:{ name:'Terra Force',          power:95, kind:'fis', spCost:null } },
  { id:'punimon',            name:'Punimon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Amigável',   hp:371,  sp:120,  atk:175, def:120, int:70,   spi:100, spd:135, num:5,   ride:false, skill:{ name:'Acid Bubbles',        power:0,  kind:'fis', spCost:null } },
  { id:'tsunomon',           name:'Tsunomon',           stage:1, attr:'Sem dados', type:'Lesser',     pers:'Amigável',   hp:385,  sp:160,  atk:205, def:150, int:100,  spi:115, spd:140, num:11,  ride:false, skill:{ name:'Acid Bubbles',        power:40, kind:'fis', spCost:null } },
  { id:'gabumon',            name:'Gabumon',            stage:2, attr:'Dados',     type:'Reptile',    pers:'Sociável',   hp:595,  sp:312,  atk:250, def:175, int:205,  spi:155, spd:210, num:43,  ride:false, skill:{ name:'Blue Blaster',        power:45, kind:'fis', spCost:null } },
  { id:'garurumon',          name:'Garurumon',          stage:3, attr:'Vacina',    type:'Beast',      pers:'Amigável',   hp:623,  sp:480,  atk:250, def:225, int:280,  spi:245, spd:375, num:87,  ride:true,  skill:{ name:'Fox Fire',            power:70, kind:'fis', spCost:null } },
  { id:'weregarurumon',      name:'WereGarurumon',      stage:4, attr:'Vacina',    type:'Beast Man',  pers:'Amigável',   hp:1456, sp:528,  atk:1015,def:400, int:445,  spi:485, spd:840, num:229, ride:true,  skill:{ name:'Wolf Claw',           power:90, kind:'fis', spCost:null } },
  { id:'metalgarurumon',     name:'MetalGarurumon',     stage:5, attr:'Dados',     type:'Android',    pers:'Amigável',   hp:1281, sp:976,  atk:905, def:690, int:865,  spi:710, spd:990, num:364, ride:true,  skill:{ name:'Freezing Breath',     power:90, kind:'fis', spCost:null } },
  { id:'pabumon',            name:'Pabumon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Tolerante',  hp:357,  sp:192,  atk:120, def:105, int:130,  spi:110, spd:125, num:4,   ride:false, skill:{ name:'Adhesive Bubble Blow',power:0,  kind:'fis', spCost:null } },
  { id:'motimon',            name:'Motimon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Tolerante',  hp:385,  sp:184,  atk:150, def:135, int:190,  spi:130, spd:130, num:19,  ride:false, skill:{ name:'Elastic Bubbles',     power:40, kind:'fis', spCost:null } },
  { id:'tentomon',           name:'Tentomon',           stage:2, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:454,  sp:272,  atk:180, def:260, int:275,  spi:200, spd:190, num:28,  ride:false, skill:{ name:'Super Shocker',       power:50, kind:'fis', spCost:null } },
  { id:'kabuterimon',        name:'Kabuterimon',        stage:3, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:553,  sp:344,  atk:275, def:325, int:395,  spi:355, spd:210, num:85,  ride:true,  skill:{ name:'Electro Shocker',     power:60, kind:'mag', spCost:null } },
  { id:'megakabuterimon',    name:'MegaKabuterimon',    stage:4, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:1372, sp:728,  atk:440, def:885, int:720,  spi:725, spd:470, num:198, ride:true,  skill:{ name:'Horn Buster',         power:80, kind:'fis', spCost:null } },
  { id:'herculeskabuterimon',name:'HerculesKabuterimon',stage:5, attr:'Vacina',    type:'Insectoid',  pers:'Astuto',     hp:1917, sp:816,  atk:605, def:905, int:865,  spi:825, spd:735, num:334, ride:true,  skill:{ name:'Giga Blaster',        power:95, kind:'mag', spCost:null } },
  { id:'yokomon',            name:'Yokomon',            stage:1, attr:'Sem dados', type:'Bulb',       pers:'Astuto',     hp:399,  sp:192,  atk:150, def:140, int:170,  spi:125, spd:130, num:17,  ride:false, skill:{ name:'Soap Flower',         power:40, kind:'fis', spCost:null } },
  { id:'biyomon',            name:'Biyomon',            stage:2, attr:'Vacina',    type:'Baby Bird',  pers:'Tolerante',  hp:441,  sp:360,  atk:200, def:165, int:250,  spi:190, spd:210, num:32,  ride:false, skill:{ name:'Spiral Twister',      power:50, kind:'mag', spCost:null } },
  { id:'birdramon',          name:'Birdramon',          stage:3, attr:'Vacina',    type:'Giant Bird', pers:'Tolerante',  hp:693,  sp:520,  atk:225, def:175, int:375,  spi:260, spd:325, num:99,  ride:true,  skill:{ name:'Meteor Wing',         power:40, kind:'mag', spCost:null } },
  { id:'garudamon',          name:'Garudamon',          stage:4, attr:'Vacina',    type:'Bird Man',   pers:'Tolerante',  hp:1029, sp:824,  atk:665, def:530, int:880,  spi:555, spd:705, num:204, ride:true,  skill:{ name:'Shadow Wing',         power:50, kind:'mag', spCost:null } },
  { id:'hououmon',           name:'Hououmon',           stage:5, attr:'Vacina',    type:'Holy Beast', pers:'Tolerante',  hp:1826, sp:1200, atk:390, def:475, int:1400, spi:825, spd:860, num:335, ride:true,  skill:{ name:'Starlight Explosion', power:null,kind:'mag', spCost:null } },
  { id:'tanemon',            name:'Tanemon',            stage:1, attr:'Sem dados', type:'Bulb',       pers:'Sociável',   hp:385,  sp:192,  atk:165, def:140, int:155,  spi:120, spd:130, num:10,  ride:false, skill:{ name:'Adhesive Bubble Blow',power:0,  kind:'fis', spCost:null } },
  { id:'palmon',             name:'Palmon',             stage:2, attr:'Dados',     type:'Vegetation', pers:'Sociável',   hp:609,  sp:184,  atk:275, def:205, int:215,  spi:170, spd:195, num:53,  ride:false, skill:{ name:'Poison Ivy',          power:null,kind:'fis', spCost:null } },
  { id:'togemon',            name:'Togemon',            stage:3, attr:'Dados',     type:'Vegetation', pers:'Sociável',   hp:965,  sp:344,  atk:275, def:300, int:275,  spi:285, spd:230, num:130, ride:true,  skill:{ name:'Needle Spray',        power:35, kind:'fis', spCost:null } },
  { id:'lillymon',           name:'Lillymon',           stage:4, attr:'Dados',     type:'Pixie',      pers:'Sociável',   hp:1519, sp:824,  atk:625, def:400, int:500,  spi:830, spd:500, num:263, ride:false, skill:{ name:'Flower Cannon',       power:80, kind:'mag', spCost:null } },
  { id:'rosemon',            name:'Rosemon',            stage:5, attr:'Dados',     type:'Pixie',      pers:'Sociável',   hp:1463, sp:1024, atk:820, def:690, int:1075, spi:800, spd:785, num:367, ride:false, skill:{ name:'Thorn Whip',          power:90, kind:'mag', spCost:null } },
  { id:'poyomon',            name:'Poyomon',            stage:0, attr:'Sem dados', type:'Slime',      pers:'Iluminado',  hp:336,  sp:376,  atk:80,  def:80,  int:155,  spi:120, spd:145, num:7,   ride:false, skill:{ name:'Acid Bubbles',        power:35, kind:'fis', spCost:null } },
  { id:'bukamon',            name:'Bukamon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Imprudente', hp:315,  sp:336,  atk:80,  def:120, int:205,  spi:165, spd:130, num:18,  ride:false, skill:{ name:'Air Bubbles',         power:40, kind:'fis', spCost:null } },
  { id:'gomamon',            name:'Gomamon',            stage:2, attr:'Vacina',    type:'Sea Beast',  pers:'Imprudente', hp:637,  sp:224,  atk:220, def:220, int:220,  spi:180, spd:195, num:23,  ride:false, skill:{ name:'Marching Fishes',     power:50, kind:'fis', spCost:null } },
  { id:'ikkakumon',          name:'Ikkakumon',          stage:3, attr:'Vacina',    type:'Sea Beast',  pers:'Imprudente', hp:965,  sp:344,  atk:325, def:245, int:280,  spi:260, spd:230, num:82,  ride:true,  skill:{ name:"Harpoon Torpedo",     power:75, kind:'fis', spCost:null } },
  { id:'zudomon',            name:'Zudomon',            stage:4, attr:'Vacina',    type:'Sea Beast',  pers:'Imprudente', hp:1715, sp:472,  atk:855, def:665, int:605,  spi:595, spd:510, num:212, ride:true,  skill:{ name:"Vulcan's Hammer",     power:90, kind:'fis', spCost:null } },
  { id:'vikemon',            name:'Vikemon',            stage:5, attr:'Livre',     type:'Beast Man',  pers:'Imprudente', hp:2100, sp:664,  atk:905, def:775, int:865,  spi:760, spd:765, num:418, ride:true,  skill:{ name:'Arctic Blizzard',     power:60, kind:'fis', spCost:null } },
  { id:'tokomon',            name:'Tokomon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Iluminado',  hp:280,  sp:312,  atk:140, def:120, int:165,  spi:115, spd:205, num:13,  ride:false, skill:{ name:'Bite',                power:45, kind:'fis', spCost:null } },
  { id:'patamon',            name:'Patamon',            stage:2, attr:'Dados',     type:'Mammal',     pers:'Iluminado',  hp:496,  sp:360,  atk:165, def:140, int:300,  spi:195, spd:205, num:51,  ride:false, skill:{ name:'Air Shot',            power:50, kind:'mag', spCost:null } },
  { id:'angemon',            name:'Angemon',            stage:3, attr:'Vacina',    type:'Angel',      pers:'Iluminado',  hp:623,  sp:392,  atk:350, def:225, int:440,  spi:315, spd:250, num:84,  ride:false, skill:{ name:"Heaven's Knuckle",    power:65, kind:'mag', spCost:null } },
  { id:'magnaangemon',       name:'MagnaAngemon',       stage:4, attr:'Vacina',    type:'High Angel', pers:'Iluminado',  hp:1113, sp:720,  atk:420, def:620, int:1105, spi:790, spd:540, num:221, ride:false, skill:{ name:"Heaven's Gate",        power:50, kind:'mag', spCost:null } },
  { id:'seraphimon',         name:'Seraphimon',         stage:5, attr:'Vacina',    type:'Seraph',     pers:'Iluminado',  hp:1736, sp:976,  atk:475, def:670, int:1455, spi:1040,spd:785, num:328, ride:false, skill:{ name:'Strike of the Seven Stars', power:91, kind:'mag', spCost:null } },
  { id:'kuramon',            name:'Kuramon',            stage:0, attr:'Sem dados', type:'Unidentified', pers:'Astuto',   hp:287,  sp:256,  atk:155, def:105, int:125,  spi:100, spd:165, num:1,   ride:false, skill:{ name:'Glare Eye',           power:35, kind:'mag', spCost:null } },
  { id:'pagumon',            name:'Pagumon',            stage:1, attr:'Sem dados', type:'Lesser',     pers:'Estratégico', hp:294, sp:384,  atk:110, def:100, int:200,  spi:135, spd:180, num:16,  ride:false, skill:{ name:'Poison Bubbles',      power:15, kind:'fis', spCost:null } },
  { id:'impmon',             name:'Impmon',             stage:2, attr:'Vírus',     type:'Little Devil', pers:'Astuto',   hp:468,  sp:320,  atk:245, def:115, int:350,  spi:180, spd:245, num:60,  ride:false, skill:{ name:'Summon',              power:60, kind:'mag', spCost:null } },
  { id:'devimon',            name:'Devimon',            stage:3, attr:'Vírus',     type:'Dark Angel', pers:'Iluminado',  hp:693,  sp:392,  atk:375, def:200, int:420,  spi:295, spd:240, num:156, ride:false, skill:{ name:'Death Claw',          power:65, kind:'fis', spCost:95 } },
  { id:'astamon',            name:'Astamon',            stage:4, attr:'Vírus',     type:'Wizard',     pers:'Zeloso',     hp:1021, sp:760,  atk:875, def:555, int:815,  spi:550, spd:690, num:265, ride:false, skill:{ name:'Mad Dog Fire',        power:75, kind:'fis', spCost:null } },
  { id:'beelzemon',          name:'Beelzemon',          stage:5, attr:'Vírus',     type:'Evil King',  pers:'Zeloso',     hp:2008, sp:760,  atk:1420,def:645, int:645,  spi:600, spd:950, num:401, ride:true,  skill:{ name:'Darkness Claw',       power:90, kind:'fis', spCost:210 } },
];
const DIGI_BY_ID = {};
DIGIMON.forEach(d => { DIGI_BY_ID[d.id] = d; });

/* ---------------- Linhas evolutivas (8 linhas, 45 Digimon) ---------------- */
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
  kuramon: ['pagumon'], pagumon: ['impmon'], impmon: ['devimon'], devimon: ['astamon'], astamon: ['beelzemon'],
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
/* Itens de EXP: vão para o estoque compartilhado e são usados no modal Itens.
   Nomes e imagem provisórios (orbe dourado) até os definitivos chegarem. */
const EXP_ITEMS = {
  exp20:   { name: 'EXP 20',   exp: 20,   img: 'assets/exp-orb.png' },
  exp50:   { name: 'EXP 50',   exp: 50,   img: 'assets/exp-orb.png' },
  exp100:  { name: 'EXP 100',  exp: 100,  img: 'assets/exp-orb.png' },
  exp1000: { name: 'EXP 1000', exp: 1000, img: 'assets/exp-orb.png' },
};
const EXP_ITEM_ORDER = ['exp20', 'exp50', 'exp100', 'exp1000'];
/* Itens de batalha: usáveis SÓ nas batalhas de chefão. Nomes e imagens
   provisórios (orbes vermelha/azul). */
const BATTLE_ITEMS = {
  hp: { name: 'HP +200', amount: 200, stat: 'hp', img: 'assets/hp-orb.png' },
  sp: { name: 'SP +50',  amount: 50,  stat: 'sp', img: 'assets/sp-orb.png' },
};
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

/* Sprites virados para a ESQUERDA no GIF original (o espelhamento nas arenas
   é invertido só para eles, para o resultado visual ser sempre: atacante
   virado para a direita, alvo virado para a esquerda). */
const NATIVE_LEFT_FACING = { agumon: true, birdramon: true, hououmon: true, devimon: true };
/* Tipos que contam como Holy para o bônus do Death Claw do chefão (+20%). */
const HOLY_TYPES = { 'Angel': true, 'High Angel': true, 'Seraph': true, 'Holy Beast': true };

/* Chefões do modo Batalha. O Devimon usa o tuning "Opção B" aprovado:
   HP 4158, ATK 938, INT 1050, DEF 300, SPI 443, SP 800, SPD 240; o Death
   Claw dele é Forte (2,00x), cura 30% do dano, custa 95 SP e tem +20%
   contra alvos Holy. Vencer libera o Kuramon como inicial. */
const BOSSES = [
  {
    id: 'devimon', digimonId: 'devimon', name: 'Devimon', unlocks: 'kuramon',
    stats: { hp: 4158, sp: 800, atk: 938, def: 300, int: 1050, spi: 443, spd: 240 },
    skill: { name: 'Death Claw', power: 65, kind: 'fis', spCost: 95, mult: 2.00, healPct: 0.30, antiHoly: 1.20 },
  },
];

/* Preferência de comida PROVISÓRIA (a tabela aprovada por Digimon ainda está
   pendente; regra determinística simples por tipo do Grindosaur).
   Favorita por tipo; neutra = próxima no ciclo; não gosta = a restante. */
const FAV_BY_TYPE = {
  'Reptile': 'carne', 'Dinosaur': 'carne', 'Dragon Man': 'carne', 'Beast': 'carne',
  'Beast Man': 'carne', 'Sea Beast': 'carne', 'Mammal': 'carne', 'Android': 'carne',
  'Little Devil': 'carne', 'Dark Angel': 'carne', 'Evil King': 'carne',
  'Insectoid': 'cenoura', 'Vegetation': 'cenoura', 'Bulb': 'cenoura', 'Pixie': 'cenoura',
  'Wizard': 'cenoura',
  'Slime': 'frutas', 'Lesser': 'frutas', 'Baby Bird': 'frutas', 'Giant Bird': 'frutas',
  'Bird Man': 'frutas', 'Holy Beast': 'frutas', 'Angel': 'frutas', 'High Angel': 'frutas',
  'Seraph': 'frutas', 'Unidentified': 'frutas',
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
/* Exatamente N itens aleatórios (recompensas de chefão). */
function randomItemsN(order, n, rng) {
  const out = {};
  for (let i = 0; i < n; i++) {
    const k = order[Math.floor((rng || Math.random)() * order.length)];
    out[k] = (out[k] || 0) + 1;
  }
  return out;
}
/* Drop de item de EXP na vitória do modo Personagem: 40% EXP 20, 25% EXP 50,
   10% EXP 100, 2% EXP 1000, 23% nada. Máx. 1 por partida. */
function rollExpItemDrop(rng) {
  const r = (rng || Math.random)();
  if (r < 0.40) return 'exp20';
  if (r < 0.65) return 'exp50';
  if (r < 0.75) return 'exp100';
  if (r < 0.77) return 'exp1000';
  return null;
}
/* Drop de item de batalha na vitória do modo Personagem: 15% HP +200,
   15% SP +50, 70% nada. Máx. 1 por partida, sorteio independente. */
function rollBattleItemDrop(rng) {
  const r = (rng || Math.random)();
  if (r < 0.15) return 'hp';
  if (r < 0.30) return 'sp';
  return null;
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

/* ---------------- Estado (localStorage) — v3: equipe + Banco + chefões ----
   Save v3 (mesma chave): { version:3, team:[membro|null x3], selected,
   unlock2, unlock3, sleeping, sleepStart, lastSeen, discovered, inventory,
   toys, expItems, battleItems, bank:[membro x0..5], bossDefeated:{},
   kuramonUnlocked }. Cada membro: { digimonId, energy, hunger, affection,
   expProg, expHist, inherited, records, history, waterReadyAt,
   caressReadyAt, recovery, dead }. history: entradas { digimonId, kind,
   level? } (level = nível no estágio anterior ao evoluir/de-evoluir).
   Sono é coletivo; estoque e coleção são compartilhados; o Banco guarda até
   5 Digimon CONGELADOS (sem decaimento, morte, EXP ou alertas). */
let S = null;            // estado salvo
let currentScreen = 'screen-starter';
let bubbleTimer = null;
let msgTimer = null;
let pendingSlot = 0;     // slot aguardando escolha de inicial
let menuOpen = false;

const BASE_STARTERS = ['botamon', 'punimon', 'pabumon', 'poyomon'];
/* Iniciais disponíveis: os 4 Bebê I + Kuramon depois de liberado. */
function startersFor(st) {
  const out = BASE_STARTERS.slice();
  if (st && st.kuramonUnlocked) out.push('kuramon');
  return out;
}
const STARTERS = BASE_STARTERS; // compat: iniciais base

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
    version: 3,
    team: [newMember(starterId), null, null],
    selected: 0, unlock2: false, unlock3: false,
    sleeping: false, sleepStart: null, lastSeen: now || Date.now(),
    discovered: [starterId],
    inventory: { carne: 2, cenoura: 2, frutas: 2 },
    toys: { ursinho: 0, bola: 0 },
    expItems: { exp20: 0, exp50: 0, exp100: 0, exp1000: 0 },
    battleItems: { hp: 0, sp: 0 },
    bank: [],
    bossDefeated: {},
    kuramonUnlocked: false,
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
    .map(h => {
      const e = { digimonId: h.digimonId, kind: h.kind || 'start' };
      if (typeof h.level === 'number' && isFinite(h.level)) e.level = h.level;
      return e;
    });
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
/* Migração v1 -> v2 -> v3 (idempotente e tolerante) + defaulting de campos.
   Preserva TODO o progresso: membros, barras, EXP, bônus, recordes,
   históricos, estoques, coleção e desbloqueios. */
function migrateSave(raw, now) {
  if (!raw || typeof raw !== 'object') return null;
  now = now || Date.now();
  let st;
  if (Array.isArray(raw.team)) {
    // já é v2/v3 (ou formato parcial): normaliza sem perder dados
    st = {
      version: 3,
      team: [0, 1, 2].map(i => normalizeMember(raw.team[i])),
      selected: Math.max(0, Math.min(2, Math.floor(num(raw.selected, 0)))),
      unlock2: !!raw.unlock2, unlock3: !!raw.unlock3,
      sleeping: !!raw.sleeping,
      sleepStart: raw.sleepStart == null ? null : num(raw.sleepStart, null),
      lastSeen: num(raw.lastSeen, now),
      discovered: Array.isArray(raw.discovered) ? raw.discovered.filter(id => DIGI_BY_ID[id]) : [],
      inventory: normalizeStock(raw.inventory, FOOD_ORDER, 0),
      toys: normalizeStock(raw.toys, Object.keys(TOYS), 0),
      expItems: normalizeStock(raw.expItems, EXP_ITEM_ORDER, 0),
      battleItems: normalizeStock(raw.battleItems, Object.keys(BATTLE_ITEMS), 0),
      bank: (Array.isArray(raw.bank) ? raw.bank : []).map(m => normalizeMember(m)).filter(Boolean).slice(0, 5),
      bossDefeated: (raw.bossDefeated && typeof raw.bossDefeated === 'object') ? raw.bossDefeated : {},
      kuramonUnlocked: !!raw.kuramonUnlocked,
    };
  } else if (raw.pet && DIGI_BY_ID[raw.pet.digimonId]) {
    // v1: um único pet -> slot 1; histórico global -> histórico do membro
    const member = normalizeMember(raw.pet, raw.history);
    const stage = DIGI_BY_ID[member.digimonId].stage;
    st = {
      version: 3,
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
      expItems: normalizeStock(raw.expItems, EXP_ITEM_ORDER, 0),
      battleItems: normalizeStock(raw.battleItems, Object.keys(BATTLE_ITEMS), 0),
      bank: [],
      bossDefeated: {},
      kuramonUnlocked: false,
    };
  } else {
    return null;
  }
  st.team.forEach(m => {
    if (m && st.discovered.indexOf(m.digimonId) === -1) st.discovered.push(m.digimonId);
  });
  st.bank.forEach(m => {
    if (st.discovered.indexOf(m.digimonId) === -1) st.discovered.push(m.digimonId);
  });
  if (!st.team.some(m => m) && !st.bank.length) return null;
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
  const all = st.team.concat(st.bank || []);
  all.forEach(m => {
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
  if (startersFor(st).indexOf(starterId) === -1) return { ok: false, error: 'Inicial inválido.' };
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
/* Bloqueado para lutar contra chefões (mesma régua do Card Battle, sem a
   exigência de sono — a tela da Batalha trata o sono à parte). */
function blockReason(st, m) {
  if (!m) return 'Espaço vazio';
  if (m.dead) return 'Morreu';
  if (m.energy <= 10) return 'Energia baixa (' + Math.floor(m.energy) + ')';
  if (m.hunger <= 10) return 'Fome baixa (' + Math.floor(m.hunger) + ')';
  if (m.affection <= 5) return 'Carinho baixo (' + Math.floor(m.affection) + ')';
  return null;
}

/* ---------------- Banco de Digimons (até 5, congelados) ---------------- */
const BANK_MAX = 5;
/* Guardar: move o membro do slot para o Banco; o slot fica vazio. */
function bankStore(st, slot) {
  const m = st.team[slot];
  if (!m) return { ok: false, error: 'Este slot está vazio.' };
  if (st.bank.length >= BANK_MAX) {
    return { ok: false, error: 'O Banco está cheio (5/5). Tire um Digimon de lá antes de guardar outro.' };
  }
  st.bank.push(m);
  st.team[slot] = null;
  ensureSelected(st);
  return { ok: true };
}
/* Pegar do Banco para um slot vazio (ou de membro morto). */
function bankTake(st, bankIdx, slot) {
  if (!slotUnlocked(st, slot)) return { ok: false, error: 'Slot bloqueado.' };
  const m = st.bank[bankIdx];
  if (!m) return { ok: false, error: 'Este espaço do Banco está vazio.' };
  if (st.team[slot] && !st.team[slot].dead) return { ok: false, error: 'Este slot já tem um Digimon vivo. Use Trocar.' };
  st.bank.splice(bankIdx, 1);
  st.team[slot] = m;
  st.selected = slot;
  return { ok: true };
}
/* Trocar: o membro do slot e o guardado trocam de lugar. */
function bankSwap(st, slot, bankIdx) {
  const m = st.team[slot];
  const b = st.bank[bankIdx];
  if (!m || m.dead) return { ok: false, error: 'Este slot não tem um Digimon vivo para trocar.' };
  if (!b) return { ok: false, error: 'Este espaço do Banco está vazio.' };
  st.bank[bankIdx] = m;
  st.team[slot] = b;
  st.selected = slot;
  return { ok: true };
}

/* ---------------- Passagem do tempo (todos os membros da EQUIPE, sono
   coletivo; membros do Banco ficam congelados e não entram aqui) ---- */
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
  m.history.push({ digimonId: targetId, kind: 'evolve', level: level });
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
  const level = memberLevel(m);
  m.expProg = 0; // novo ciclo; EXP histórica e bônus preservados
  m.digimonId = prevId;
  m.energy = Math.max(1, m.energy - 10);
  m.hunger = Math.max(1, m.hunger - 10);
  m.affection = Math.max(0, m.affection - 10);
  settleMember(m);
  m.history.push({ digimonId: prevId, kind: 'dedigivolve', level: level });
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
/* Usar um item de EXP do estoque no membro selecionado: soma nos dois
   contadores, com as mesmas regras de disponibilidade das comidas. */
function doUseExpItem(st, itemId, slot) {
  const m = st.team[slot == null ? st.selected : slot];
  const err = careGuard(st, m);
  if (err) return { ok: false, error: err };
  const item = EXP_ITEMS[itemId];
  if (!item) return { ok: false, error: 'Item inválido.' };
  if ((st.expItems[itemId] || 0) <= 0) return { ok: false, error: 'Você não tem ' + item.name + ' no estoque.' };
  st.expItems[itemId]--;
  addExpMember(m, item.exp);
  return { ok: true, exp: item.exp };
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
function makeCard(id, isCharacter, charAttrs, slot, level) {
  const d = DIGI_BY_ID[id];
  const attrs = isCharacter ? charAttrs : baseStats(id);
  return {
    id: id, name: d.name, stageIdx: d.stage, attr: d.attr,
    img: gifFor(id), total: totalOf(attrs), isCharacter: !!isCharacter,
    stats: attrs, slot: slot == null ? null : slot,
    level: level == null ? null : level, evolvedTo: null,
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
      return makeCard(m.digimonId, true, fa.final, slot, memberLevel(m)); // snapshot dos atributos finais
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
    evoUsed: false,
  };
}
/* Evolução temporária de uma carta de personagem (só modo Personagem):
   1 por partida, qualquer nível, custo de 10 de Energia cobrado na hora do
   membro real, exige Energia > 15. A carta passa a usar os atributos da
   forma evoluída (base da forma x (1 + crescimento% do nível atual) +
   herdado); a forma real, o nível, a EXP, os bônus, o histórico e a coleção
   do membro NÃO mudam, e a forma temporária não marca descoberta. */
function tempEvolveCard(st, match, card, targetId) {
  if (!match || match.mode !== 'character') return { ok: false, error: 'Só no modo Carta de Personagem.' };
  if (match.evoUsed) return { ok: false, error: 'A evolução temporária já foi usada nesta partida.' };
  if (!card || !card.isCharacter || card.slot == null) return { ok: false, error: 'Só cartas de personagem podem evoluir.' };
  if (card.evolvedTo) return { ok: false, error: 'Esta carta já evoluiu.' };
  const m = st.team[card.slot];
  if (!m || m.dead) return { ok: false, error: 'Digimon indisponível.' };
  const options = EVOLVE[card.id] || [];
  if (!options.length) return { ok: false, error: 'Este Digimon está no estágio máximo (Mega).' };
  if (options.indexOf(targetId) === -1) return { ok: false, error: 'Evolução inválida.' };
  if (m.energy <= 15) return { ok: false, error: 'Só evolui com mais de 15 de Energia (atual: ' + Math.floor(m.energy) + ').' };
  m.energy -= 10;
  const level = memberLevel(m);
  const fa = finalAttrs(targetId, level, m.inherited);
  card.evolvedTo = targetId;
  card.id = targetId;
  card.name = DIGI_BY_ID[targetId].name;
  card.stageIdx = DIGI_BY_ID[targetId].stage;
  card.attr = DIGI_BY_ID[targetId].attr;
  card.img = gifFor(targetId);
  card.stats = fa.final;
  card.total = totalOf(fa.final);
  match.evoUsed = true;
  return { ok: true, card: card };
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
  /* Drops exclusivos da vitória no modo Personagem (sorteios independentes). */
  let expItemDrop = null;
  let battleItemDrop = null;
  if (win && match.mode === 'character') {
    expItemDrop = rollExpItemDrop(rng);
    if (expItemDrop) st.expItems[expItemDrop] = (st.expItems[expItemDrop] || 0) + 1;
    battleItemDrop = rollBattleItemDrop(rng);
    if (battleItemDrop) st.battleItems[battleItemDrop] = (st.battleItems[battleItemDrop] || 0) + 1;
  }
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
    expItemDrop: expItemDrop, battleItemDrop: battleItemDrop,
    died: died, diedNames: died.map(i => DIGI_BY_ID[st.team[i].digimonId].name),
    lowSlots: low, lowNames: low.map(i => DIGI_BY_ID[st.team[i].digimonId].name),
    autoReturn: low.length > 0,
  };
}

/* ---------------- Modo Batalha (chefões): lógica pura ---------------- */
/* Faixas de potência do especial (contínuas): <=45 Fraca 1,25x; 46-69 Média
   1,50x; 70-90 Forte 2,00x; 91+ Suprema 2,50x. power null = Média. */
function skillMult(power) {
  if (power == null) return 1.50;
  if (power <= 45) return 1.25;
  if (power <= 69) return 1.50;
  if (power <= 90) return 2.00;
  return 2.50;
}
/* Custo de SP do especial: o real do Grindosaur quando coletado; senão, o
   custo reserva de 30% do SP máximo do lutador. */
function skillSpCost(skill, maxSp) {
  if (skill && skill.spCost != null) return skill.spCost;
  return Math.ceil(0.30 * maxSp);
}
/* Dano: físico ATK x 100/(100+DEF), mágico INT x 100/(100+SPI), vezes o
   multiplicador; +20% com vantagem de atributo. Arredonda para cima. */
function battleDamage(atkAttrs, atkAttr, kind, mult, defAttrs, defAttr, extraMult) {
  let dmg;
  if (kind === 'mag') dmg = atkAttrs.int * 100 / (100 + defAttrs.spi) * mult;
  else dmg = atkAttrs.atk * 100 / (100 + defAttrs.def) * mult;
  if (advantageOf(atkAttr, defAttr) === 'a') dmg *= 1.20;
  if (extraMult) dmg *= extraMult;
  return Math.ceil(dmg);
}
/* Atributos de batalha de um lutador: os finais da forma atual ou, se
   evoluiu temporariamente, os da forma evoluída. */
function fighterFormId(f) { return f.evolvedTo || f.member.digimonId; }
function fighterStats(f) { return f.evolvedStats || f.stats; }
function fighterSkill(f) { return DIGI_BY_ID[fighterFormId(f)].skill; }
function makeFighter(member, src, idx) {
  const level = memberLevel(member);
  const fa = finalAttrs(member.digimonId, level, member.inherited);
  return {
    src: src, idx: idx, member: member,
    stats: fa.final, maxHp: fa.final.hp, maxSp: fa.final.sp,
    hp: fa.final.hp, sp: fa.final.sp,
    fallen: false, evolvedTo: null, evolvedStats: null,
  };
}
/* Monta a batalha: exatamente 3 lutadores (equipe e/ou Banco), todos vivos e
   sem bloqueio. HP/SP de batalha começam cheios. */
function buildBossBattle(st, bossId, picks) {
  const bossDef = BOSSES.filter(b => b.id === bossId)[0];
  if (!bossDef) return { ok: false, error: 'Chefão inválido.' };
  if (st.sleeping) return { ok: false, error: 'A equipe está dormindo.' };
  if (!st.unlock3) return { ok: false, error: 'A Batalha abre quando os 3 espaços da equipe estão liberados.' };
  if (!Array.isArray(picks) || picks.length !== 3) {
    return { ok: false, error: 'Escolha exatamente 3 lutadores.' };
  }
  const seen = {};
  const fighters = [];
  for (let i = 0; i < picks.length; i++) {
    const p = picks[i];
    const key = p.src + ':' + p.idx;
    if (seen[key]) return { ok: false, error: 'Lutador repetido.' };
    seen[key] = true;
    const member = p.src === 'bank' ? st.bank[p.idx] : st.team[p.idx];
    if (!member) return { ok: false, error: 'Lutador inválido.' };
    const reason = blockReason(st, member);
    if (reason) return { ok: false, error: DIGI_BY_ID[member.digimonId].name + ' não pode lutar: ' + reason + '.' };
    fighters.push(makeFighter(member, p.src, p.idx));
  }
  const bs = bossDef.stats;
  return {
    ok: true, bossId: bossId, bossDef: bossDef,
    boss: {
      stats: { hp: bs.hp, sp: bs.sp, atk: bs.atk, def: bs.def, int: bs.int, spi: bs.spi, spd: bs.spd },
      maxHp: bs.hp, maxSp: bs.sp, hp: bs.hp, sp: bs.sp,
      attr: DIGI_BY_ID[bossDef.digimonId].attr, nextSpecial: false, fallen: false,
    },
    fighters: fighters,
    round: 1, queue: [], qpos: 0, current: null,
    log: [], evoUsed: false, over: false, result: null,
  };
}
/* Ordem do turno: sorteio ponderado pela SPD, sem repetição, entre os
   participantes vivos; cada um age 1x por rodada. Retorna chaves
   'boss' ou índices de lutador (0..2). */
function buildTurnQueue(battle, rng) {
  const r = rng || Math.random;
  const parts = [];
  battle.fighters.forEach((f, i) => { if (!f.fallen) parts.push({ key: i, spd: fighterStats(f).spd }); });
  if (!battle.boss.fallen) parts.push({ key: 'boss', spd: battle.boss.stats.spd });
  const queue = [];
  const pool = parts.slice();
  while (pool.length) {
    const total = pool.reduce((s, p) => s + p.spd, 0);
    let roll = r() * total;
    let pick = pool.length - 1;
    for (let i = 0; i < pool.length; i++) { roll -= pool[i].spd; if (roll <= 0) { pick = i; break; } }
    queue.push(pool[pick].key);
    pool.splice(pick, 1);
  }
  return queue;
}
/* Ataque de um aliado no chefão. action: 'basic' | 'special'. */
function allyAttack(battle, fighter, action) {
  if (battle.over || fighter.fallen) return { ok: false, error: 'Lutador indisponível.' };
  const stats = fighterStats(fighter);
  const form = DIGI_BY_ID[fighterFormId(fighter)];
  let kind = 'fis', mult = 1.00, skillName = 'Ataque Básico', cost = 0;
  if (action === 'special') {
    const skill = form.skill;
    cost = skillSpCost(skill, fighter.maxSp);
    if (fighter.sp < cost) return { ok: false, error: 'SP insuficiente para ' + skill.name + ' (custa ' + cost + ').' };
    kind = skill.kind; mult = skillMult(skill.power); skillName = skill.name;
  }
  if (cost) fighter.sp -= cost;
  const dmg = battleDamage(stats, form.attr, kind, mult, battle.boss.stats, battle.boss.attr, 1);
  battle.boss.hp = Math.max(0, battle.boss.hp - dmg);
  if (battle.boss.hp <= 0) battle.boss.fallen = true;
  return { ok: true, kind: action, skillName: skillName, dmg: dmg, targetFallen: battle.boss.fallen };
}
/* Ação do chefão: alterna básico/especial a cada ação dele; o especial só
   sai se houver SP (o chefão nunca recupera SP). Alvo aleatório vivo. */
function bossAttack(battle, rng) {
  if (battle.over || battle.boss.fallen) return { ok: false, error: 'Chefão indisponível.' };
  const alive = battle.fighters.filter(f => !f.fallen);
  if (!alive.length) return { ok: false, error: 'Sem alvos vivos.' };
  const target = alive[Math.floor((rng || Math.random)() * alive.length)];
  const skill = battle.bossDef.skill;
  let useSpecial = battle.boss.nextSpecial;
  if (useSpecial && battle.boss.sp < skill.spCost) useSpecial = false;
  battle.boss.nextSpecial = !battle.boss.nextSpecial;
  let dmg, heal = 0, skillName = 'Ataque Básico';
  if (useSpecial) {
    battle.boss.sp -= skill.spCost;
    skillName = skill.name;
    const targetForm = DIGI_BY_ID[fighterFormId(target)];
    const extra = HOLY_TYPES[targetForm.type] ? skill.antiHoly : 1;
    dmg = battleDamage(battle.boss.stats, battle.boss.attr, skill.kind, skill.mult, fighterStats(target), targetForm.attr, extra);
    heal = Math.floor(dmg * skill.healPct);
  } else {
    const targetForm = DIGI_BY_ID[fighterFormId(target)];
    dmg = battleDamage(battle.boss.stats, battle.boss.attr, 'fis', 1.00, fighterStats(target), targetForm.attr, 1);
  }
  target.hp = Math.max(0, target.hp - dmg);
  if (target.hp <= 0) target.fallen = true;
  if (heal) battle.boss.hp = Math.min(battle.boss.maxHp, battle.boss.hp + heal);
  return { ok: true, kind: useSpecial ? 'special' : 'basic', skillName: skillName, dmg: dmg, heal: heal, target: target, targetFallen: target.fallen };
}
/* Usar item de batalha: consome a ação do lutador, vale em qualquer aliado
   vivo, não revive e não passa do máximo. O item gasto não volta nem se a
   batalha for perdida ou abandonada. */
function allyUseBattleItem(st, battle, fighter, itemId, target) {
  if (battle.over || fighter.fallen) return { ok: false, error: 'Lutador indisponível.' };
  const item = BATTLE_ITEMS[itemId];
  if (!item) return { ok: false, error: 'Item inválido.' };
  if ((st.battleItems[itemId] || 0) <= 0) return { ok: false, error: 'Sem ' + item.name + ' no estoque.' };
  if (!target || target.fallen) return { ok: false, error: 'Escolha um aliado vivo.' };
  st.battleItems[itemId]--;
  let applied = 0;
  if (item.stat === 'hp') { applied = Math.min(item.amount, target.maxHp - target.hp); target.hp += applied; }
  else { applied = Math.min(item.amount, target.maxSp - target.sp); target.sp += applied; }
  return { ok: true, item: item, applied: applied, target: target };
}
/* Evolução temporária na Batalha: 1 por batalha (equipe toda), no turno do
   lutador (consome a ação), custo de 10 de Energia cobrado na hora do membro
   real (equipe ou Banco), exige Energia > 15. HP/SP máximos viram os da
   forma evoluída, mas os valores atuais NÃO mudam. Tudo reverte no fim. */
function battleTempEvolve(st, battle, fighter, targetId) {
  if (battle.over || fighter.fallen) return { ok: false, error: 'Lutador indisponível.' };
  if (battle.evoUsed) return { ok: false, error: 'A evolução temporária já foi usada nesta batalha.' };
  if (fighter.evolvedTo) return { ok: false, error: 'Este lutador já evoluiu.' };
  const m = fighter.member;
  const options = EVOLVE[fighterFormId(fighter)] || [];
  if (!options.length) return { ok: false, error: 'Este Digimon está no estágio máximo (Mega).' };
  if (options.indexOf(targetId) === -1) return { ok: false, error: 'Evolução inválida.' };
  if (m.energy <= 15) return { ok: false, error: 'Só evolui com mais de 15 de Energia (atual: ' + Math.floor(m.energy) + ').' };
  m.energy -= 10;
  const level = memberLevel(m);
  const fa = finalAttrs(targetId, level, m.inherited);
  fighter.evolvedTo = targetId;
  fighter.evolvedStats = fa.final;
  fighter.maxHp = fa.final.hp;
  fighter.maxSp = fa.final.sp;
  battle.evoUsed = true;
  return { ok: true, fighter: fighter };
}
/* Recompensas da vitória sobre um chefão. Primeira vitória: libera o Bebê I
   da linha, +1 EXP 1000, +10 comidas, +10 brinquedos, +2 de cada item de
   batalha e +500 EXP por lutador. Repetições: +1 EXP 100, +5 comidas,
   +2 brinquedos, +1 de cada item de batalha e +100 EXP por lutador. */
function applyBossVictory(st, battle, rng) {
  const first = !st.bossDefeated[battle.bossId];
  const expEach = first ? 500 : 100;
  battle.fighters.forEach(f => { addExpMember(f.member, expEach); });
  const foods = randomItemsN(FOOD_ORDER, first ? 10 : 5, rng);
  const toys = randomItemsN(Object.keys(TOYS), first ? 10 : 2, rng);
  Object.keys(foods).forEach(f => { st.inventory[f] = (st.inventory[f] || 0) + foods[f]; });
  Object.keys(toys).forEach(t => { st.toys[t] = (st.toys[t] || 0) + toys[t]; });
  const expItem = first ? 'exp1000' : 'exp100';
  st.expItems[expItem] = (st.expItems[expItem] || 0) + 1;
  const battleItems = first ? 2 : 1;
  st.battleItems.hp = (st.battleItems.hp || 0) + battleItems;
  st.battleItems.sp = (st.battleItems.sp || 0) + battleItems;
  let unlocked = null;
  if (first) {
    st.bossDefeated[battle.bossId] = true;
    if (battle.bossDef.unlocks === 'kuramon') { st.kuramonUnlocked = true; unlocked = 'kuramon'; }
  }
  return { first: first, expEach: expEach, foods: foods, toys: toys, expItem: expItem, battleItems: battleItems, unlocked: unlocked };
}
/* Penalidade da derrota: Energia, Fome e Carinho dos lutadores caem para o
   TETO de 30 (quem está abaixo fica como está; nunca levanta). Ninguém morre. */
function applyBossDefeat(st, battle) {
  battle.fighters.forEach(f => {
    const m = f.member;
    if (m.energy > 30) m.energy = 30;
    if (m.hunger > 30) m.hunger = 30;
    if (m.affection > 30) m.affection = 30;
    settleMember(m);
  });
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
/* Espelhamento das arenas: o atacante fica virado para a direita e o alvo
   para a esquerda; sprites nativamente virados para a esquerda têm o
   tratamento invertido. Retorna true se o <img> deve ser espelhado. */
function arenaFlip(id, facing) {
  const native = NATIVE_LEFT_FACING[id] ? 'left' : 'right';
  return native !== facing;
}
function flipStyle(id, facing) {
  return arenaFlip(id, facing) ? ' style="transform:scaleX(-1)"' : '';
}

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
function openBankFromMenu() { closeMenu(); showBank(); }
function openBossFromMenu() { closeMenu(); showBossScreen(); }

/* ---------------- Telas: escolha de inicial (por slot), principal -------- */
function renderStarter() {
  const adding = !!(S && (S.team.some(m => m) || (S.bank && S.bank.length)));
  el('starter-title').textContent = adding
    ? 'Escolha um Digimon para o slot ' + (pendingSlot + 1) + '!'
    : 'Escolha o seu Digimon!';
  el('starter-hint').textContent = adding
    ? 'Selecione um Digimon Bebê I para entrar na equipe. O estoque e a coleção são mantidos.'
    : 'Selecione um Digimon Bebê I para começar a sua jornada.';
  el('starter-cancel').classList.toggle('hidden', !adding);
  const cards = startersFor(S).map(id => {
    const d = DIGI_BY_ID[id];
    return '<div class="starter-card" onclick="chooseStarter(\'' + id + '\')">' +
      '<div class="pedestal-wrap"><div class="pedestal"></div><img loading="lazy" src="' + gifFor(id) + '" alt="' + esc(d.name) + '"></div>' +
      '<div class="name">' + esc(d.name) + '</div>' +
      '<div class="stats">HP ' + d.hp + ' · ATK ' + d.atk + '</div>' +
      '<div class="stats">Bebê I · Nº ' + String(d.num).padStart(3, '0') + '</div>' +
      '</div>';
  }).join('');
  const lockedKuramon = !(S && S.kuramonUnlocked)
    ? '<div class="starter-card locked-starter">' +
      '<div class="pedestal-wrap"><div class="pedestal"></div><img loading="lazy" src="' + gifFor('kuramon') + '" alt=""></div>' +
      '<div class="name">???</div>' +
      '<div class="stats">Bloqueado</div>' +
      '<div class="stats">Vença o chefão Devimon na Batalha para liberar</div>' +
      '</div>'
    : '';
  el('starter-grid').innerHTML = cards + lockedKuramon;
}
function showStarterForSlot(slot) {
  pendingSlot = slot;
  closeMenu();
  renderStarter();
  showScreen('screen-starter');
}
function cancelStarter() { showMain(); }
function chooseStarter(id) {
  if (!S || (!S.team.some(m => m) && !(S.bank && S.bank.length))) {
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
      '<img loading="lazy" src="' + gifFor(m.digimonId) + '" alt="' + esc(d.name) + '">' +
      '<span class="slot-name">' + esc(d.name) + (i === S.selected ? ' ★' : '') + '</span>' +
      '<span class="slot-sub">' + (m.dead ? 'Morreu — toque p/ substituir' : STAGES[d.stage] + ' · Nv. ' + memberLevel(m)) + '</span>' +
      '</button>';
  }).join('');
}
/* Toque num slot: membro vivo abre o menu Selecionar / Trocar / Guardar;
   slot vazio ou de membro morto oferece pegar do Banco ou um novo Bebê I. */
function tapSlot(i) {
  if (!slotUnlocked(S, i)) {
    showMsg(i === 2 ? 'Abre com um Adulto na equipe.' : 'Abre com um Criança na equipe.');
    return;
  }
  const m = S.team[i];
  if (!m || m.dead) { openSlotFillMenu(i); return; }
  const d = DIGI_BY_ID[m.digimonId];
  openModal('<h3>' + esc(d.name) + ' — Slot ' + (i + 1) + '</h3>' +
    '<div style="text-align:center"><img src="' + gifFor(m.digimonId) + '" style="width:96px;height:96px;object-fit:contain;image-rendering:pixelated" alt="' + esc(d.name) + '"></div>' +
    '<div class="opt-list">' +
    '<button class="opt-item" onclick="slotSelect(' + i + ')"><span><span class="opt-name">Selecionar</span><br><span class="opt-desc">Tornar este o Digimon principal</span></span></button>' +
    '<button class="opt-item" onclick="slotSwapOpen(' + i + ')"><span><span class="opt-name">Trocar</span><br><span class="opt-desc">Trocar de lugar com um Digimon do Banco</span></span></button>' +
    '<button class="opt-item" onclick="slotStore(' + i + ')"><span><span class="opt-name">Guardar</span><br><span class="opt-desc">Guardar no Banco de Digimons (' + S.bank.length + '/5)</span></span></button>' +
    '</div>');
}
function slotSelect(i) {
  closeModal();
  S.selected = i;
  save();
  renderMain();
}
function slotStore(i) {
  const res = bankStore(S, i);
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  save();
  renderMain();
}
function slotSwapOpen(i) {
  closeModal();
  showBank({ mode: 'swap', slot: i });
}
function openSlotFillMenu(i) {
  pendingSlot = i;
  const bankRows = S.bank.map((b, bi) => {
    const bd = DIGI_BY_ID[b.digimonId];
    return '<button class="opt-item" onclick="slotTakeFromBank(' + bi + ')">' +
      '<img loading="lazy" src="' + gifFor(b.digimonId) + '" alt="' + esc(bd.name) + '">' +
      '<span><span class="opt-name">' + esc(bd.name) + '</span><br><span class="opt-desc">' + STAGES[bd.stage] + ' · Nv. ' + memberLevel(b) + ' · está no Banco</span></span></button>';
  }).join('');
  openModal('<h3>Slot ' + (i + 1) + '</h3><div class="opt-list">' +
    (bankRows || '') +
    '<button class="opt-item" onclick="slotNewStarter()"><span><span class="opt-name">Novo Digimon</span><br><span class="opt-desc">Começar um Bebê I novo neste slot</span></span></button>' +
    '</div>');
}
function slotTakeFromBank(bi) {
  const res = bankTake(S, bi, pendingSlot);
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMain(); return; }
  save();
  renderMain();
}
function slotNewStarter() {
  closeModal();
  showStarterForSlot(pendingSlot);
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
    el('pet-img').src = '';
    el('pet-img').alt = '';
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
  const teamEmpty = !S.team.some(x => x);
  const locked = !hasAlive || S.sleeping || recovery;
  el('btn-train').disabled = !canTrain(S).ok;
  el('btn-feed').disabled = locked || teamEmpty;
  el('btn-sleep').disabled = !hasAlive || recovery;
  el('btn-sleep').textContent = S.sleeping ? 'Acordar' : 'Dormir';
  el('btn-play').disabled = !hasAlive || S.sleeping || teamEmpty;
  el('btn-history').disabled = locked || teamEmpty;
  el('btn-dedigivolve').disabled = locked || !m || !PREV[m.digimonId];
  el('btn-status').disabled = locked || teamEmpty;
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

/* ---------------- Banco de Digimons (tela) ---------------- */
let bankCtx = null; // { mode:'view'|'swap', slot } ao abrir pelo menu de slot
function showBank(ctx) {
  bankCtx = ctx || { mode: 'view' };
  renderBank();
  showScreen('screen-bank');
}
function renderBank() {
  const swapMode = bankCtx && bankCtx.mode === 'swap';
  el('bank-title').textContent = swapMode ? 'Trocar — escolha quem sai do Banco' : 'Banco de Digimons';
  el('bank-hint').textContent = swapMode
    ? 'Toque em um Digimon guardado para trocar de lugar com o do slot ' + (bankCtx.slot + 1) + '.'
    : 'Digimon guardados ficam congelados: sem fome, sono, carinho ou EXP. Toque em um para ver o Status.';
  el('bank-count').textContent = S.bank.length + '/5';
  let html = '';
  for (let i = 0; i < BANK_MAX; i++) {
    const b = S.bank[i];
    if (!b) {
      html += '<div class="bank-slot empty"><span class="slot-plus">+</span><span class="slot-name">Espaço ' + (i + 1) + ' vazio</span></div>';
    } else {
      const bd = DIGI_BY_ID[b.digimonId];
      html += '<button class="bank-slot" onclick="tapBankSlot(' + i + ')">' +
        '<img loading="lazy" src="' + gifFor(b.digimonId) + '" alt="' + esc(bd.name) + '">' +
        '<span class="slot-name">' + esc(bd.name) + '</span>' +
        '<span class="slot-sub">' + STAGES[bd.stage] + ' · Nv. ' + memberLevel(b) + '</span></button>';
    }
  }
  el('bank-grid').innerHTML = html;
}
function tapBankSlot(i) {
  if (bankCtx && bankCtx.mode === 'swap') {
    const res = bankSwap(S, bankCtx.slot, i);
    if (!res.ok) { showBank(); showMsg(res.error); return; }
    save();
    showMain();
    return;
  }
  const b = S.bank[i];
  if (!b) return;
  openModal(statusHtmlFor(b, DIGI_BY_ID[b.digimonId]) + '<p style="text-align:center;font-size:15px">Guardado no Banco (congelado).</p>');
}

/* ---------------- Coleção e histórico ---------------- */
function renderDex() {
  const sorted = DIGIMON.slice().sort((a, b) => a.num - b.num);
  el('dex-count').textContent = S.discovered.length + '/45';
  el('dex-grid').innerHTML = sorted.map(d => {
    const found = S.discovered.indexOf(d.id) !== -1;
    return '<div class="dex-tile' + (found ? '' : ' undiscovered') + '" onclick="openDexDetails(\'' + d.id + '\')">' +
      '<div class="' + (found ? '' : 'silhouette') + '"><img loading="lazy" src="' + gifFor(d.id) + '" alt="' + (found ? esc(d.name) : '') + '"></div>' +
      '<div class="num">Nº ' + String(d.num).padStart(3, '0') + '</div>' +
      '<div class="name">' + (found ? esc(d.name) : '???') + '</div>' +
      '</div>';
  }).join('');
}
function showDex() { renderDex(); showScreen('screen-dex'); }

function statsTableHtml(fa, inherited) {
  return '<table class="status-table"><tr><th>Atributo</th><th>Base</th><th>Cresc.</th><th>Herdado</th><th>Final</th></tr>' +
    ATTRS.map(a => '<tr><td>' + ATTR_LABEL[a] + '</td><td>' + fa.base[a] + '</td><td>+' + fa.growth[a] + '</td><td>+' + (inherited[a] || 0) + '</td><td><b>' + fa.final[a] + '</b></td></tr>').join('') + '</table>';
}
function statusHtmlFor(m, d) {
  const level = memberLevel(m);
  const nextExp = nextLevelExp(d.stage, level);
  const fa = finalAttrs(m.digimonId, level, m.inherited);
  return '<h3>Status — ' + esc(d.name) + '</h3>' +
    '<div style="text-align:center"><div class="pedestal-wrap"><div class="pedestal"></div><img src="' + gifFor(m.digimonId) + '" style="width:110px;height:110px;object-fit:contain;image-rendering:pixelated" alt="' + esc(d.name) + '"></div></div>' +
    '<div class="status-lines">' +
    '<p><b>Nível:</b> ' + level + ' (' + STAGES[d.stage] + ')</p>' +
    '<p><b>EXP de progressão:</b> ' + m.expProg + (nextExp ? ' / ' + nextExp + ' (próximo nível)' : ' (nível máximo)') + '</p>' +
    '<p><b>EXP histórica:</b> ' + m.expHist + '</p>' +
    '</div>' + statsTableHtml(fa, m.inherited) +
    '<div class="status-total">TOTAL <span>' + totalOf(fa.final) + '</span></div>';
}
function openDexDetails(id) {
  const d = DIGI_BY_ID[id];
  const found = S.discovered.indexOf(id) !== -1;
  if (!found) {
    openModal('<h3>???</h3>' +
      '<div style="text-align:center"><img loading="lazy" src="' + gifFor(id) + '" style="width:120px;height:120px;object-fit:contain;image-rendering:pixelated;filter:brightness(0)" alt=""></div>' +
      '<p style="text-align:center">Você ainda não descobriu este Digimon.</p>' +
      '<p style="text-align:center">Nº ' + String(d.num).padStart(3, '0') + '</p>');
    return;
  }
  const m = selMember(S);
  let statsHtml = '';
  if (m && !m.dead && m.digimonId === id) {
    const level = memberLevel(m);
    const fa = finalAttrs(id, level, m.inherited);
    statsHtml = '<p style="text-align:center"><b>Atributos atuais</b> (Nv. ' + level + ')</p>' + statsTableHtml(fa, m.inherited);
  } else {
    statsHtml = '<p style="text-align:center"><b>Atributos base Lv.1</b></p><table class="status-table"><tr>' + ATTRS.map(a => '<th>' + ATTR_LABEL[a] + '</th>').join('') + '</tr><tr>' + ATTRS.map(a => '<td>' + d[a] + '</td>').join('') + '</tr></table>';
  }
  openModal('<h3>' + esc(d.name) + '</h3>' +
    '<div style="text-align:center"><div class="pedestal-wrap"><div class="pedestal"></div><img loading="lazy" src="' + gifFor(id) + '" style="width:120px;height:120px;object-fit:contain;image-rendering:pixelated" alt="' + esc(d.name) + '"></div></div>' +
    '<p><b>Estágio:</b> ' + STAGES[d.stage] + ' &nbsp;·&nbsp; <b>Nº:</b> ' + String(d.num).padStart(3, '0') + '</p>' +
    '<p><b>Atributo:</b> ' + esc(d.attr) + ' &nbsp;·&nbsp; <b>Tipo:</b> ' + esc(d.type) + '</p>' +
    '<p><b>Personalidade:</b> ' + esc(d.pers) + ' &nbsp;·&nbsp; <b>Montaria:</b> ' + (d.ride ? 'Sim' : 'Não') + '</p>' +
    '<p><b>Habilidade:</b> ' + esc(d.skill.name) + '</p>' + statsHtml);
}

function renderHistory() {
  const m = selMember(S);
  const history = m ? m.history.slice().reverse() : []; // mais recente primeiro
  el('history-hint').textContent = m
    ? 'Histórico de ' + DIGI_BY_ID[m.digimonId].name + ' — da forma atual até o Bebê I.'
    : 'Da forma atual até o Bebê I.';
  el('history-list').innerHTML = history.map((h, i) => {
    const d = DIGI_BY_ID[h.digimonId];
    const kind = h.kind === 'start' ? 'Começou a jornada' : (h.kind === 'evolve' ? 'Digievoluiu' : 'De-digievoluiu');
    const current = i === 0;
    const levelLine = (h.kind !== 'start' && typeof h.level === 'number')
      ? '<div class="level-line">' + (h.kind === 'evolve' ? 'Evoluiu' : 'De-digievoluiu') + ' no Nv. ' + h.level + '</div>'
      : '';
    return '<div class="hist-item' + (current ? ' current' : '') + '">' +
      '<img loading="lazy" src="' + gifFor(h.digimonId) + '" alt="' + esc(d.name) + '">' +
      '<div class="name">' + esc(d.name) + (current ? ' ★' : '') + '</div>' +
      '<div class="kind">' + kind + ' · ' + STAGES[d.stage] + '</div>' + levelLine +
      '</div>' + (i === history.length - 1 ? '' : '<div class="hist-arrow">↓</div>');
  }).join('');
}
function showHistory() { renderHistory(); showScreen('screen-history'); }

/* ---------------- Modais: Status, Itens, Brincar ---------------- */
function statusTotal(m) {
  const fa = finalAttrs(m.digimonId, memberLevel(m), m.inherited);
  return totalOf(fa.final);
}
function openStatusModal() {
  const m = selMember(S);
  if (!m) return;
  openModal(statusHtmlFor(m, DIGI_BY_ID[m.digimonId]) +
    '<p style="margin-top:8px;font-size:15px">O TOTAL é a soma dos 7 atributos finais (incluindo DEF) — o mesmo TOTAL da carta de personagem no mini jogo. O crescimento vem do nível atual; o bônus herdado vem das digievoluções anteriores.</p>');
}
/* Modal ITENS: lista com rolagem interna (título e X fixos). Comidas, Água,
   itens de EXP (usáveis aqui) e, no fim, os itens de batalha só como
   consulta (usáveis apenas nas batalhas de chefão). */
function openItemsModal() {
  const m = selMember(S);
  if (!m) return;
  const now = Date.now();
  const waterReady = now >= m.waterReadyAt;
  const waterLabel = waterReady ? '∞' : fmtTime(m.waterReadyAt - now);
  const foodRows = FOOD_ORDER.map(fid => {
    const f = FOODS[fid];
    const qty = S.inventory[fid] || 0;
    return '<button class="opt-item" onclick="feedFood(\'' + fid + '\')" ' + (qty <= 0 ? 'disabled' : '') + '>' +
      '<img loading="lazy" src="' + f.img + '" alt="' + f.name + '">' +
      '<span><span class="opt-name">' + f.name + '</span><br><span class="opt-desc">O efeito depende da preferência do Digimon</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  const expRows = EXP_ITEM_ORDER.map(iid => {
    const it = EXP_ITEMS[iid];
    const qty = S.expItems[iid] || 0;
    return '<button class="opt-item" onclick="useExpItemUI(\'' + iid + '\')" ' + (qty <= 0 ? 'disabled' : '') + '>' +
      '<img loading="lazy" src="' + it.img + '" alt="' + it.name + '">' +
      '<span><span class="opt-name">' + it.name + '</span><br><span class="opt-desc">+' + it.exp + ' EXP para o Digimon selecionado</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  const battleRows = Object.keys(BATTLE_ITEMS).map(bid => {
    const it = BATTLE_ITEMS[bid];
    const qty = S.battleItems[bid] || 0;
    return '<button class="opt-item" onclick="battleItemInfo()">' +
      '<img loading="lazy" src="' + it.img + '" alt="' + it.name + '">' +
      '<span><span class="opt-name">' + it.name + '</span><br><span class="opt-desc">Só pode ser usado nas batalhas de chefão</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  openModal('<h3>ITENS — ' + esc(DIGI_BY_ID[m.digimonId].name) + '</h3><div class="opt-list itens-scroll">' + foodRows +
    '<button class="opt-item" onclick="drinkWater()">' +
    '<img loading="lazy" src="assets/agua.png" alt="Água">' +
    '<span><span class="opt-name">Água</span><br><span class="opt-desc">+2 Fome · grátis · 1x a cada 30 min</span></span>' +
    '<span class="opt-qty" id="water-cd">' + waterLabel + '</span></button>' +
    expRows + battleRows +
    '</div>');
}
function openFeedModal() { openItemsModal(); } // compat
function battleItemInfo() {
  showMsg('Este item só pode ser usado nas batalhas de chefão (modo Batalha).');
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
function useExpItemUI(iid) {
  applyTimePassage(S, Date.now());
  const res = doUseExpItem(S, iid);
  closeModal();
  if (!res.ok) { save(); showMsg(res.error); renderMain(); return; }
  save();
  say('+' + res.exp + ' EXP! Subindo de nível...', true);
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
      '<img loading="lazy" src="' + t.img + '" alt="' + t.name + '">' +
      '<span><span class="opt-name">' + t.name + '</span><br><span class="opt-desc">+' + t.carinho + ' Carinho · +' + t.exp + ' EXP · −5 Energia</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  openModal('<h3>Brincar com ' + esc(DIGI_BY_ID[m.digimonId].name) + '</h3><div class="opt-list">' + rows +
    '<button class="opt-item" onclick="useCaressUI()" ' + (!m.recovery || !caressReady ? 'disabled' : '') + '>' +
    '<img loading="lazy" src="' + gifFor(m.digimonId) + '" alt="Carinho">' +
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
      '<img loading="lazy" src="' + gifFor(id) + '" alt="' + esc(d.name) + '">' +
      '<div class="name">' + esc(d.name) + '</div><div>' + STAGES[d.stage] + '</div></button>';
  }).join('');
  openModal('<h3>DIGIEVOLUIR?</h3>' +
    '<div class="evo-scroll">' +
    '<div class="evo-preview"><img src="' + gifFor(m.digimonId) + '" alt="' + esc(cur.name) + '"> ' + esc(cur.name) + ' → ?</div>' +
    '<p style="text-align:center">Escolha a próxima forma:</p>' +
    '<div class="evo-choices">' + choices + '</div>' +
    '<div class="transfer-list"><b>Bônus transferido:</b><br>' + (bonusLines || 'Nenhum bônus neste nível (a digievolução no Nv. 5 não transfere bônus).') + '</div>' +
    '<p style="text-align:center">A nova forma começa no <b>Nv. 0</b> — a EXP de progressão é zerada (a EXP histórica e os bônus são preservados).</p>' +
    '</div>' +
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

/* ---------------- Arena de batalha (modal de animação) ----------------
   Mostra os dois Digimon frente a frente: o da esquerda virado para a
   direita e o da direita virado para a esquerda (sprites nativamente
   virados para a esquerda têm o espelhamento invertido). O atacante avança
   e acerta; quem cai mostra "Caiu!". Toque pula a animação; movimento
   reduzido resolve na hora, sem modal. Retorna uma Promise. */
let arenaResolve = null;
let arenaTimer = null;
function arenaReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function finishArena() {
  if (arenaTimer) { clearTimeout(arenaTimer); arenaTimer = null; }
  const ov = el('arena-overlay');
  if (ov) ov.classList.add('hidden');
  if (arenaResolve) { const r = arenaResolve; arenaResolve = null; r(); }
}
function showArena(opts) {
  // opts: { leftId, leftName, rightId, rightName, attacker:'left'|'right'|'both'|'none',
  //         fallen:'left'|'right'|null, bigRight, healRight, text }
  return new Promise(resolve => {
    if (arenaReducedMotion() || !el('arena-overlay')) { resolve(); return; }
    arenaResolve = resolve;
    const big = opts.bigRight ? ' big' : '';
    const leftCls = (opts.attacker === 'left' || opts.attacker === 'both') ? ' lunge-r' : (opts.attacker === 'right' ? ' shake' : '');
    const rightCls = (opts.attacker === 'right' || opts.attacker === 'both') ? ' lunge-l' : (opts.attacker === 'left' ? ' shake' : '');
    el('arena-content').innerHTML =
      '<div class="arena-side' + leftCls + '" id="arena-left">' +
        '<img class="arena-img' + (opts.fallen === 'left' ? ' arena-fallen' : '') + '" src="' + gifFor(opts.leftId) + '" alt="' + esc(opts.leftName) + '"' + flipStyle(opts.leftId, 'right') + '>' +
        '<div class="arena-name">' + esc(opts.leftName) + '</div>' +
        (opts.fallen === 'left' ? '<div class="arena-fell">Caiu!</div>' : '') +
      '</div>' +
      '<div class="arena-vs">' + (opts.text || 'VS') + '</div>' +
      '<div class="arena-side' + rightCls + '" id="arena-right">' +
        '<img class="arena-img' + big + (opts.fallen === 'right' ? ' arena-fallen' : '') + (opts.healRight ? ' arena-heal' : '') + '" src="' + gifFor(opts.rightId) + '" alt="' + esc(opts.rightName) + '"' + flipStyle(opts.rightId, 'left') + '>' +
        '<div class="arena-name">' + esc(opts.rightName) + '</div>' +
        (opts.fallen === 'right' ? '<div class="arena-fell">Caiu!</div>' : '') +
      '</div>' +
      '<div class="arena-skip">Toque para pular</div>';
    el('arena-overlay').classList.remove('hidden');
    arenaTimer = setTimeout(finishArena, 1700);
  });
}
/* Animação breve de cura (item de recuperação) ou de evolução temporária. */
function showGlowModal(id, name, text, ms) {
  return new Promise(resolve => {
    if (arenaReducedMotion() || !el('arena-overlay')) { resolve(); return; }
    arenaResolve = resolve;
    el('arena-content').innerHTML =
      '<div class="arena-side">' +
        '<img class="arena-img arena-heal" src="' + gifFor(id) + '" alt="' + esc(name) + '">' +
        '<div class="arena-name">' + esc(name) + '</div>' +
      '</div>' +
      '<div class="arena-vs">' + esc(text) + '</div>' +
      '<div class="arena-skip">Toque para pular</div>';
    el('arena-overlay').classList.remove('hidden');
    arenaTimer = setTimeout(finishArena, ms || 1100);
  });
}

/* ---------------- Mini jogo: interface ---------------- */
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
    '<span><span class="opt-name">Modo Clássico</span><br><span class="opt-desc">3 cartas sorteadas entre os 45 Digimon, com os atributos base Lv.1. Vitória: principal +40 EXP, demais membros +20 EXP.</span></span></button>' +
    '<button class="opt-item" onclick="startMatchUI(\'character\')">' +
    '<img src="' + principalImg + '" alt="Carta de Personagem">' +
    '<span><span class="opt-name">Jogar Carta de Personagem</span><br><span class="opt-desc">Os membros elegíveis da equipe entram na mão com os atributos atuais. Vitória: principal +90 EXP, demais membros +70 EXP.</span></span></button>' +
    '</div>');
}
function openMinigameInfo() {
  openModal('<h3>Regras do Card Battle</h3><div class="rules-scroll">' +
    '<p><b>Objetivo:</b> partida em melhor de 3 rodadas. Em cada rodada você escolhe uma carta e clica em Jogar; o adversário joga uma carta aleatória. Vence a rodada quem tiver o maior <b>TOTAL</b>; empate não pontua.</p>' +
    '<p><b>TOTAL</b> = soma dos 7 atributos (HP + SP + ATK + DEF + INT + SPI + SPD). A DEF entra na soma, mas não é exibida na carta.</p>' +
    '<p><b>Modo Clássico:</b> 3 cartas sorteadas para cada lado entre os 45 Digimon, com os atributos base Lv.1.</p>' +
    '<p><b>Carta de Personagem:</b> os membros elegíveis da equipe entram na mão com os atributos reais (base + crescimento + herdado, foto do início da partida), emoldurados em dourado com a faixa "Nv. X"; a mão é completada com cartas aleatórias e o adversário não repete as espécies da sua mão.</p>' +
    '<p><b>Vantagem de atributo:</b> Vacina &gt; Vírus &gt; Dados &gt; Vacina (Livre e Sem dados são neutros). Com vantagem e TOTAL maior, vence normalmente; TOTALs iguais empatam; com vantagem e TOTAL menor, há chance de virada: 60% (mesmo estágio ou abaixo), 50% (+1), 40% (+2), 30% (+3), 20% (+4), 10% (+5 estágios de diferença).</p>' +
    '<p><b>Evolução temporária (só Carta de Personagem):</b> 1 por partida, em qualquer nível, pelo botão dourado na carta de personagem selecionada. Custa 10 de Energia do membro (cobrado na hora) e exige Energia maior que 15. Pabumon e Poyomon escolhem o ramo. A carta usa os atributos da forma evoluída até o fim da partida; a forma real do Digimon não muda e a forma temporária não marca descoberta. Mega não evolui.</p>' +
    '<p><b>Quem participa:</b> membros vivos com Energia e Fome acima de 10 e Carinho acima de 5, sem recuperação e com a equipe acordada. Bloqueados não participam e não pagam custos, mas ganham a EXP da vitória como todos os membros vivos.</p>' +
    '<p><b>Custos</b> (só participantes, ao fim da partida): −5 de Energia e −5 de Fome em qualquer resultado; na derrota, também −5 de Carinho. Desistir no meio não cobra nada. Se qualquer membro terminar baixo (Energia/Fome ≤ 10 ou Carinho ≤ 5), o jogo volta na hora para a tela principal, sem tela de resultado.</p>' +
    '<p><b>EXP da vitória:</b> Clássico — principal +40, demais membros vivos +20. Personagem — principal +90, demais +70. Derrota e empate não dão EXP nem itens.</p>' +
    '<p><b>Recompensas da vitória:</b> comidas (1: 50%, 2: 30%, 3: 20%) e brinquedos (0: 40%, 1: 40%, 2: 20%), tipos aleatórios. Só no modo Personagem, dois sorteios extras independentes (máx. 1 de cada por partida): item de EXP (40% EXP 20, 25% EXP 50, 10% EXP 100, 2% EXP 1000, 23% nada) e item de batalha (15% HP +200, 15% SP +50, 70% nada) para o estoque.</p>' +
    '<p>As cartas do adversário ficam viradas, mas o verso mostra a cor do estágio e o ícone/nome do atributo.</p>' +
    '</div>');
}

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
  const levelBand = card.isCharacter ? '<div class="card-level">Nv. ' + (card.level == null ? '?' : card.level) + '</div>' : '';
  const evoBadge = card.evolvedTo ? '<span class="evo-badge">Evoluído</span>' : '';
  const cls = 'mg-card' + (card.isCharacter ? ' character' : '') + (opts.selected ? ' selected' : '') + (opts.played ? ' played' : '');
  const click = opts.onclick ? ' onclick="' + opts.onclick + '"' : '';
  return '<div class="' + cls + '" style="background:' + stageColor(card.stageIdx) + '"' + click + '>' +
    advBadge + evoBadge +
    '<div class="card-name">' + esc(card.name) + '</div>' +
    '<div class="card-stage">' + STAGES[card.stageIdx] + '</div>' +
    '<img class="card-img" src="' + card.img + '" alt="' + esc(card.name) + '">' +
    '<div class="card-attr"><img src="' + ATTR_ICON[card.attr] + '" alt="' + esc(card.attr) + '"> ' + esc(card.attr) + '</div>' +
    levelBand +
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
  renderMgEvolveArea();
}
/* Botão Evoluir da carta de personagem selecionada (modo Personagem). Depois
   de usado, continua visível desabilitado, sem texto de explicação; com
   Energia baixa ou no Mega, o botão desabilitado mostra o motivo. */
function renderMgEvolveArea() {
  const area = el('mg-evolve-area');
  if (!area) return;
  if (!MG || MG.mode !== 'character' || MG.over || MG.selected < 0) { area.innerHTML = ''; return; }
  const card = MG.playerHand[MG.selected];
  if (!card || !card.isCharacter) { area.innerHTML = ''; return; }
  if (card.evolvedTo) {
    area.innerHTML = '<button class="btn btn-evolve" disabled>Evoluir (−10 Energia)</button>';
    return;
  }
  if (MG.evoUsed) {
    area.innerHTML = '<button class="btn btn-evolve" disabled>Evoluir (−10 Energia)</button>';
    return;
  }
  const options = EVOLVE[card.id] || [];
  if (!options.length) {
    area.innerHTML = '<button class="btn btn-evolve" disabled>Evoluir — estágio máximo (Mega)</button>';
    return;
  }
  const m = S.team[card.slot];
  if (!m || m.energy <= 15) {
    area.innerHTML = '<button class="btn btn-evolve" disabled>Evoluir — precisa de mais de 15 de Energia</button>';
    return;
  }
  area.innerHTML = '<button class="btn btn-evolve" onclick="mgTempEvolve()">Evoluir (−10 Energia)</button>';
}
function mgTempEvolve() {
  if (!MG || MG.selected < 0) return;
  const card = MG.playerHand[MG.selected];
  if (!card) return;
  const options = EVOLVE[card.id] || [];
  if (options.length > 1) {
    // Pabumon/Poyomon: escolher o ramo
    const choices = options.map(id => {
      const d = DIGI_BY_ID[id];
      return '<button class="evo-choice" onclick="mgTempEvolveTo(\'' + id + '\')">' +
        '<img loading="lazy" src="' + gifFor(id) + '" alt="' + esc(d.name) + '">' +
        '<div class="name">' + esc(d.name) + '</div><div>' + STAGES[d.stage] + '</div></button>';
    }).join('');
    openModal('<h3>Evoluir ' + esc(card.name) + ' para...</h3>' +
      '<div class="evo-choices">' + choices + '</div>' +
      '<div class="modal-btns"><button class="btn" onclick="closeModal()">Cancelar</button></div>');
    return;
  }
  mgTempEvolveTo(options[0]);
}
function mgTempEvolveTo(targetId) {
  if (!MG || MG.selected < 0) return;
  const card = MG.playerHand[MG.selected];
  const oldId = card.id;
  const res = tempEvolveCard(S, MG, card, targetId);
  closeModal();
  if (!res.ok) { showMsg(res.error); renderMinigame(); return; }
  save(); // a Energia cobrada fica salva na hora
  showGlowModal(targetId, card.name, 'EVOLUÇÃO!', 1800).then(() => { renderMinigame(); });
  renderMinigame();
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
  renderMinigame();
  // Animação de arena: o vencedor ataca (à esquerda, virado para a direita)
  // e o perdedor recebe (à direita, virado para a esquerda); no empate, os
  // dois se chocam no meio.
  let arenaOpts;
  if (res.winner === 'player') {
    arenaOpts = { leftId: cardP.id, leftName: cardP.name, rightId: cardO.id, rightName: cardO.name, attacker: 'left' };
  } else if (res.winner === 'opp') {
    arenaOpts = { leftId: cardO.id, leftName: cardO.name, rightId: cardP.id, rightName: cardP.name, attacker: 'left' };
  } else {
    arenaOpts = { leftId: cardP.id, leftName: cardP.name, rightId: cardO.id, rightName: cardO.name, attacker: 'both' };
  }
  showArena(arenaOpts).then(() => {
    const isLast = MG.round >= 3;
    const btnLabel = isLast ? 'Ver resultado' : 'Próxima rodada';
    openModal('<h3>Rodada ' + MG.round + ' de 3</h3>' +
      '<div class="round-cards">' + cardHtml(cardP, { advantage: adv === 'a' }) +
      '<div class="vs">VS</div>' + cardHtml(cardO, { advantage: adv === 'b' }) + '</div>' +
      '<p class="round-result-text">' + esc(res.text) + '</p>' +
      '<p style="text-align:center">Placar: Você ' + MG.scoreP + ' x ' + MG.scoreO + ' Adversário</p>' +
      '<div class="modal-btns"><button class="btn" onclick="nextRound()">' + btnLabel + '</button></div>');
  });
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
    const dropLines =
      (summary.expItemDrop ? '<div class="reward-line"><img src="' + EXP_ITEMS[summary.expItemDrop].img + '" alt="' + EXP_ITEMS[summary.expItemDrop].name + '"> +1 ' + EXP_ITEMS[summary.expItemDrop].name + '</div>' : '') +
      (summary.battleItemDrop ? '<div class="reward-line"><img src="' + BATTLE_ITEMS[summary.battleItemDrop].img + '" alt="' + BATTLE_ITEMS[summary.battleItemDrop].name + '"> +1 ' + BATTLE_ITEMS[summary.battleItemDrop].name + ' (item de batalha)</div>' : '');
    rewardHtml = '<div class="reward-list">' + expLines + foodLines + toyLines + dropLines + '</div>';
  }
  el('mg-area').classList.add('hidden');
  el('mg-evolve-area').innerHTML = '';
  const boxClass = summary.win ? 'win' : (summary.loss ? 'lose' : 'draw');
  const title = summary.win ? 'Vitória' : (summary.loss ? 'Derrota' : 'EMPATE');
  const deathNote = summary.diedNames.length
    ? '<p style="margin-top:10px;font-size:16px;color:#ff8a80"><b>' + esc(summary.diedNames.join(', ')) + ' morreu...</b> Toque no slot na tela principal para escolher um substituto.</p>' : '';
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

/* ---------------- Modo Batalha: interface ---------------- */
let BB = null; // estado da batalha (só em memória; recarregar abandona sem custo)
let FS = null; // seleção de lutadores { bossId, picks:Set }

function showBossScreen() { renderBossScreen(); showScreen('screen-boss'); }
function renderBossScreen() {
  const locked = !S.unlock3;
  el('boss-locked').classList.toggle('hidden', !locked);
  el('boss-list').classList.toggle('hidden', locked);
  el('boss-msg').textContent = '';
  if (!locked) {
    el('boss-list').innerHTML = BOSSES.map(b => {
      const d = DIGI_BY_ID[b.digimonId];
      const defeated = !!S.bossDefeated[b.id];
      return '<button class="boss-card" onclick="openFighterSelect(\'' + b.id + '\')">' +
        '<div class="pedestal-wrap"><div class="pedestal"></div><img src="' + gifFor(b.digimonId) + '" alt="' + esc(d.name) + '"></div>' +
        '<div class="boss-name">' + esc(d.name) + '</div>' +
        '<div class="boss-sub">' + STAGES[d.stage] + ' · ' + esc(d.attr) + '</div>' +
        (defeated ? '<span class="boss-defeated">Já vencido</span>' : '') +
        '</button>';
    }).join('') +
    '<div class="boss-card soon"><div class="boss-soon-mark">?</div><div class="boss-name">Em breve</div><div class="boss-sub">Um novo chefão está a caminho...</div></div>';
  }
}
function openBossRules() {
  openModal('<h3>Regras da Batalha</h3><div class="rules-scroll">' +
    '<p><b>Desbloqueio:</b> o modo abre quando os 3 espaços da equipe estão liberados. Não dá para lutar com a equipe dormindo.</p>' +
    '<p><b>Lutadores:</b> escolha exatamente 3 entre a equipe e o Banco. Quem está bloqueado (Energia ou Fome ≤ 10, Carinho ≤ 5), morto ou em espaço vazio não pode lutar. Lutador do Banco volta para o Banco no fim, com o resultado aplicado.</p>' +
    '<p><b>Turnos:</b> a cada rodada, a ordem é sorteada com peso de SPD entre os participantes vivos; cada um age 1 vez por rodada. HP e SP de batalha começam cheios (iguais aos atributos finais).</p>' +
    '<p><b>Ações do aliado:</b> Ataque Básico (físico, 1,00x, sem custo), Especial (a habilidade assinatura do Digimon, física ATK×DEF ou mágica INT×SPI, custando SP; multiplicador pela potência: ≤45 Fraca 1,25x, 46–69 Média 1,50x, 70–90 Forte 2,00x, 91+ Suprema 2,50x), Itens ou Digievoluir.</p>' +
    '<p><b>Dano:</b> físico = ATK × 100 ÷ (100 + DEF); mágico = INT × 100 ÷ (100 + SPI), arredondado para cima. Vantagem de atributo (Vacina &gt; Vírus &gt; Dados &gt; Vacina) dá +20% de dano; sem penalidade por desvantagem.</p>' +
    '<p><b>Digievolução temporária:</b> 1 por batalha (a equipe toda), no turno do lutador e consumindo a ação dele. Custa 10 de Energia (cobrado na hora) e exige Energia maior que 15. Os HP/SP máximos viram os da forma evoluída, mas os valores atuais não mudam; especial, atributo e SPD passam a ser os da forma nova. No fim da batalha tudo reverte e a forma temporária não marca descoberta.</p>' +
    '<p><b>Itens de batalha:</b> HP +200 e SP +50, usáveis só aqui. Usar consome a ação do lutador, vale em qualquer aliado vivo, não revive e não passa do máximo. Item gasto não volta, mesmo perdendo ou desistindo.</p>' +
    '<p><b>O chefão</b> alterna ataque básico e especial, mira num aliado vivo aleatório e nunca recupera SP; sem SP para o especial, usa o básico. O Death Claw do Devimon recupera HP igual a 30% do dano e causa +20% contra alvos Holy (anjos e fera sagrada).</p>' +
    '<p><b>Derrota:</b> ninguém morre. Energia, Fome e Carinho dos lutadores caem para o teto de 30 (quem já está abaixo fica como está). <b>Desistir</b> no meio não tem penalidade nem recompensa.</p>' +
    '<p><b>Primeira vitória sobre um chefão:</b> libera o Bebê I da linha dele como inicial (Devimon → Kuramon), +1 item EXP 1000, +10 comidas aleatórias, +10 brinquedos aleatórios, +2 itens HP +200, +2 itens SP +50 e +500 EXP para cada lutador.</p>' +
    '<p><b>Vitórias seguintes:</b> +1 item EXP 100, +5 comidas, +2 brinquedos, +1 item HP +200, +1 item SP +50 e +100 EXP para cada lutador.</p>' +
    '</div>');
}
function fighterCandidates() {
  const out = [];
  S.team.forEach((m, i) => out.push({ src: 'team', idx: i, member: m, label: 'Equipe · Slot ' + (i + 1) }));
  S.bank.forEach((m, i) => out.push({ src: 'bank', idx: i, member: m, label: 'Banco' }));
  return out;
}
function openFighterSelect(bossId) {
  if (S.sleeping) { el('boss-msg').textContent = 'A equipe está dormindo.'; return; }
  FS = { bossId: bossId, picks: new Set() };
  renderFighterSelect();
}
function renderFighterSelect() {
  const rows = fighterCandidates().map(c => {
    const key = c.src + ':' + c.idx;
    if (!c.member) {
      return '<div class="opt-item disabled-row"><span><span class="opt-name">' + c.label + '</span><br><span class="opt-desc">Espaço vazio</span></span></div>';
    }
    const d = DIGI_BY_ID[c.member.digimonId];
    const reason = blockReason(S, c.member);
    const sel = FS.picks.has(key);
    return '<button class="opt-item' + (sel ? ' selected-row' : '') + '" ' + (reason ? 'disabled' : '') + ' onclick="togglePick(\'' + key + '\')">' +
      '<img loading="lazy" src="' + gifFor(c.member.digimonId) + '" alt="' + esc(d.name) + '">' +
      '<span><span class="opt-name">' + esc(d.name) + '</span><br><span class="opt-desc">' + STAGES[d.stage] + ' · Nv. ' + memberLevel(c.member) + ' · ' + c.label + (reason ? ' · ' + reason : '') + '</span></span>' +
      (sel ? '<span class="opt-qty">✓</span>' : '') + '</button>';
  }).join('');
  openModal('<h3>Escolha os 3 lutadores</h3><div class="opt-list itens-scroll">' + rows + '</div>' +
    '<p style="text-align:center;font-size:16px">Selecionados: ' + FS.picks.size + '/3</p>' +
    '<div class="modal-btns"><button class="btn" onclick="closeModal()">Voltar</button>' +
    '<button class="btn btn-evolve" ' + (FS.picks.size === 3 ? '' : 'disabled') + ' onclick="confirmFighters()">Batalhar</button></div>');
}
function togglePick(key) {
  if (FS.picks.has(key)) FS.picks.delete(key);
  else { if (FS.picks.size >= 3) return; FS.picks.add(key); }
  renderFighterSelect();
}
function confirmFighters() {
  const picks = Array.from(FS.picks).map(k => {
    const parts = k.split(':');
    return { src: parts[0], idx: Number(parts[1]) };
  });
  const battle = buildBossBattle(S, FS.bossId, picks);
  closeModal();
  if (!battle.ok) { el('boss-msg').textContent = battle.error; return; }
  BB = battle;
  BB.animating = false;
  BB.log = ['A batalha contra ' + BB.bossDef.name + ' começou!', '— Rodada 1 —'];
  el('battle-result').classList.add('hidden');
  el('battle-result').innerHTML = '';
  el('battle-msg').textContent = '';
  showScreen('screen-battle');
  advanceBattle();
}
function battleBar(cur, max, cls) {
  const pct = Math.max(0, Math.min(100, max ? (cur / max) * 100 : 0));
  return '<div class="status-bar battle-bar"><div class="fill ' + cls + '" style="width:' + pct + '%"></div></div>';
}
function renderBattle() {
  if (!BB) return;
  const exitBtn = el('battle-exit-btn');
  if (exitBtn) exitBtn.classList.toggle('hidden', !BB.over);
  const quitBtn = el('battle-quit-btn');
  if (quitBtn) quitBtn.classList.toggle('hidden', !!BB.over);
  const bd = DIGI_BY_ID[BB.bossDef.digimonId];
  el('battle-boss-panel').innerHTML =
    '<div class="pedestal-wrap"><div class="pedestal"></div><img class="boss-img" src="' + gifFor(BB.bossDef.digimonId) + '" alt="' + esc(bd.name) + '"></div>' +
    '<div class="boss-info"><div class="boss-name">' + esc(bd.name) + ' <span class="boss-sub">' + STAGES[bd.stage] + ' · ' + esc(bd.attr) + '</span></div>' +
    battleBar(BB.boss.hp, BB.boss.maxHp, 'hp') +
    '<div class="battle-nums">HP <span class="num-orange">' + BB.boss.hp + ' / ' + BB.boss.maxHp + '</span></div></div>';
  el('battle-fighters').innerHTML = BB.fighters.map((f, i) => {
    const form = DIGI_BY_ID[fighterFormId(f)];
    const active = BB.current === i && !BB.over;
    return '<div class="fighter-panel' + (f.fallen ? ' fallen' : '') + (active ? ' active' : '') + '">' +
      '<img src="' + gifFor(fighterFormId(f)) + '" alt="' + esc(form.name) + '">' +
      '<div class="fighter-name">' + esc(form.name) + (f.evolvedTo ? ' <span class="evo-badge-static">Evoluído</span>' : '') + (f.fallen ? ' — Caiu!' : '') + '</div>' +
      battleBar(f.hp, f.maxHp, 'hp') + '<div class="battle-nums">HP <span class="num-orange">' + f.hp + '/' + f.maxHp + '</span></div>' +
      battleBar(f.sp, f.maxSp, 'sp') + '<div class="battle-nums">SP <span class="num-orange">' + f.sp + '/' + f.maxSp + '</span></div>' +
      '</div>';
  }).join('');
  renderBattleActions();
}
function renderBattleActions() {
  const area = el('battle-actions');
  if (!BB || BB.over) { area.innerHTML = ''; return; }
  const cur = BB.current;
  if (cur === 'boss' || cur == null || BB.animating) {
    area.innerHTML = '<p class="battle-turn">Turno do chefão...</p>';
    return;
  }
  const f = BB.fighters[cur];
  if (!f || f.fallen) { area.innerHTML = ''; return; }
  const form = DIGI_BY_ID[fighterFormId(f)];
  const skill = form.skill;
  const cost = skillSpCost(skill, f.maxSp);
  const canSpecial = f.sp >= cost;
  let evoBtn = '';
  if (BB.evoUsed || f.evolvedTo) {
    evoBtn = '<button class="btn btn-evolve" disabled>Digievoluir (−10 Energia)</button>';
  } else if (!(EVOLVE[fighterFormId(f)] || []).length) {
    evoBtn = '<button class="btn btn-evolve" disabled>Digievoluir — estágio máximo (Mega)</button>';
  } else if (f.member.energy <= 15) {
    evoBtn = '<button class="btn btn-evolve" disabled>Digievoluir — precisa de mais de 15 de Energia</button>';
  } else {
    evoBtn = '<button class="btn btn-evolve" onclick="battleEvolveOpen()">Digievoluir (−10 Energia)</button>';
  }
  area.innerHTML = '<p class="battle-turn">Turno de <b>' + esc(form.name) + '</b> — rodada ' + BB.round + '</p>' +
    '<div class="battle-btns">' +
    '<button class="btn btn-action" onclick="doAllyAction(\'basic\')">Ataque Básico</button>' +
    '<button class="btn btn-action" ' + (canSpecial ? '' : 'disabled') + ' onclick="doAllyAction(\'special\')">' + esc(skill.name) + ' (' + cost + ' SP)</button>' +
    '<button class="btn btn-action" onclick="openBattleItems()">Itens</button>' +
    evoBtn +
    '</div>';
}
function battleLogPush(text) { BB.log.push(text); }
function checkBattleEnd() {
  if (!BB || BB.over) return true;
  if (BB.boss.fallen) { finishBattle('win'); return true; }
  if (BB.fighters.every(f => f.fallen)) { finishBattle('lose'); return true; }
  return false;
}
function finishBattle(result) {
  BB.over = true;
  BB.result = result;
  let html = '';
  if (result === 'win') {
    const rw = applyBossVictory(S, BB);
    battleLogPush('Vitória contra ' + BB.bossDef.name + '!');
    const expLines = BB.fighters.map(f =>
      '<div class="reward-line"><span class="exp-line">+' + rw.expEach + ' EXP — ' + esc(DIGI_BY_ID[f.member.digimonId].name) + '</span></div>').join('');
    const foodLines = Object.keys(rw.foods).map(k =>
      '<div class="reward-line"><img src="' + FOODS[k].img + '" alt="' + FOODS[k].name + '"> +' + rw.foods[k] + ' ' + FOODS[k].name + '</div>').join('');
    const toyLines = Object.keys(rw.toys).map(k =>
      '<div class="reward-line"><img src="' + TOYS[k].img + '" alt="' + TOYS[k].name + '"> +' + rw.toys[k] + ' ' + TOYS[k].name + '</div>').join('');
    const unlockLine = rw.unlocked
      ? '<div class="reward-line"><img src="' + gifFor(rw.unlocked) + '" alt="Kuramon"> Kuramon liberado como Digimon inicial!</div>' : '';
    html = '<div class="result-box win"><h3>Vitória</h3><div class="reward-list">' + expLines +
      '<div class="reward-line"><img src="' + EXP_ITEMS[rw.expItem].img + '" alt="' + EXP_ITEMS[rw.expItem].name + '"> +1 ' + EXP_ITEMS[rw.expItem].name + '</div>' +
      foodLines + toyLines +
      '<div class="reward-line"><img src="' + BATTLE_ITEMS.hp.img + '" alt="HP +200"> +' + rw.battleItems + ' HP +200</div>' +
      '<div class="reward-line"><img src="' + BATTLE_ITEMS.sp.img + '" alt="SP +50"> +' + rw.battleItems + ' SP +50</div>' +
      unlockLine + '</div></div>';
  } else {
    applyBossDefeat(S, BB);
    battleLogPush('Derrota...');
    html = '<div class="result-box lose"><h3>Derrota</h3>' +
      '<p>Energia, Fome e Carinho dos lutadores caíram para o teto de 30. Ninguém morreu — cuide da equipe e tente de novo.</p></div>';
  }
  save();
  el('battle-result').innerHTML = html;
  el('battle-result').classList.remove('hidden');
  renderBattle();
}
function advanceBattle() {
  if (!BB || BB.over) { renderBattle(); return; }
  while (BB.qpos < BB.queue.length) {
    const cur = BB.queue[BB.qpos];
    if (cur !== 'boss' && BB.fighters[cur].fallen) { BB.qpos++; continue; }
    break;
  }
  if (BB.qpos >= BB.queue.length) {
    BB.round++;
    BB.queue = buildTurnQueue(BB);
    BB.qpos = 0;
    battleLogPush('— Rodada ' + BB.round + ' —');
    advanceBattle();
    return;
  }
  BB.current = BB.queue[BB.qpos];
  renderBattle();
  if (BB.current === 'boss') {
    BB.animating = true;
    renderBattleActions();
    setTimeout(doBossTurn, 650);
  }
}
function doBossTurn() {
  if (!BB || BB.over) return;
  const ev = bossAttack(BB);
  BB.animating = false;
  if (!ev.ok) { BB.qpos++; advanceBattle(); return; }
  const target = ev.target;
  const tForm = DIGI_BY_ID[fighterFormId(target)];
  battleLogPush(BB.bossDef.name + ' usou ' + ev.skillName + ' em ' + tForm.name + ': ' + ev.dmg + ' de dano.' + (ev.heal ? ' Recuperou ' + ev.heal + ' de HP.' : '') + (ev.targetFallen ? ' ' + tForm.name + ' caiu!' : ''));
  renderBattle();
  showArena({
    leftId: fighterFormId(target), leftName: tForm.name,
    rightId: BB.bossDef.digimonId, rightName: BB.bossDef.name,
    attacker: 'right', bigRight: true, healRight: ev.heal > 0,
    fallen: ev.targetFallen ? 'left' : null, text: ev.skillName,
  }).then(() => {
    if (checkBattleEnd()) return;
    BB.qpos++;
    advanceBattle();
  });
}
function doAllyAction(action) {
  if (!BB || BB.over || BB.animating) return;
  const f = BB.fighters[BB.current];
  if (!f || f.fallen) return;
  const ev = allyAttack(BB, f, action);
  if (!ev.ok) { el('battle-msg').textContent = ev.error; return; }
  el('battle-msg').textContent = '';
  const form = DIGI_BY_ID[fighterFormId(f)];
  battleLogPush(form.name + ' usou ' + ev.skillName + ': ' + ev.dmg + ' de dano no ' + BB.bossDef.name + '.' + (ev.targetFallen ? ' O chefão caiu!' : ''));
  BB.animating = true;
  renderBattle();
  showArena({
    leftId: fighterFormId(f), leftName: form.name,
    rightId: BB.bossDef.digimonId, rightName: BB.bossDef.name,
    attacker: 'left', bigRight: true,
    fallen: ev.targetFallen ? 'right' : null, text: ev.skillName,
  }).then(() => {
    BB.animating = false;
    if (checkBattleEnd()) return;
    BB.qpos++;
    advanceBattle();
  });
}
function openBattleItems() {
  if (!BB || BB.over) return;
  const rows = Object.keys(BATTLE_ITEMS).map(bid => {
    const it = BATTLE_ITEMS[bid];
    const qty = S.battleItems[bid] || 0;
    return '<button class="opt-item" ' + (qty <= 0 ? 'disabled' : '') + ' onclick="chooseBattleItemTarget(\'' + bid + '\')">' +
      '<img loading="lazy" src="' + it.img + '" alt="' + it.name + '">' +
      '<span><span class="opt-name">' + it.name + '</span><br><span class="opt-desc">Recupera ' + it.amount + ' de ' + (bid === 'hp' ? 'HP' : 'SP') + ' de um aliado vivo</span></span>' +
      '<span class="opt-qty">x' + qty + '</span></button>';
  }).join('');
  openModal('<h3>Itens de batalha</h3><div class="opt-list">' + rows + '</div>' +
    '<div class="modal-btns"><button class="btn" onclick="closeModal()">Voltar</button></div>');
}
function chooseBattleItemTarget(bid) {
  const it = BATTLE_ITEMS[bid];
  const rows = BB.fighters.map((f, i) => {
    const form = DIGI_BY_ID[fighterFormId(f)];
    const cur = bid === 'hp' ? f.hp : f.sp;
    const max = bid === 'hp' ? f.maxHp : f.maxSp;
    return '<button class="opt-item" ' + (f.fallen ? 'disabled' : '') + ' onclick="useBattleItemOn(\'' + bid + '\',' + i + ')">' +
      '<img loading="lazy" src="' + gifFor(fighterFormId(f)) + '" alt="' + esc(form.name) + '">' +
      '<span><span class="opt-name">' + esc(form.name) + '</span><br><span class="opt-desc">' + (f.fallen ? 'Caiu — itens não revivem' : (bid === 'hp' ? 'HP ' : 'SP ') + cur + '/' + max) + '</span></span></button>';
  }).join('');
  openModal('<h3>' + it.name + ' em quem?</h3><div class="opt-list">' + rows + '</div>' +
    '<div class="modal-btns"><button class="btn" onclick="openBattleItems()">Voltar</button></div>');
}
function useBattleItemOn(bid, targetIdx) {
  if (!BB || BB.over || BB.animating) return;
  const f = BB.fighters[BB.current];
  const target = BB.fighters[targetIdx];
  const ev = allyUseBattleItem(S, BB, f, bid, target);
  closeModal();
  if (!ev.ok) { el('battle-msg').textContent = ev.error; return; }
  save(); // item gasto não volta, mesmo se a batalha acabar mal
  const tForm = DIGI_BY_ID[fighterFormId(target)];
  battleLogPush(DIGI_BY_ID[fighterFormId(f)].name + ' usou ' + ev.item.name + ' em ' + tForm.name + ': +' + ev.applied + '.');
  BB.animating = true;
  renderBattle();
  showGlowModal(fighterFormId(target), tForm.name, '+' + ev.applied + ' ' + (bid === 'hp' ? 'HP' : 'SP'), 1100).then(() => {
    BB.animating = false;
    if (checkBattleEnd()) return;
    BB.qpos++;
    advanceBattle();
  });
}
function battleEvolveOpen() {
  if (!BB || BB.over) return;
  const f = BB.fighters[BB.current];
  if (!f) return;
  const options = EVOLVE[fighterFormId(f)] || [];
  if (options.length > 1) {
    const choices = options.map(id => {
      const d = DIGI_BY_ID[id];
      return '<button class="evo-choice" onclick="battleEvolveTo(\'' + id + '\')">' +
        '<img loading="lazy" src="' + gifFor(id) + '" alt="' + esc(d.name) + '">' +
        '<div class="name">' + esc(d.name) + '</div><div>' + STAGES[d.stage] + '</div></button>';
    }).join('');
    openModal('<h3>Digievoluir ' + esc(DIGI_BY_ID[fighterFormId(f)].name) + ' para...</h3>' +
      '<div class="evo-choices">' + choices + '</div>' +
      '<div class="modal-btns"><button class="btn" onclick="closeModal()">Cancelar</button></div>');
    return;
  }
  battleEvolveTo(options[0]);
}
function battleEvolveTo(targetId) {
  if (!BB || BB.over || BB.animating) return;
  const f = BB.fighters[BB.current];
  const ev = battleTempEvolve(S, BB, f, targetId);
  closeModal();
  if (!ev.ok) { el('battle-msg').textContent = ev.error; renderBattleActions(); return; }
  save(); // a Energia cobrada fica salva na hora
  battleLogPush(DIGI_BY_ID[f.member.digimonId].name + ' digievoluiu temporariamente para ' + DIGI_BY_ID[targetId].name + '!');
  BB.animating = true;
  renderBattle();
  showGlowModal(targetId, DIGI_BY_ID[targetId].name, 'EVOLUÇÃO!', 1800).then(() => {
    BB.animating = false;
    if (checkBattleEnd()) return;
    BB.qpos++;
    advanceBattle();
  });
}
function openBattleLog() {
  if (!BB) return;
  openModal('<h3>Registro</h3><div class="rules-scroll" id="registro-scroll">' +
    BB.log.map(l => '<p>' + esc(l) + '</p>').join('') + '</div>');
  setTimeout(() => {
    const sc = el('registro-scroll');
    if (sc) sc.scrollTop = sc.scrollHeight;
  }, 30);
}
function openQuitBattle() {
  openModal('<h3>Desistir da batalha?</h3>' +
    '<p>Desistir não tem penalidade nem recompensa. Itens de batalha já usados e a Energia de evoluções temporárias já cobrada não voltam.</p>' +
    '<div class="modal-btns"><button class="btn" onclick="closeModal()">Continuar lutando</button>' +
    '<button class="btn" style="background:#f0c040" onclick="quitBossBattle()">Desistir</button></div>');
}
function quitBossBattle() {
  closeModal();
  BB = null;
  showBossScreen();
}
function exitBattleToMain() {
  BB = null;
  showMain();
}

/* ---------------- Relógio: decaimento, contagens, auto-acordar ---------------- */
let saveCounter = 0;
function updateCooldownLabels() {
  const now = Date.now();
  const m = S ? selMember(S) : null;
  if (!m) return;
  const w = el('water-cd');
  if (w) w.textContent = now >= m.waterReadyAt ? '∞' : fmtTime(m.waterReadyAt - now);
  const c = el('caress-cd');
  if (c) {
    c.textContent = !m.recovery ? 'Só na recuperação'
      : (now >= m.caressReadyAt ? 'Pronto!' : ('Pronto em ' + fmtTime(m.caressReadyAt - now)));
  }
}
function tick() {
  if (!S) return;
  if (BB) { save(); return; } // durante a batalha o tempo do mundo não anda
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
  if (currentScreen === 'screen-bank') renderBank();
  updateCooldownLabels();
  saveCounter++;
  if (saveCounter % 10 === 0) save();
}

/* ---------------- Inicialização ---------------- */
function init() {
  S = loadSave();
  if (S) {
    const res = applyTimePassage(S, Date.now());
    save(); // grava já no formato v3 (migração aplicada)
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
    FOODS, TOYS, EXP_ITEMS, EXP_ITEM_ORDER, BATTLE_ITEMS, BOSSES, STARTERS,
    BASE_STARTERS, SAVE_KEY, BANK_MAX, NATIVE_LEFT_FACING, HOLY_TYPES,
    levelFor, nextLevelExp, levelFloorExp,
    evolveReqExp, growthPct, transferPct, baseStats, ownGrowth, finalAttrs,
    computeTransfer, totalOf, advantageOf, upsetChance, resolveRound,
    randomFoods, randomToys, randomItemsN, rollExpItemDrop, rollBattleItemDrop,
    shuffle, foodPreference, newMember, newGameState, startersFor,
    migrateSave, memberStageIdx, memberLevel, memberMax, selMember, aliveSlots,
    slotUnlocked, updateUnlocks, ensureSelected, addExpMember, chooseStarterInto,
    isLowMember, lowSlots, isEligible, eligibleSlots, canTrain, blockReason,
    bankStore, bankTake, bankSwap,
    applyTimePassage, transferPreview, doDigivolve, doDedigivolve, doFeed,
    doWater, doToy, doCaress, doUseExpItem, checkDeath, makeCard, buildMatch,
    tempEvolveCard, applyMatchEnd, statusTotal,
    skillMult, skillSpCost, battleDamage, makeFighter, fighterStats,
    fighterFormId, fighterSkill, buildBossBattle, buildTurnQueue, allyAttack,
    bossAttack, allyUseBattleItem, battleTempEvolve, applyBossVictory,
    applyBossDefeat, arenaFlip,
  };
}
