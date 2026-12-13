# TS-Digimon (versão standalone)

Um jogo de bichinho virtual (estilo Tamagotchi) com tema Digimon: monte uma
**equipe de até 3 Digimon**, guarde até 5 no **Banco de Digimons**, cuide
deles, alimente, brinque, treine no **Digimon Card Battle**, lute contra
chefões no modo **Batalha** e digievolua por 8 linhas evolutivas com
**45 Digimon**.

Esta é uma **versão standalone** do jogo. A versão principal continua sendo
desenvolvida no Muse (onde o progresso é salvo no servidor); esta cópia é um
site estático, sem backend, para publicar no GitHub e jogar no navegador.
Atualizações feitas na versão do Muse precisam ser portadas manualmente para cá.

O visual dos menus segue o estilo de **Digimon World 3**: fundo azul-marinho
com padrão de circuito, painéis de borda dupla em neon ciano, números em
laranja e o Digimon sobre um pedestal em losango magenta.

As fontes são as mesmas da versão do Muse: **Press Start 2P** (títulos e
rótulos) e **VT323** (textos e números), servidas de arquivos woff2 locais
em `assets/fonts/` (subconjuntos latin e latin-ext). Enquanto esses arquivos
não estiverem no repositório, a página carrega as mesmas fontes do Google
Fonts como rede de segurança — o visual é o mesmo nos dois casos.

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

O progresso (equipe, Banco, EXP, comidas, brinquedos, itens, Digimon
descobertos e históricos) é salvo no navegador, em `localStorage`, na chave
`digimon-tamagotchi-save-v1`. Cada navegador/computador tem seu próprio save.
Apagar os dados do site zera o jogo.

> **Migração de save:** saves antigos são migrados automaticamente ao abrir o
> jogo, sem perder nada. Saves da versão de um único Digimon viram o membro
> do slot 1 (barras, EXP, bônus, recordes, histórico e cooldowns
> preservados); saves da versão de equipe ganham os campos novos (Banco
> vazio, estoques de itens zerados, chefões por vencer). A chave do save não
> muda.

> **Alertas no celular:** na versão do Muse, o jogo envia alertas de fome,
> sono e carinho a cada hora. Essa função depende do Muse e **não existe**
> nesta versão standalone.

## O jogo

### Começo

Escolha um dos 4 Digimon Bebê I para começar: **Botamon, Punimon, Pabumon**
ou **Poyomon**. Um quinto inicial, o **Kuramon**, fica bloqueado até a
primeira vitória sobre o chefão Devimon no modo Batalha. O Digimon nasce com
Energia, Fome e Carinho em 50 (máximo 100 no Bebê I) e EXP 0. O estoque
inicial é de 2 unidades de cada comida (Carne, Cenoura e Frutas) e 0
brinquedos.

### Equipe de até 3 Digimon

No topo da tela principal ficam os **3 slots da equipe**, cada um mostrando
imagem, nome, estágio e nível do membro. O membro **principal** (selecionado,
com moldura dourada e ★) é quem aparece no LCD e recebe os cuidados
(itens, brincar, água, carinho, digievoluir/de-digievoluir, Status e
Histórico).

- **Slot 2** abre quando um Digimon da equipe alcança **Criança** (ou acima).
- **Slot 3** abre quando um Digimon da equipe alcança **Adulto** (ou acima) —
  o slot travado mostra *"Abre com um Adulto na equipe"*.
- Os desbloqueios são **permanentes**: de-digievoluir ou morrer não fecha o
  slot de novo.
- **Tocar em um membro vivo** abre o menu do slot: **Selecionar** (torná-lo o
  principal), **Trocar** (trocar de lugar com um Digimon do Banco) e
  **Guardar** (guardá-lo no Banco; o slot fica vazio).
- **Slot vazio (ou de membro morto):** tocar abre as opções de **pegar um
  Digimon do Banco** ou começar um **novo Bebê I** entre os iniciais
  liberados. O novo membro nasce com barras em 50, EXP 0 e histórico próprio,
  e vira o principal.
- **Estoque de comidas/brinquedos/itens e coleção (Digimons descobertos) são
  compartilhados** pela equipe. Barras, EXP, bônus, recordes, histórico e
  cooldowns (água/carinho) são individuais de cada membro.
- Alimentar e brincar afetam **só o principal**; o **sono é coletivo** (ver
  abaixo). Guardar, trocar e pegar do Banco funcionam até com a equipe
  dormindo (quem entra passa a dormir com a equipe).

### Banco de Digimons

Pelo menu lateral (☰ → **Banco de Digimons**) ou pelo menu do slot
(**Guardar**/**Trocar**). O Banco guarda **até 5 Digimon treinados**:

- Quem está no Banco fica **congelado**: Energia, Fome e Carinho não mudam,
  não morre, não ganha EXP, não paga custos e não gera alertas. Ao sair,
  volta exatamente como entrou, com o histórico junto.
- **Guardar** com o Banco cheio (5/5) é bloqueado, com explicação.
- Na tela do Banco, tocar em um guardado mostra o **Status** dele (só
  consulta).
- Equipe totalmente vazia não quebra o jogo: os cuidados ficam desativados
  até um slot ser preenchido pelo Banco ou por um novo Bebê I.
- Exceção do congelamento: um Digimon do Banco escolhido como **lutador**
  contra um chefão sai do Banco durante a luta e volta com o resultado
  aplicado (EXP da vitória ou a penalidade da derrota).

### Tela principal

Abaixo dos slots da equipe, o painel principal mostra o nome do principal, o
selo do estágio (Bebê I, Bebê II, Criança, Adulto, Perfeito ou Mega), o nível
(`Nv. X`), o selo **dormindo** quando a equipe dorme, o GIF animado no
centro sobre o pedestal em losango, a **barra de EXP amarela** com o rótulo
`EXP {total} / {EXP do próximo nível}` e a EXP histórica e, nos cantos
inferiores, os botões **Status** (esquerda) e **Digievoluir** (direita,
dourado, só quando o principal pode digievoluir). Abaixo ficam as barras de
**Energia, Fome e Carinho** do principal (valores em laranja) e os botões de
ação: **Treinar, Itens, Dormir, Brincar** e **Histórico** (embaixo). Acima
ficam o botão de **menu (☰)** e **De-Digievoluir**.

O **menu lateral** (botão ☰) abre um painel à esquerda, dentro do aparelho e
abaixo dos slots (que continuam visíveis), ocupando cerca de 70% da largura
— o restante da tela principal continua visível, sem escurecer. No topo ele
tem o título **"Menu"** à esquerda e o **✕** à direita; fecha pelo ✕, tocando
na área visível à direita ou tocando de novo no ☰. Os botões têm o texto
alinhado à esquerda:

- **Banco de Digimons** — abre a tela do Banco.
- **Todos Digimons** — abre a coleção dos 45 Digimon (fecha o menu).
- **Batalha** — botão destacado (gradiente vinho, borda dourada, espadas
  cruzadas): abre o modo de batalhas contra chefões.

As mensagens de feedback aparecem como um balão de fala do próprio Digimon
(ex.: ao comer a comida favorita: *"Hmm, minha favorita! Que delícia!"*) —
só a frase, sem números. Erros e bloqueios aparecem como texto simples no
painel.

### Decaimento, sono e morte

Enquanto a equipe está acordada, **cada membro** perde **Energia −1/hora,
Fome −1/hora e Carinho −0,5/hora** — inclusive os não selecionados (os do
Banco, não). O decaimento continua passando mesmo com o jogo fechado (o jogo
calcula o tempo decorrido quando é aberto novamente).

**Dormir (coletivo):** o botão **Dormir** coloca **toda a equipe** para
dormir por no máximo **8 horas**; depois disso a equipe acorda sozinha (o
tempo que passar das 8h conta como tempo acordado). Dormindo, cada membro
**não perde Carinho**, perde **Fome −0,5/hora** e **recupera Energia +6,25 a
cada 30 minutos** (até o máximo do estágio dele). Se acordar antes (botão
**Acordar**), cada um fica com a energia recuperada até ali. Enquanto a
equipe dorme, cuidar/treinar/digievoluir ficam desativados (dá para trocar o
principal e mexer no Banco). Se o principal estiver em recuperação do
Carinho, o Dormir fica bloqueado — selecione outro membro saudável para
dormir.

**Morte (por membro):** se a **Energia OU a Fome de um membro chegar a 0**,
ele morre — os outros continuam. Se o principal morrer e houver outro vivo,
o primeiro vivo vira o principal automaticamente, com um aviso. O slot do
membro morto pode ser tocado para escolher um **substituto** Bebê I ou pegar
um Digimon do Banco; a coleção, o estoque e os outros membros são
preservados (nada é zerado).

**Carinho zerado (por membro):** se o Carinho de um membro chegar a 0, ele
entra em **recuperação**: os cuidados e o treino dele ficam bloqueados,
exceto o **Carinho grátis** (+5, 1x a cada 30 min, no modal Brincar), até o
Carinho chegar a **50**. Os outros membros não são afetados — troque o
principal para continuar cuidando deles.

### Itens

O botão **Itens** abre um modal com uma **lista com rolagem interna**
(título e ✕ fixos). Cada linha mostra a imagem e o nome do item à esquerda e
a quantidade em dourado à direita; tocar numa linha usa o item no principal.
Linhas com quantidade 0 ficam desabilitadas.

- **Carne, Cenoura e Frutas:** recursos limitados, ganhos vencendo partidas
  do mini jogo. Cada uso consome 1 unidade.
- **Água:** gratuita (sem estoque): **+2 de Fome** por uso, **1 vez a cada
  30 minutos** por membro. A linha mostra **∞** quando está pronta e a
  contagem regressiva enquanto espera.
- **Itens de EXP (EXP 20, EXP 50, EXP 100, EXP 1000):** ficam no estoque
  compartilhado, na lista logo depois da Água. Usar um dá a EXP dele ao
  principal, somando nos **dois contadores** (pode subir de nível e liberar o
  Digievoluir), com as mesmas regras de disponibilidade das comidas. São
  ganhos nos drops do mini jogo e nas recompensas de chefão. *(Nomes e
  imagem provisórios — um orbe dourado para os quatro — até os definitivos
  chegarem.)*
- **Itens de batalha (HP +200 e SP +50):** aparecem no fim da lista só como
  consulta — tocar explica que eles só podem ser usados nas batalhas de
  chefão. *(Nomes e imagens provisórios.)*

Efeitos da comida (dependem da preferência do Digimon):

| Comida | Efeito |
|---|---|
| Favorita | +15 Fome, +5 Energia, +10 EXP |
| Neutra | +10 Fome |
| Não gosta | −5 Fome |

> **Preferência de comida (provisória):** a tabela oficial de preferência
> por Digimon ainda não foi definida. Esta versão usa uma regra provisória e
> determinística por tipo do Digimon (dados do Grindosaur): tipos de predador
> (Reptile, Dinosaur, Dragon Man, Beast, Beast Man, Sea Beast, Mammal,
> Android, Little Devil, Dark Angel, Evil King) preferem **Carne**; tipos de
> inseto/planta/mago (Insectoid, Vegetation, Bulb, Pixie, Wizard) preferem
> **Cenoura**; os demais (Slime, Lesser, aves, anjos, Holy Beast e
> Unidentified) preferem **Frutas**. A comida neutra é a próxima do ciclo
> Carne → Cenoura → Frutas e a que ele não gosta é a restante.

### Brincar

Abre um modal com 3 opções:

| Opção | Efeito | Estoque |
|---|---|---|
| **Ursinho** | +10 Carinho, +15 EXP, −5 Energia | Limitado, ganho no mini jogo |
| **Bola** | +5 Carinho, +5 EXP, −5 Energia | Limitado, ganho no mini jogo |
| **Carinho** | +5 Carinho, grátis, 1x a cada 30 min | Só durante a recuperação do Carinho 0 |

A ação antiga de acariciar grátis sem limite não existe mais: o único
carinho grátis é a opção Carinho durante a recuperação. Os brinquedos ficam
bloqueados quando a Energia do principal está em 10 ou menos, pois cada uso
custa −5 de Energia.

### Todos Digimons (coleção)

Acessível pelo menu lateral (☰ → **Todos Digimons**). Mostra os **45
Digimon** em grade (máximo 5 colunas), ordenados pelo número do Grindosaur,
com o número em cada tile. A coleção é **compartilhada pela equipe**.
**Descoberto = já ter tido** aquela forma (evoluir temporariamente ou
enfrentar um chefão não descobre). Os descobertos aparecem com imagem
animada pequena e nome; os não descobertos aparecem como silhueta preta do
próprio GIF e `???`. Ao clicar num descoberto, abre uma janela com as
informações (estágio, número, atributo, tipo, personalidade, habilidade e
atributos base Lv.1). Para o principal selecionado, a janela mostra os
atributos atuais dele (base + crescimento + herdado).

### Histórico

O botão **Histórico** fica embaixo, na tela principal. Mostra a linha do
tempo de digievoluções e de-digievoluções **do principal selecionado**, em
ordem decrescente (a forma atual primeiro, destacada), com o GIF pequeno de
cada forma, o nome embaixo, setas de direção e, nas entradas novas, a linha
dourada **"Evoluiu no Nv. X"** / **"De-digievoluiu no Nv. X"** (o nível em
que ele estava no estágio anterior; entradas antigas não têm a linha). Cada
membro tem o seu próprio histórico — que viaja com ele para o Banco e volta;
um substituto começa um histórico novo.

### Status

O botão **Status** (canto inferior esquerdo do painel) abre um modal com o
status completo do principal: nível, **EXP de progressão** (atual / próximo
nível), **EXP histórica**, os 7 atributos com o detalhamento
**base + crescimento + herdado = final** e, em destaque dourado, o **TOTAL**
(soma dos 7 atributos finais, incluindo a DEF — o mesmo TOTAL da carta de
personagem dele no mini jogo).

### De-Digievoluir

Volta **um estágio por vez** (ex.: Perfeito → Adulto), para tentar outra
linha evolutiva. Abre um modal de confirmação com aviso. Regras:

- A **EXP de progressão volta para 0** e o Digimon retorna ao **Nv. 0** do
  estágio anterior (Nv. 1 se voltar para Bebê I), começando um novo ciclo.
- A **EXP histórica é preservada** e **todos os bônus de atributos são
  preservados**.
- **Energia, Fome e Carinho perdem 10 pontos cada** (Energia e Fome com piso
  em 1, Carinho com piso em 0 — o de-digievoluir nunca mata o Digimon).
- Não pode ser usado no Bebê I (não há forma anterior), nem dormindo ou em
  recuperação do Carinho.

---

## Sistema de progressão e digievolução — DOCUMENTAÇÃO OFICIAL v1.0

### Estágios e níveis

O jogo tem 6 estágios: **Bebê I, Bebê II, Criança, Adulto, Perfeito, Mega**.
Cada estágio tem sua própria progressão de níveis por EXP acumulada. A
digievolução é **opcional**: o jogador escolhe quando evoluir, desde que
tenha o nível mínimo, e pode ficar no estágio atual treinando para
fortalecer o Digimon.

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
- A barra de EXP da tela principal mostra o progresso para o **próximo
  nível** (rótulo `EXP {total} / {EXP do próximo nível}`); no nível máximo,
  a barra fica cheia / MAX.

### Dois contadores de EXP

- **EXP histórica:** tudo que o Digimon já ganhou na vida. Nunca é apagada
  nem reduzida — nem na digievolução, nem na de-digievolução. Serve para
  registrar a jornada.
- **EXP de progressão:** determina o nível atual. É **reiniciada para 0 na
  digievolução** (a nova forma começa no **Nv. 0**) e **também na
  de-digievolução** (novo ciclo).
- Os ganhos de EXP somam nos dois contadores ao mesmo tempo.

Formas de ganhar EXP: vencer o mini jogo (Modo Clássico: **principal +40
EXP, cada outro membro vivo +20 EXP**; Carta de Personagem: **principal +90
EXP, cada outro membro vivo +70 EXP**), vencer chefões (**+500 EXP por
lutador** na primeira vitória contra cada chefão, **+100 EXP** nas
seguintes), comer a comida favorita (**+10 EXP**, só o principal), Ursinho
(**+15 EXP**), Bola (**+5 EXP**) e itens de EXP (**+20/+50/+100/+1000**).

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

Os 7 atributos são **HP, SP, ATK, DEF, INT, SPD e SPI**. A partir do **Nv.
6**, o Digimon ganha **+10% nos atributos por nível**, até **50% no Nv.
10**, calculado sobre os atributos-base da forma atual:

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

O botão **Digievoluir** (dourado, no canto inferior direito do painel)
aparece quando o Digimon pode digievoluir. Ao clicar, abre um modal de
confirmação (com rolagem interna) mostrando a forma atual e a próxima forma
(com imagem e nome); se houver mais de uma opção (Pabumon e Poyomon têm 2–3
ramificações), o modal mostra todas para escolher, com uma pré-selecionada,
e mostra a prévia do bônus que será transferido. O botão nunca aparece no
Mega e fica indisponível enquanto a equipe dorme ou o Digimon está na
recuperação do Carinho 0.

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
Trunfo: vence quem tiver o maior **TOTAL** nas cartas. O botão **"i"** no
topo da tela do mini jogo abre o modal **Regras do Card Battle**, com todas
as regras e mecânicas do modo.

### Modos de jogo

Ao clicar em **Treinar**, aparece um modal com as duas opções:

1. **Modo Clássico:** as 3 cartas do jogador e as 3 do adversário são
   sorteadas entre os 45 Digimon, com os **atributos base Lv.1** (sem
   bônus).
2. **Jogar Carta de Personagem:** os **membros elegíveis da equipe** entram
   na mão como cartas especiais (moldura dourada, faixa dourada só com
   **"Nv. X"**), usando os **atributos reais deles no início da partida**
   (base + crescimento + herdado, calculados pelo sistema de progressão):
   com 3 elegíveis, a mão é só a equipe; com 2 ou 1, o restante da mão é
   completado com cartas aleatórias base Lv.1. As cartas aleatórias e as do
   adversário não repetem as espécies que já estão na mão do jogador (se
   dois membros elegíveis forem da mesma espécie, os dois entram como
   cartas pessoais e essa espécie fica fora do sorteio). Os atributos das
   cartas de personagem são registrados num **snapshot no início da
   partida**: mudanças durante a partida não alteram as cartas.

**Quem participa:** nos dois modos, participam os membros **elegíveis** —
vivos, com **Energia acima de 10, Fome acima de 10 e Carinho acima de 5**,
sem estar em recuperação do Carinho, e com a equipe acordada. Membro
bloqueado (Energia/Fome em 10 ou menos, Carinho em 5 ou menos, em
recuperação ou morto) não vira carta de personagem e **não paga os custos**
da partida — mas, na vitória, **ganha EXP** como os demais. Se **nenhum**
membro estiver elegível, o Treinar fica indisponível (com explicação),
mesmo que o principal esteja bem — e vice-versa: dá para treinar mesmo com
o principal bloqueado, desde que outro membro esteja elegível. O
**principal** da partida é o membro selecionado no início dela (ele recebe
a EXP maior na vitória, mesmo se estiver bloqueado).

### As cartas e o TOTAL

- Cada jogador recebe **3 cartas** de tamanho fixo (112×248 px); **nenhuma
  carta se repete** na partida (6 espécies distintas).
- Só o jogador vê a própria mão. As cartas do adversário ficam viradas, mas
  o verso mostra a **cor do estágio, o ícone e o nome do atributo**.
- Cada carta mostra: nome, selo do estágio (só o nome em português), imagem
  do Digimon (mesmo não descoberto), ícone do atributo com o nome e o
  **TOTAL** em destaque. A cor muda conforme o estágio. As cartas **não**
  mostram o tipo nem os valores individuais (e a DEF não é exibida).

**TOTAL = HP + SP + ATK + DEF + INT + SPI + SPD**

- Usa os valores base Lv.1 do Grindosaur (ou os atributos finais do membro
  no modo Carta de Personagem).
- A **DEF entra** no cálculo (soma dos 7 atributos), embora não seja exibida
  na carta. É o mesmo TOTAL mostrado no modal **Status**.

### Rodadas e animação de batalha

- A partida é **melhor de 3 rodadas**. Em cada rodada, o jogador escolhe
  uma carta e clica em **Jogar**; o adversário joga uma carta aleatória.
- Ao clicar em Jogar, abre a **arena em modal** (~2 s, toque para pular;
  movimento reduzido pula a animação): os dois Digimon frente a frente com
  os GIFs existentes — **o atacante virado para a direita e quem recebe o
  ataque virado para a esquerda** —, o vencedor avança e acerta o perdedor,
  que treme com a explosão de impacto; no empate, os dois se chocam no meio
  e voltam. (Agumon, Birdramon, Hououmon e Devimon são virados para a
  esquerda no GIF original, então o espelhamento deles é invertido para o
  resultado sair certo.)
- Depois da animação, o modal de resultado da rodada mostra as duas cartas
  e o placar, com o botão **Próxima rodada** (na última, **Ver resultado**).
- Normalmente vence a rodada quem tiver o **maior TOTAL**.
- **Empate na rodada: ninguém pontua.**
- Vence a partida quem ganhar mais rodadas (placar maior em 3 rodadas).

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
decide o maior TOTAL. A legenda do ciclo (imagem à esquerda, texto à
direita) fica embaixo das mãos: *"Vacina >> Vírus / Vírus >> Dados / Dados
>> Vacina"*.

### Evolução temporária (só Carta de Personagem)

- Na carta de personagem selecionada aparece o botão dourado **"Evoluir
  (−10 Energia)"**. Vale **1 evolução por partida**, em **qualquer nível**.
- Custa **10 de Energia do membro, cobrados na hora**, e exige **Energia
  maior que 15**. Mega não tem a opção.
- **Pabumon e Poyomon escolhem o ramo** num modal.
- A carta passa a lutar como a forma evoluída até o fim da partida:
  atributos = base da forma nova × (1 + crescimento% do nível atual) +
  bônus herdados; o TOTAL é a soma dos 7; a vantagem de atributo usa o
  atributo da forma evoluída. A evolução toca a animação (~1,8 s) e a carta
  ganha o selo **"Evoluído"**.
- É **só visual/temporário**: a forma real, o nível, as EXPs, os bônus, o
  histórico e a coleção do membro não mudam, e a forma temporária **não
  marca descoberta**.
- Depois de usada, o botão Evoluir **continua visível, desabilitado e
  cinza**, sem texto de explicação (nos casos de Energia baixa e de Mega, o
  botão desabilitado mostra o motivo).

### Custos e bloqueios

- Toda partida **concluída** custa **−5 de Energia e −5 de Fome** para cada
  **participante** (membro elegível no início da partida), descontados **ao
  final** (vitória, derrota ou empate) — exceto o custo da evolução
  temporária (−10 de Energia), cobrado na hora. Membro bloqueado/morto não
  participa e **não paga nada**.
- **Perder** a partida custa também **−5 de Carinho** para os participantes
  (pode jogar um participante na recuperação do Carinho 0, e os custos
  podem matar um participante — a morte é individual, com substituição
  pelo slot).
- Empate custa Energia e Fome, mas não Carinho.
- **Sair no meio** da partida sem terminar não cobra nada nem dá EXP.
- O botão **Treinar é bloqueado** quando **nenhum** membro está elegível.
- Se, ao fim de uma partida, **qualquer membro vivo** estiver com Energia
  ou Fome em 10 ou menos (ou Carinho em 5 ou menos), o jogo **volta
  automaticamente e imediatamente** para a tela principal, **sem mostrar a
  tela de resultado**, com um aviso nomeando quem está baixo.
- **Jogar de novo** (revanche) repete **o mesmo modo** sem mostrar o modal
  de modo, reavaliando tudo: o principal passa a ser o selecionado no
  início da revanche, e se houver membro baixo ou nenhum elegível, a
  revanche **não começa** e o jogo volta à tela principal.
- As regras completas estão no ícone **"i"** no topo da tela do mini jogo.

### Recompensas (só na vitória)

| | Modo Clássico | Carta de Personagem |
|---|---|---|
| EXP do principal | **+40** | **+90** |
| EXP de cada outro membro vivo | +20 | +70 |
| Comidas | 1 (50%), 2 (30%) ou 3 (20%), tipos aleatórios (Carne, Cenoura, Frutas) | igual |
| Brinquedos | 0 (40%), 1 (40%) ou 2 (20%), tipos aleatórios (Ursinho, Bola) | igual |

**Drops exclusivos da vitória no modo Personagem** (sorteios independentes,
no máximo 1 de cada por partida; derrota, empate e Modo Clássico nunca
dropam):

- **Item de EXP:** 40% EXP 20 · 25% EXP 50 · 10% EXP 100 · 2% EXP 1000 ·
  23% nada — vai para o estoque de itens.
- **Item de batalha:** 15% HP +200 · 15% SP +50 · 70% nada — vai para o
  estoque de itens de batalha.

A EXP da vitória vai para **todos os membros vivos, inclusive os
bloqueados** que não participaram; comidas, brinquedos e itens vão para o
**estoque compartilhado**. Derrota e empate **não dão recompensa**. A EXP
soma na EXP de progressão e na EXP histórica de cada membro.

### Tela de resultado

Ao terminar a partida, as mãos, o texto "sem cartas restantes" e a caixa do
ciclo de atributos somem; ficam o placar, o título, o subtítulo e os
botões **Jogar de novo** e **Voltar**.

- **Vitória:** caixa **"Vitória"** dourada e brilhante com as linhas de
  recompensa agrupadas (uma linha de EXP **por membro**, com nome e valor —
  o principal marcado com "(principal)" —, uma linha por comida/brinquedo
  ganho e as linhas dos drops de itens, quando houver).
- **Derrota:** caixa **"Derrota"** com borda vermelha e a linha dos
  participantes **"−5 de Carinho"**.
- **Empate:** texto **"EMPATE — …"**, sem recompensa.

Na regra do retorno automático (membro baixo ao fim da partida), a tela de
resultado é pulada.

---

## Modo Batalha (chefões)

Terceiro modo do jogo, pelo menu lateral (☰ → **Batalha**, botão
destacado). Batalhas por turnos de **3 Digimon contra 1 chefão** com barra
de HP própria. O botão **"i"** no canto superior direito da tela abre o
modal **Regras da Batalha** com todas as regras do modo.

### Desbloqueio e entrada

- O modo **abre quando os 3 espaços da equipe estão liberados** (slot 2 com
  um Criança, slot 3 com um Adulto); antes disso, a tela mostra só a
  explicação do bloqueio. Não dá para lutar com a equipe dormindo.
- A tela do modo mostra **só o card do chefão** (imagem, nome, linha de
  estágio/atributo e o selo **"Já vencido"** quando ele já foi derrotado) e,
  ao lado, um box **"Em breve"** para os próximos chefões.
- Tocar no chefão abre um **modal com a seleção dos 3 lutadores** e os
  botões **Batalhar** (liberado só com a escolha completa e válida) e
  **Voltar** (fecha sem começar; o ✕ e tocar fora fazem o mesmo).

### Lutadores

- Escolha **exatamente 3** entre a **equipe e o Banco**.
- **Bloqueados** (Energia ≤ 10, Fome ≤ 10 ou Carinho ≤ 5), **mortos**,
  espaços vazios e slots travados **não podem** ser escolhidos — o motivo
  aparece na linha. Com menos de 3 elegíveis, não dá para lutar (com
  explicação).
- Quem veio do **Banco volta para o Banco** depois da batalha, com o
  resultado aplicado (EXP e, na derrota, a penalidade).

### A batalha

- Batalha contínua por turnos. Cada aliado e o chefão têm **barra de HP**;
  os aliados também têm **barra de SP**. HP e SP de batalha começam
  **cheios**: o máximo é o atributo final (HP/SP) de cada um.
- **Ordem dos turnos:** a cada rodada, sorteio **ponderado pela SPD** sem
  repetição entre os participantes vivos — cada um age **1 vez por
  rodada**; a fila é refeita a cada rodada.
- **Ações do aliado no turno dele:**
  - **Ataque Básico:** físico, multiplicador 1,00×, sem custo de SP.
  - **Especial:** a habilidade assinatura do Digimon (a do Grindosaur),
    física (ATK contra DEF) ou mágica (INT contra SPI), custando o **custo
    de SP do Grindosaur** quando ele é conhecido (ver Ressalvas de dados);
    sem SP suficiente, fica indisponível.
    Multiplicador pela potência da habilidade: **≤45 Fraca 1,25× · 46–69
    Média 1,50× · 70–90 Forte 2,00× · 91+ Suprema 2,50×**.
  - **Itens:** usar um item de batalha (consome o turno).
  - **Digievoluir:** evolução temporária (ver abaixo).
- **Dano** (arredondado **para cima**): físico = ATK final × 100 ÷ (100 +
  DEF final do alvo) × multiplicador; mágico = INT final × 100 ÷ (100 +
  SPI final do alvo) × multiplicador. **Vantagem de atributo dá +20%** de
  dano (Vacina > Vírus > Dados > Vacina; Livre/Sem dados neutros). **Sem
  penalidade por desvantagem.**
- Os efeitos secundários das habilidades dos aliados (veneno, debuffs)
  **não** estão nesta versão — os especiais dos aliados causam só dano. A
  exceção é o **Death Claw do chefão**, com os efeitos mantidos (abaixo).
- **Animação:** cada ação de ataque abre a **arena em modal** (fundo
  escuro, GIFs frente a frente — aliado sempre à esquerda e chefão sempre à
  direita, o chefão maior —, nomes, "VS" e "Toque para pular"); quem ataca
  avança e acerta, o alvo treme com a explosão de impacto (maior nos
  especiais), quem cai mostra **"Caiu!"**, a cura do Death Claw brilha em
  verde no chefão e usar um item abre um modal breve de brilho de cura.
  Tocar pula aquela ação; movimento reduzido resolve sem o modal. Os
  botões ficam travados durante o modal e retomar uma batalha após
  recarregar não repete animações. É só visual: os danos são os mesmos.
- O **registro** da batalha fica no modal **Registro** (botão com ícone de
  pergaminho): as mesmas linhas de log, com rolagem interna, abrindo na
  linha mais nova. Abrir/fechar não avança turnos.

### Evolução temporária na Batalha

- Espelha a do Card Battle: no turno de um lutador, o botão dourado
  **"Digievoluir (−10 Energia)"** evolui aquele lutador — **consome a ação
  do turno dele**.
- Vale **1 evolução por batalha para a equipe toda** (depois do uso, o
  botão continua visível, desabilitado e cinza para todos, sem texto de
  explicação). Custa **10 de Energia cobrados na hora** do membro real
  (inclusive se ele veio do Banco) e exige **Energia maior que 15** (com 15
  ou menos, é bloqueado sem consumir o turno nem a evolução da batalha).
  Vale em **qualquer nível**; **Mega** não tem a opção; quem caiu não
  evolui.
- **Pabumon e Poyomon escolhem o ramo** num modal. A transformação toca a
  animação de evolução na arena ("EVOLUÇÃO!") e o lutador ganha o selo
  **"Evoluído"** até o fim da batalha.
- Atributos de batalha da forma evoluída = base da forma nova × (1 +
  crescimento% do nível atual) + bônus herdados. Os **máximos** de HP/SP
  viram os da forma evoluída, mas os **valores atuais não mudam**; o
  especial, o atributo e a SPD passam a ser os da forma nova.
- É **totalmente temporário**: no fim da batalha (vitória, derrota ou
  desistência), forma real, nível, EXPs, bônus, histórico e coleção ficam
  intocados, e a forma temporária **não marca descoberta**.

### O chefão Devimon

- **Devimon** (Adulto, Vírus, Nº 156), da linha do Kuramon. Stats base do
  Grindosaur Lv.1: HP 693, SP 392, ATK 375, DEF 200, INT 420, SPI 295,
  SPD 240 (total 2615).
- **Especial: Death Claw** (Trevas, físico, potência 65, **custo 95 SP**),
  com os efeitos do jogo original mantidos **para o chefão**: recupera HP
  igual a uma % do dano causado e causa **+20% de dano contra alvos Holy**
  (linhas de Angel/High Angel/Seraph e Holy Beast — a linha do Angemon e o
  Hououmon).
- **Comportamento:** **alterna** ataque básico e especial a cada ação dele;
  o alvo é um **aliado vivo aleatório**; ele **nunca recupera SP**; se o SP
  não pagar o especial no turno do especial, ele usa o básico.
- **Força do chefão (tuning "Opção B"):** HP **4158**, ATK **938**, INT
  **1050**, DEF **300**, SPI **443**, SP **800**, SPD **240**; o Death Claw
  dele é **Forte (2,00×)** e cura **30%** do dano. O Devimon **jogável**
  (linha do Kuramon) usa os stats base e o Death Claw normal (potência 65 →
  Média 1,50×, sem cura).
- A lista de chefões é aberta: novos chefões serão adicionados com o tempo,
  cada um liberando o Bebê I da sua linha.

### Fim da batalha

- **Vitória:** o HP do chefão chega a 0. **Derrota:** os 3 aliados caem.
- **Derrota não mata:** Energia, Fome **e** Carinho de cada lutador caem
  para o **teto de 30** (quem está acima cai para 30; quem já está abaixo
  fica como está — a penalidade nunca levanta uma barra). Vale também para
  lutadores do Banco.
- **Desistir** no meio (com confirmação): sem penalidade e sem recompensa.
- **Recompensas:**
  - **Primeira vitória sobre o chefão:** libera o **Bebê I da linha dele**
    como inicial (Devimon → **Kuramon**), **+1 item EXP 1000**, **+10
    comidas aleatórias**, **+10 brinquedos aleatórios**, **+2 itens
    HP +200**, **+2 itens SP +50** e **+500 EXP para cada lutador** (nos
    dois contadores).
  - **Vitórias seguintes:** **+1 item EXP 100**, **+5 comidas**, **+2
    brinquedos**, **+1 item HP +200**, **+1 item SP +50** e **+100 EXP para
    cada lutador**.
  - Na tela de vitória, cada item ganho é uma **linha própria começando
    com a imagem do item** (comidas e brinquedos separados por tipo com
    quantidades, o orbe do item de EXP, os orbes de HP/SP e, na primeira
    vitória, a linha dourada do Kuramon com a imagem dele); a linha de EXP
    dos lutadores é só texto. A tela de derrota não muda.

### Itens de batalha (HP +200 e SP +50)

- **HP +200** (orbe vermelha) e **SP +50** (orbe azul) — nomes e imagens
  provisórios. Estoque compartilhado, começando em 0.
- Usáveis **só nas batalhas de chefão**: na ação **Itens** do turno de um
  aliado, escolher o item e o alvo — **qualquer aliado vivo** (inclusive ele
  mesmo). Usar **consome a ação daquele Digimon no turno**, **não revive**
  quem caiu e **não passa do máximo** de HP/SP. Com estoque 0, fica
  desabilitado. Item usado **não volta**, mesmo se a batalha for perdida ou
  abandonada.
- **Origens (as duas):** drop na vitória do Card Battle no modo Personagem
  (sorteio independente: 15% HP +200, 15% SP +50, 70% nada, máx. 1 por
  partida, com linha própria na tela de vitória) e recompensas de chefão
  (+2 de cada na primeira vitória, +1 de cada nas seguintes).
- No modal **Itens** eles aparecem no fim da lista como linhas de consulta.

### Ressalvas de dados

- Nesta versão standalone, os **custos reais de SP** documentados são os de
  três habilidades — Pepper Breath do Agumon (55), Death Claw do Devimon
  (95) e Darkness Claw do Beelzemon (210); todas as outras usam o **custo
  reserva de 30% do SP máximo** do lutador. **Hououmon e Palmon** (sem
  potência publicada em lugar nenhum) lutam na categoria **Média (1,50×)**
  por padrão. O Mad Dog Fire do Astamon (potência 25 × 3 acertos no
  original) conta como um golpe só de potência total 75 (Forte).

---

## Linhas evolutivas (45 Digimon)

1. Botamon → Koromon → Agumon → Greymon → MetalGreymon → WarGreymon
2. Punimon → Tsunomon → Gabumon → Garurumon → WereGarurumon → MetalGarurumon
3. Pabumon → Motimon → Tentomon → Kabuterimon → MegaKabuterimon → HerculesKabuterimon
4. Pabumon → Yokomon → Biyomon → Birdramon → Garudamon → Hououmon
5. Pabumon → Tanemon → Palmon → Togemon → Lillymon → Rosemon
6. Poyomon → Bukamon → Gomamon → Ikkakumon → Zudomon → Vikemon
7. Poyomon → Tokomon → Patamon → Angemon → MagnaAngemon → Seraphimon
8. Kuramon → Pagumon → Impmon → Devimon → Astamon → Beelzemon

Pabumon se divide em 3 (Motimon, Yokomon, Tanemon) e Poyomon em 2 (Bukamon,
Tokomon). A linha do Kuramon é linear e o Kuramon só vira inicial depois da
primeira vitória sobre o chefão Devimon. Os atributos base Lv.1 de cada
Digimon vêm do
[Grindosaur](https://www.grindosaur.com/en/games/digimon-story-time-stranger/stats)
(Digimon Story: Time Stranger) e estão embutidos em `app.js`.

## Arquivos do projeto

```
ST-Digimon/
├── index.html    # estrutura da página
├── styles.css    # visual: menus estilo Digimon World 3 (fundo de circuito
│                 # azul-marinho, bordas duplas ciano, números laranja,
│                 # pedestal em losango magenta)
├── app.js        # toda a lógica do jogo + dados dos 45 Digimon
├── README.md     # este arquivo (regras completas)
└── assets/       # imagens e GIFs (ver abaixo)
    ├── *.gif     # 45 GIFs animados dos Digimon (fundo transparente)
    ├── comida-carne.png, comida-cenoura.png, comida-frutas.png
    ├── brinquedo-ursinho.png, brinquedo-bola.png, agua.png
    ├── exp-orb.png, hp-orb.png, sp-orb.png  # orbes provisórios dos itens
    └── atributo-vacina.png, atributo-virus.png, atributo-dados.png,
        atributo-sem-dados.png, ciclo-atributos.png
```

Os GIFs e as imagens foram enviados pelo autor do projeto e são usados
exatamente como enviados (sem edição). Os GIFs são usados na tela principal,
na escolha do inicial, na coleção, nos detalhes, no histórico, no Banco, nas
cartas do mini jogo e nas arenas e telas de digievolução, batalha e morte.
As imagens fora da tela (coleção, Banco, histórico, modais) carregam sob
demanda (lazy-load) e têm texto alternativo com o nome do Digimon ou do
item; a silhueta dos não descobertos continua sem nome.

## Observações

- O jogo é em português e funciona totalmente offline depois de baixado
  (usa só fontes do sistema e arquivos locais, sem nenhuma dependência de
  internet).
- Não há backend, contas ou multiplayer: tudo acontece no navegador de quem
  joga.
- A versão do Muse é a versão principal do projeto; esta versão standalone
  é uma cópia para publicação. Melhorias futuras na versão do Muse
  precisam ser portadas manualmente para cá.
