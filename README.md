# TS-Digimon (versão standalone)

Um jogo de bichinho virtual (estilo Tamagotchi) com tema Digimon: monte uma
**equipe de até 3 Digimon**, cuide deles, alimente, brinque, treine no
**Digimon Card Battle** e digievolua por 7 linhas evolutivas com 39 Digimon.

Esta é uma **versão standalone** do jogo. A versão principal continua sendo
desenvolvida no Muse (onde o progresso é salvo no servidor); esta cópia é um
site estático, sem backend, para publicar no GitHub e jogar no navegador.
Atualizações feitas na versão do Muse precisam ser portadas manualmente para cá.

## Como jogar

**Opção 1 — GitHub Pages:** ative o Pages nas configurações do repositório
(branch principal, pasta `/`) e abra o endereço publicado.

**Opção 2 — direto no navegador:** baixe/clone o repositório e abra o arquivo
`index.html` com dois cliques.

**Opção 3 — servidor local:** dentro da pasta do projeto, rode um servidor
estático qualquer, por exemplo:

```bash
python3 -m http.server 8000
# e abra http://localhost:8000
```

O progresso (equipe, EXP, comidas, brinquedos, Digimon descobertos e
históricos) é salvo no navegador, em `localStorage`, na chave
`digimon-tamagotchi-save-v1`. Cada navegador/computador tem seu próprio save.
Apagar os dados do site zera o jogo.

> **Migração de save:** saves antigos da versão de um único Digimon são
> migrados automaticamente ao abrir o jogo: o Digimon vira o membro do
> slot 1 (com barras, EXP, bônus, recordes, histórico e cooldowns
> preservados), o estoque e a coleção são mantidos, e os slots 2/3 já abrem
> se ele estiver em Criança/Adulto ou acima. A chave do save não muda.

> **Alertas no celular:** na versão do Muse, o jogo envia alertas de fome, sono
> e carinho a cada hora. Essa função depende do Muse e **não existe** nesta
> versão standalone.

## O jogo

### Começo

Escolha um dos 4 Digimon Bebê I para começar: **Botamon, Punimon, Pabumon** ou
**Poyomon**. O Digimon nasce com Energia, Fome e Carinho em 50 (máximo 100 no
Bebê I) e EXP 0. O estoque inicial é de 2 unidades de cada comida (Carne,
Cenoura e Frutas) e 0 brinquedos.

### Equipe de até 3 Digimon

No topo da tela principal ficam os **3 slots da equipe**, cada um mostrando
imagem, nome, estágio e nível do membro. O membro **principal** (selecionado,
com moldura dourada e ★) é quem aparece no LCD e recebe os cuidados
(alimentar, brincar, água, carinho, digievoluir/de-digievoluir, Status e
Histórico). Toque em um membro vivo para torná-lo o principal — inclusive
durante a recuperação do Carinho ou enquanto a equipe dorme (só para ver).

- **Slot 2** abre quando um Digimon da equipe alcança **Criança** (ou acima).
- **Slot 3** abre quando um Digimon da equipe alcança **Adulto** (ou acima) —
  o slot travado mostra *"Abre com um Adulto na equipe"*.
- Os desbloqueios são **permanentes**: de-digievoluir ou morrer não fecha o
  slot de novo.
- Slot vazio aberto: toque para escolher um novo membro entre os 4 Bebê I
  (Botamon, Punimon, Pabumon, Poyomon), com botão **Voltar** para cancelar.
  O novo membro nasce com barras em 50, EXP 0 e histórico próprio, e vira o
  principal. Estoque, coleção e os outros membros não são afetados.
- **Estoque de comidas/brinquedos e coleção (Digimons descobertos) são
  compartilhados** pela equipe. Barras, EXP, bônus, recordes, histórico e
  cooldowns (água/carinho) são individuais de cada membro.
- Alimentar e brincar afetam **só o principal**; o **sono é coletivo** (ver
  abaixo).

### Tela principal

Abaixo dos slots da equipe, o visor verde (LCD) mostra o nome do principal, o
selo do estágio (Bebê I, Bebê II, Criança, Adulto, Perfeito ou Mega), o nível
(`Nv. X`), o selo **dormindo** quando a equipe dorme, o GIF animado no centro,
a barra de EXP e, nos cantos inferiores do LCD, os botões **Status** (esquerda)
e **Digievoluir** (direita, dourado, só quando o principal pode digievoluir).
Abaixo do LCD ficam as barras de **Energia, Fome e Carinho** do principal e os
botões de ação: **Treinar, Alimentar, Dormir, Brincar** e **Histórico**. Acima
do LCD ficam o botão de **menu (☰)** e **De-Digievoluir**.

O **menu lateral** (botão ☰) abre um painel à esquerda, dentro do aparelho e
abaixo dos slots (que continuam visíveis), ocupando cerca de 70% da largura —
o restante da tela principal continua visível, sem escurecer. Fecha pelo **✕**,
tocando na área visível à direita ou tocando de novo no ☰. Ele tem dois
botões:

- **Banco de Digimons** — reservado para uma função futura (ainda sem ação).
- **Todos Digimons** — abre a coleção dos 39 Digimon (fecha o menu).

As mensagens de feedback aparecem como um balão de fala do próprio Digimon
(ex.: ao comer a comida favorita: *"Hmm, minha favorita! Que delícia!"*).
Erros e bloqueios aparecem como texto simples no LCD.

### Decaimento, sono e morte

Enquanto a equipe está acordada, **cada membro** perde **Energia −1/hora,
Fome −1/hora e Carinho −0,5/hora** — inclusive os não selecionados. O
decaimento continua passando mesmo com o jogo fechado (o jogo calcula o tempo
decorrido quando é aberto novamente).

**Dormir (coletivo):** o botão **Dormir** coloca **toda a equipe** para dormir
por no máximo **8 horas**; depois disso a equipe acorda sozinha (o tempo que
passar das 8h conta como tempo acordado). Dormindo, cada membro **não perde
Energia nem Carinho**, perde **Fome −0,5/hora** e **recupera Energia +6,25 a
cada 30 minutos** (até o máximo do estágio dele). Se acordar antes (botão
**Acordar**), cada um fica com a energia recuperada até ali. Enquanto a equipe
dorme, cuidar/treinar/digievoluir ficam desativados (dá para trocar o
principal só para ver). Se o principal estiver em recuperação do Carinho, o
Dormir fica bloqueado — selecione outro membro saudável para dormir.

**Morte (por membro):** se a **Energia OU a Fome de um membro chegar a 0**,
ele morre — os outros continuam. Se o principal morrer e houver outro vivo, o
primeiro vivo vira o principal automaticamente, com um aviso. O slot do membro
morto pode ser tocado para escolher um **substituto** Bebê I; a coleção, o
estoque e os outros membros são preservados (nada é zerado). Mesmo se todos
morrerem, a tela principal continua utilizável para escolher substitutos.

**Carinho zerado (por membro):** se o Carinho de um membro chegar a 0, ele
entra em **recuperação**: os cuidados e o treino dele ficam bloqueados, exceto
o **Carinho grátis** (+5, 1x a cada 30 min, no modal Brincar), até o Carinho
chegar a **50**. Os outros membros não são afetados — troque o principal para
continuar cuidando deles.

### Alimentar

Abre um modal com **Carne, Cenoura, Frutas** e **Água**.

- **Carne, Cenoura e Frutas** são recursos limitados, ganhos vencendo partidas
  do mini jogo. Cada uso consome 1 unidade.
- **Água** é gratuita (sem estoque): **+2 de Fome** por uso, **1 vez a cada
  30 minutos** (com contagem regressiva), sem EXP.

Efeitos da comida (dependem da preferência do Digimon):

| Comida | Efeito |
|---|---|
| Favorita | +15 Fome, +5 Energia, +10 EXP |
| Neutra | +10 Fome |
| Não gosta | −5 Fome |

> **Preferência de comida (provisória):** a tabela oficial de preferência por
> Digimon ainda não foi definida. Esta versão usa uma regra provisória e
> determinística por tipo do Digimon (dados do Grindosaur): tipos de predador
> (Reptile, Dinosaur, Dragon Man, Beast, Beast Man, Sea Beast, Mammal, Android)
> preferem **Carne**; tipos de inseto/planta (Insectoid, Vegetation, Bulb,
> Pixie) preferem **Cenoura**; os demais (Slime, Lesser, aves, anjos e
> Holy Beast) preferem **Frutas**. A comida neutra é a próxima do ciclo
> Carne → Cenoura → Frutas e a que ele não gosta é a restante.

### Brincar

Abre um modal com 3 opções:

| Opção | Efeito | Estoque |
|---|---|---|
| **Ursinho** | +10 Carinho, +15 EXP, −5 Energia | Limitado, ganho no mini jogo |
| **Bola** | +5 Carinho, +5 EXP, −5 Energia | Limitado, ganho no mini jogo |
| **Carinho** | +5 Carinho, grátis, 1x a cada 30 min | Só durante a recuperação do Carinho 0 |

A ação antiga de acariciar grátis sem limite não existe mais: o único carinho
grátis é a opção Carinho durante a recuperação.

Os brinquedos (Ursinho e Bola) ficam bloqueados quando a Energia está em 10
ou menos, pois cada uso custa −5 de Energia. A opção Carinho continua
disponível durante a recuperação.

### Todos Digimons (coleção)

Acessível pelo menu lateral (☰ → **Todos Digimons**). Mostra os **39 Digimon**
em grade (máximo 5 colunas), ordenados pelo número do Grindosaur. A coleção é
**compartilhada pela equipe**. Os descobertos aparecem com imagem e nome; os
não descobertos aparecem como silhueta preta e `???`. Ao clicar, abre uma
janela com as informações (estágio, número, atributo, tipo, personalidade,
habilidade e atributos base Lv.1). Para o principal selecionado, a janela
mostra os atributos atuais dele (base + crescimento + herdado).

### Histórico

O botão **Histórico** fica na fileira de ações da tela principal. Mostra a
linha do tempo de digievoluções e de-digievoluções **do principal
selecionado**, do **Bebê I até a forma atual**, com a imagem de cada forma.
Cada membro tem o seu próprio histórico; um substituto começa um histórico
novo.

### Status

O botão **Status** (canto inferior esquerdo do LCD) abre um modal com o
status completo do principal: nível, **EXP de progressão** (atual / próximo
nível), **EXP histórica**, os 7 atributos com o detalhamento
**base + crescimento + herdado = final** e, em destaque dourado, o **TOTAL**
(soma dos 7 atributos finais, incluindo a DEF — o mesmo TOTAL da carta de
personagem dele no mini jogo).

### De-Digievoluir

Volta **um estágio por vez** (ex.: Perfeito → Adulto), para tentar outra linha
evolutiva. Abre um modal de confirmação com aviso. Regras:

- A **EXP de progressão volta para 0** e o Digimon retorna ao **Nv. 0** do
  estágio anterior (Nv. 1 se voltar para Bebê I), começando um novo ciclo.
- A **EXP histórica é preservada** e **todos os bônus de atributos são
  preservados**.
- **Energia, Fome e Carinho perdem 10 pontos cada** (Energia e Fome com piso
  em 1, Carinho com piso em 0 — o de-digievoluir nunca mata o Digimon).
- Não pode ser usado no Bebê I (não há forma anterior).

---

## Sistema de progressão e digievolução — DOCUMENTAÇÃO OFICIAL v1.0

### Estágios e níveis

O jogo tem 6 estágios: **Bebê I, Bebê II, Criança, Adulto, Perfeito, Mega**.
Cada estágio tem sua própria progressão de níveis por EXP acumulada. A
digievolução é **opcional**: o jogador escolhe quando evoluir, desde que tenha
o nível mínimo, e pode ficar no estágio atual treinando para fortalecer o
Digimon.

**EXP para alcançar cada nível** (EXP total acumulada):

| Nível | Bebê I | Bebê II | Criança | Adulto | Perfeito | Mega |
|---|---|---|---|---|---|---|
| 1 | 0 | 90 | 530 | 1.250 | 2.810 | 5.800 |
| 2 | 10 | 160 | 650 | 1.550 | 3.350 | 7.000 |
| 3 | 30 | 250 | 810 | 1.950 | 4.000 | 8.500 |
| 4 | 50 | 370 | 1.010 | 2.350 | 4.800 | 10.300 |
| 5 | **90** | **530** | **1.250** | **2.810** | **5.800** | 12.500 |
| 6 | 150 | 730 | 1.550 | 3.350 | 7.000 | 15.000 |
| 7 | 230 | 940 | 1.910 | 4.000 | 8.500 | 18.000 |
| 8 | 330 | 1.150 | 2.330 | 4.800 | 10.300 | 21.500 |
| 9 | 450 | 1.360 | 2.810 | 5.800 | 12.500 | 25.500 |
| 10 | — | 1.570 | 3.350 | 7.000 | 15.000 | 30.000 |

- **Bebê I vai só até o Nv. 9** (progressão mais curta); os demais vão até o
  Nv. 10.
- **Digievoluir exige o Nv. 5** do estágio atual: 90 / 530 / 1.250 / 2.810 /
  5.800 de EXP. O Mega é o estágio final e não tem próxima digievolução.
- Ao digievoluir, a nova forma começa no **Nv. 0** e precisa conquistar a
  EXP do zero para subir de nível no novo estágio (a EXP histórica e os
  bônus de atributos são preservados).
- A barra de EXP da tela principal mostra o progresso para o **próximo nível**
  (rótulo `EXP {total} / {EXP do próximo nível}`); no nível máximo, a barra
  fica cheia / MAX.

### Dois contadores de EXP

- **EXP histórica:** tudo que o Digimon já ganhou na vida. Nunca é apagada
  nem reduzida — nem na digievolução, nem na de-digievolução. Serve para
  registrar a jornada.
- **EXP de progressão:** determina o nível atual. É **reiniciada para 0 na
  digievolução** (a nova forma começa no **Nv. 0**) e **também na
  de-digievolução** (novo ciclo).
- Os ganhos de EXP somam nos dois contadores ao mesmo tempo.

Formas de ganhar EXP: vencer o mini jogo (Modo Clássico: **principal +40 EXP,
cada outro membro vivo +20 EXP**; Carta de Personagem: **principal +90 EXP,
cada outro membro vivo +70 EXP**), comer a comida favorita (**+10 EXP**, só o
principal), Ursinho (**+15 EXP**) e Bola (**+5 EXP**).

### Máximo das barras por estágio

| Estágio | Máximo de Energia, Fome e Carinho |
|---|---|
| Bebê I | 100 |
| Bebê II | 110 |
| Criança | 120 |
| Adulto | 130 |
| Perfeito | 140 |
| Mega | 150 |

Ao digievoluir, o máximo sobe +10 e o valor atual sobe +10 (limitado ao novo
máximo). Ao de-digievoluir, o máximo cai −10 e o valor atual cai −10 (com os
pisos 1/1/0).

### Crescimento dos atributos

Os 7 atributos são **HP, SP, ATK, DEF, INT, SPD e SPI**. A partir do **Nv. 6**,
o Digimon ganha **+10% nos atributos por nível**, até **50% no Nv. 10**,
calculado sobre os atributos-base da forma atual:

| Nível | Crescimento |
|---|---|
| 0 a 5 | 0% |
| 6 | +10% |
| 7 | +20% |
| 8 | +30% |
| 9 | +40% |
| 10 | +50% |

Exemplo: um Digimon com 1.500 de HP-base tem 1.950 HP no Nv. 8 (30%) e
2.250 HP no Nv. 10 (50%). Resultados fracionados são sempre arredondados
para cima.

### Transferência na digievolução

Ao digievoluir, parte do crescimento conquistado no estágio vira um **bônus
permanente** na próxima forma:

1. Diferença = atributo atual − atributo inicial (só o crescimento próprio;
   o bônus herdado não entra).
2. Bônus transferido = Diferença × percentual de transferência, arredondado
   para cima.

| Nível da digievolução | Percentual transferido |
|---|---|
| 1 a 5 | 0% |
| 6 | 10% |
| 7 | 20% |
| 8 | 30% |
| 9 | 40% |
| 10 | 50% |

Exemplo: um Agumon com 1.500 de HP-base no Nv. 8 tem 1.950 HP (diferença
450) e transfere 30% → **+135 HP** para a próxima forma. O mesmo cálculo é
feito individualmente para os 7 atributos, e o bônus é somado aos
atributos-base da próxima forma.

O botão **Digievoluir** (dourado, no canto inferior direito do LCD) aparece
quando o Digimon pode digievoluir. Ao clicar, abre um modal de confirmação
mostrando a forma atual e a próxima forma (com imagem e nome); se houver mais
de uma opção (Pabumon e Poyomon têm 2–3 ramificações), o modal mostra todas
para escolher, com uma pré-selecionada, e mostra o bônus que será
transferido. O botão nunca aparece no Mega e fica indisponível enquanto o
Digimon dorme ou está na recuperação do Carinho 0.

### Bônus cumulativos e recordes (anti-farm)

Os bônus herdados são **permanentes e cumulativos**: o Digimon mantém todos
os bônus das digievoluções anteriores e pode somar novos. O limite de 50%
vale por estágio, não pela soma.

Para evitar farm infinito com de-digievoluções repetidas, **cada estágio
guarda o recorde do melhor bônus já conquistado** (por atributo). Ao
digievoluir de novo a partir de um estágio já treinado, só a **diferença
positiva acima do recorde** é somada. Exemplo: recorde do Adulto +200 HP;
ao retornar ao Adulto e conseguir um potencial de +250 HP, o Digimon recebe
só +50 HP. Se conseguir +180 HP, não recebe nada.

Os atributos são apresentados separando a base dos bônus acumulados, ex.:
`HP 2.000 (+350)`.

---

## Mini jogo — Digimon Card Battle

O mini jogo de treinamento, acessado pelo botão **Treinar**. Estilo Super
Trunfo: vence quem tiver o maior **TOTAL** nas cartas.

### Modos de jogo

Ao clicar em **Treinar**, aparece um modal com as duas opções:

1. **Modo Clássico:** as 3 cartas do jogador e as 3 do adversário são
   sorteadas entre os 39 Digimon, com os **atributos base Lv.1** (sem bônus).
2. **Jogar Carta de Personagem:** os **membros elegíveis da equipe** entram na
   mão como cartas especiais (moldura dourada e selo "Seu Digimon"), usando os
   **atributos reais deles no início da partida** (base + crescimento +
   herdado, calculados pelo sistema de progressão): com 3 elegíveis, a mão é
   só a equipe; com 2 ou 1, o restante da mão é completado com cartas
   aleatórias base Lv.1. As cartas aleatórias e as do adversário não repetem
   as espécies que já estão na mão do jogador (se dois membros elegíveis forem
   da mesma espécie, os dois entram como cartas pessoais e essa espécie fica
   fora do sorteio). Os atributos das cartas de personagem são registrados num
   **snapshot no início da partida**: mudanças durante a partida não alteram
   as cartas.

**Quem participa:** nos dois modos, participam os membros **elegíveis** —
vivos, com **Energia acima de 10, Fome acima de 10 e Carinho acima de 5**, sem
estar em recuperação do Carinho, e com a equipe acordada. Membro bloqueado
(Energia/Fome em 10 ou menos, Carinho em 5 ou menos, em recuperação ou morto)
não vira carta de personagem e **não paga os custos** da partida — mas, na
vitória, **ganha EXP** como os demais. Se **nenhum** membro estiver elegível,
o Treinar fica indisponível (com explicação), mesmo que o principal esteja
bem — e vice-versa: dá para treinar mesmo com o principal bloqueado, desde
que outro membro esteja elegível. O **principal** da partida é o membro
selecionado no início dela (ele recebe a EXP maior na vitória, mesmo se
estiver bloqueado).

### As cartas e o TOTAL

- Cada jogador recebe **3 cartas**; **nenhuma carta se repete** na partida.
- Só o jogador vê a própria mão. As cartas do adversário ficam viradas, mas
  o verso mostra a **cor do estágio, o ícone e o nome do atributo**.
- Cada carta mostra: nome, estágio, imagem do Digimon (mesmo não descoberto),
  ícone do atributo com o nome e o **TOTAL** em destaque. A cor muda conforme
  o estágio. As cartas **não** mostram o tipo nem os valores individuais
  (e a DEF não é exibida).

**TOTAL = HP + SP + ATK + DEF + INT + SPI + SPD**

- Usa os valores base Lv.1 do Grindosaur (ou os atributos finais do membro
  no modo Carta de Personagem).
- A **DEF entra** no cálculo (soma dos 7 atributos), embora não seja exibida
  na carta. É o mesmo TOTAL mostrado no modal **Status**.

### Rodadas

- A partida é **melhor de 3 rodadas**. Em cada rodada, o jogador escolhe uma
  carta e clica em **Jogar**; o adversário joga uma carta aleatória.
- As duas cartas e o resultado da rodada aparecem num modal, com o botão
  **Próxima rodada** (na última rodada, leva ao resultado da partida).
- Normalmente vence a rodada quem tiver o **maior TOTAL**.
- **Empate na rodada: ninguém pontua.**
- Vence a partida quem ganhar 2 das 3 rodadas.

### Vantagem de atributo

Triângulo (igual ao de Digimon Story: Time Stranger):

- **Vacina > Vírus > Dados > Vacina**
- **Livre** e **Sem dados** são neutros (sem vantagem).

A carta com vantagem mostra o selo **"Vantagem de Atributo"**:

- Se a carta com vantagem tiver o **TOTAL maior**, vence normalmente.
- Se os TOTALs forem **iguais**, a rodada não pontua.
- Se a carta com vantagem tiver o **TOTAL menor**, ela tem uma chance de
  **virada**, conforme quantos estágios o adversário está acima dela:

| Adversário acima | Chance de virada |
|---|---|
| Mesmo estágio ou abaixo | 60% |
| 1 estágio acima | 50% |
| 2 estágios acima | 40% |
| 3 estágios acima | 30% |
| 4 estágios acima | 20% |
| 5 estágios acima | 10% |

Se a virada acontecer, a carta com vantagem vence mesmo com TOTAL menor. Se
não acontecer, vence a carta de maior TOTAL. Sem vantagem de nenhum lado,
decide o maior TOTAL.

> Observação: nenhum dos 39 Digimon do jogo é Vírus, então na prática só o
> confronto Dados contra Vacina pode gerar a virada — mas o triângulo
> completo está implementado.

### Custos e bloqueios

- Toda partida **concluída** custa **−5 de Energia e −5 de Fome** para cada
  **participante** (membro elegível no início da partida), descontados **ao
  final** (vitória, derrota ou empate). Membro bloqueado/morto não participa
  e **não paga nada**.
- **Perder** a partida custa também **−5 de Carinho** para os participantes
  (pode jogar um participante na recuperação do Carinho 0, e os custos podem
  matar um participante — a morte é individual, com substituição pelo slot).
- Empate custa Energia e Fome, mas não Carinho.
- **Sair no meio** da partida sem terminar não cobra nada nem dá EXP.
- O botão **Treinar é bloqueado** quando **nenhum** membro está elegível
  (todos com Energia/Fome em 10 ou menos, Carinho em 5 ou menos, em
  recuperação, mortos, ou equipe dormindo).
- Os brinquedos (Ursinho e Bola) ficam bloqueados quando a Energia do
  principal está em **10 ou menos**, pois cada uso custa −5 de Energia.
- Se, ao fim de uma partida, **qualquer membro vivo** estiver com Energia ou
  Fome em 10 ou menos (ou Carinho em 5 ou menos), o jogo **volta
  automaticamente e imediatamente** para a tela principal, **sem mostrar a
  tela de resultado**, com um aviso nomeando quem está baixo.
- **Jogar de novo** (revanche) reavalia tudo: o principal passa a ser o
  selecionado no início da revanche, e se houver membro baixo ou nenhum
  elegível, a revanche **não começa** e o jogo volta à tela principal.
- O custo está no ícone **"i"** no topo da tela do mini jogo.

### Recompensas (só na vitória)

| | Modo Clássico | Carta de Personagem |
|---|---|---|
| EXP do principal | **+40** | **+90** |
| EXP de cada outro membro vivo | +20 | +70 |
| Comidas | 1 (50%), 2 (30%) ou 3 (20%), tipos aleatórios (Carne, Cenoura, Frutas) | igual |
| Brinquedos | 0 (40%), 1 (40%) ou 2 (20%), tipos aleatórios (Ursinho, Bola) | igual |

A EXP da vitória vai para **todos os membros vivos, inclusive os bloqueados**
que não participaram; comidas e brinquedos vão para o **estoque
compartilhado**. Derrota e empate **não dão recompensa**. A EXP soma na EXP de
progressão e na EXP histórica de cada membro.

### Tela de resultado

Ao terminar a partida, a tela mostra o placar, o título, a caixa de resultado
e os botões **Jogar de novo** e **Voltar** (as cartas somem).

- **Vitória:** caixa dourada com **"Vitória"** e a lista do que foi ganho
  (uma linha de EXP **por membro**, com nome e valor — o principal marcado
  com "(principal)" —, mais uma linha por comida/brinquedo ganho).
- **Derrota:** caixa com **"Derrota"** e a linha dos participantes
  **"−5 de Carinho"**.
- **Empate:** texto de empate, sem recompensa.

O botão **Jogar de novo** começa outra partida **no mesmo modo** (sem mostrar
o modal de modo novamente), reavaliando elegibilidade e membro baixo (ver
Custos e bloqueios). Para trocar de modo, volte à tela principal e clique em
Treinar.

---

## Linhas evolutivas (39 Digimon)

1. Botamon → Koromon → Agumon → Greymon → MetalGreymon → WarGreymon
2. Punimon → Tsunomon → Gabumon → Garurumon → WereGarurumon → MetalGarurumon
3. Pabumon → Motimon → Tentomon → Kabuterimon → MegaKabuterimon → HerculesKabuterimon
4. Pabumon → Yokomon → Biyomon → Birdramon → Garudamon → Hououmon
5. Pabumon → Tanemon → Palmon → Togemon → Lillymon → Rosemon
6. Poyomon → Bukamon → Gomamon → Ikkakumon → Zudomon → Vikemon
7. Poyomon → Tokomon → Patamon → Angemon → MagnaAngemon → Seraphimon

Pabumon se divide em 3 (Motimon, Yokomon, Tanemon) e Poyomon em 2 (Bukamon,
Tokomon). Os atributos base Lv.1 de cada Digimon vêm do
[Grindosaur](https://www.grindosaur.com/en/games/digimon-story-time-stranger/stats)
(Digimon Story: Time Stranger) e estão embutidos em `app.js`.

## Arquivos do projeto

```
ST-Digimon/
├── index.html    # estrutura da página
├── styles.css    # visual: LCD verde, estilo pixel art, botões compactos
├── app.js        # toda a lógica do jogo + dados dos 39 Digimon
├── README.md     # este arquivo (regras completas)
└── assets/       # imagens e GIFs (ver abaixo)
    ├── *.gif     # 39 GIFs animados dos Digimon (fundo transparente)
    ├── comida-carne.png, comida-cenoura.png, comida-frutas.png
    ├── brinquedo-ursinho.png, brinquedo-bola.png, agua.png
    └── atributo-vacina.png, atributo-virus.png, atributo-dados.png,
        atributo-sem-dados.png, ciclo-atributos.png
```

Os GIFs e as imagens foram enviados pelo autor do projeto e são usados
exatamente como enviados (sem edição). Os GIFs são usados na tela principal,
na escolha do inicial, na coleção, nos detalhes, no histórico, nas cartas do
mini jogo e nas telas de digievolução e de morte.

## Observações

- O jogo é em português e funciona totalmente offline depois de baixado
  (usa só fontes do sistema e arquivos locais, sem nenhuma dependência de
  internet).
- Não há backend, contas ou multiplayer: tudo acontece no navegador de quem
  joga.
- A versão do Muse é a versão principal do projeto; esta versão standalone é
  uma cópia para publicação. Melhorias futuras na versão do Muse precisam ser
  portadas manualmente para cá.
