# Portuguese glossary (Glossário de português)

Every Portuguese string follows this table. If a term changes, change it here first, then everywhere.
`docs/LOCALES.md` explains the files and checks; `docs/GLOSSARY.es.md` and `docs/GLOSSARY.tr.md` are
the Spanish and Turkish counterparts.

Target: Brazilian Portuguese (pt-BR), the way Brazilian tech people, tech press and mobile games
write. It also serves Portugal for now, so strongly regional slang is kept to the jokes where it
pays off ("moleza", "cara de pau"), and nothing depends on a word a Portuguese reader would not
know. Brazilian spelling (Acordo Ortográfico de 1990, Brazilian variant): "ação", "ótimo",
"econômico", "registro", "time" for team only in sports talk (we write "equipe").

The tone is the English one: dry, quick, a little mean about the industry, never about the player.
A joke that only works in English is replaced by a Portuguese joke of the same length and tone,
never translated word for word and never explained. Headlines are written like Brazilian tech
headlines (present tense, no article at the start: "Lab X lança modelo e promete AGI até sexta").

## Big decisions

- **Hype stays "Hype".** Brazilian tech press, startup people and gamers all say "hype" ("tá no
  hype", "o hype passou") and even the verb "hypar". No Portuguese word is a currency you spend:
  "expectativa" and "badalação" are long and are not things you buy with. Masculine: "o Hype",
  "muito Hype", "falta Hype". Capitalised when it is the resource, like Dinheiro and Computação.
  Verb (Garage launch plan): "Hypar".
- **Cash becomes "Dinheiro".** The everyday word, understood in Brazil and Portugal. "Caixa" (the
  finance word) is shorter but, capitalised on its own, reads as the name of a real Brazilian bank,
  and the content rules forbid local banks; "grana" is Brazilian slang only. Masculine: "falta
  Dinheiro".
- **Compute becomes "Computação".** What the Brazilian press writes ("poder de computação", "custo
  de computação"). "Cômputo" exists but means a tally ("o cômputo dos votos"). Feminine. It is 10
  letters, as long as the Turkish "İşlem gücü", which fits the top strip.
- **AGI stays "AGI".** "IAG" (inteligência artificial geral) exists, but tech people and most news
  write "AGI". Feminine, as "inteligência": "a AGI", "chegar à AGI". "AI" in running text is
  always "IA" (the only form used in Portuguese).
- **"Lab" stays "lab"** (plural "labs", masculine: "o lab", "os labs"). Brazilian tech people say
  "os labs de IA"; "laboratório" is too long for labels and is used only where there is room and
  it reads better.
- **"Data center" stays "data center"** (masculine, plural "data centers"). It is what Brazilian
  companies and press say; "centro de dados" is understood but rarer and longer.
- **The player is "você".** Informal, singular, everywhere; never "tu" (regional, and conjugation
  differs between Brazil and Portugal), never "o senhor". Possessives "seu/sua" always mean the
  player's.
- **Buttons are infinitives.** Brazilian game and app UIs label actions with the infinitive
  ("Jogar", "Continuar", "Comprar", "Lançar", "Fechar"), so every button, chip and menu item does.
  Instructions in running text (tutorial, hints) use the imperative of "você" ("Toque numa
  região", "Escolha uma vantagem", "Construa um data center"). Exclamations inside the fiction can
  use the spoken form ("Lança logo!").
- **Parody names are never translated.** MVIDIA, NopenAI, Zlaude, Germini, ChatJPT, DeepSleek,
  Llamarama, Applause Intelligence, Amazoom Cloud, Moogle, Feta, LeaderBored, the four rival labs,
  the newspaper names, the model names (VibeOracle 3.5 ...) and the game's name "Benchmaxxing"
  keep their exact spelling. The default lab name "Garage Mind Labs" is a name too and stays.
  Grammar goes around them: Portuguese contracts prepositions with articles (de + o = do, em + a =
  na), and an article depends on a name's gender, so a name never gets an article: "o chip da
  MVIDIA" is written "o chip MVIDIA" or "chip de MVIDIA" (bare "de", no contraction).
- **Never a real company, product or person,** and no local ones added (no Brazilian banks, telcos,
  apps, football clubs, TV channels or celebrities). The Jest parody test is case-sensitive and
  includes ordinary words: a capitalised "Meta" is never written (we use "objetivo" or "alvo";
  lower-case "meta" mid-sentence is avoided too, to be safe). "Caixa" and "Globo" are avoided
  capitalised for the same reason (a bank, a TV network).
- **Placeholders** (`{lab}`, `{region}`, `{model}`, `{amount}`, `{rival}` ...) are kept exactly.
  Portuguese agrees articles and adjectives with gender and number, and contracts prepositions with
  articles (do/da/no/na/ao/à). A variable can be masculine or feminine, singular or plural, so it
  never takes an article, a contracted preposition or an agreeing adjective or participle:
  - as the subject at the start: "{lab} lança um modelo em {region}." (no article before it);
  - after a bare preposition: "em {region}", "de {lab}", "para {rival}", "com {model}" (never
    "no {region}", "do {lab}", "ao {rival}");
  - after a noun that carries the grammar: "a região {region}", "o lab {lab}", "o modelo {model}";
  - after a colon or a dash: "Banido em {region}: {lab}".
  Participles that would agree with a variable are avoided: "{lab} foi comprado por {rival}"
  becomes "{rival} compra {lab}"; "{lab} está banido" becomes "Veto a {lab} em {region}" or
  "{lab} leva ban em {region}". Numbers in `{count}` / `{amount}` sit next to a noun that is fine in
  the plural, or after a colon ("Unidades: {count}"), or with "×".
- **Gender-neutral writing.** The player and founders can be anyone. We avoid adjectives that
  agree with the player ("Você está pronto" becomes "Tudo pronto"; "Bem-vindo" becomes "Boas-vindas").
  Roles are written with epicene words or collective nouns ("a equipe", "o pessoal", "quem fundou",
  "a liderança", "a pessoa"). Founder types use epicene names (see Founders). Rivals are labs,
  masculine as things ("os labs rivais"). "Usuários" is the generic masculine plural, standard in
  Brazilian apps.
- **Numbers:** see the table at the end. We changed the `pt` units from K / M / B / T to
  mil / mi / bi / tri, and the dollar sign goes before the amount ("$850 mi").
- **Casing:** text shown in capitals is upper-cased in code (`src/ui/locale/casing.ts`); JavaScript's
  default mapping is right for Portuguese (ã → Ã, ç → Ç, ê → Ê), so `casing: 'default'`. Portuguese
  keeps its accents in capitals (URGENTE, EM APURAÇÃO). Titles, labels and buttons use sentence
  case (only the first word and names capitalised), never English title case.
- **Punctuation:** curly quotes “…” for quoted speech and titles (Portuguese typography, and no
  escaping in JSON); no space before ! ? : (that is French). Thousands and decimals are never typed
  into strings.
- **Perks with amounts** are written "{hype} inicial: {amount}" / "{cash} inicial: {amount}" ("Dinheiro
  inicial: $81 mi"): "Começa com $81 mi de Dinheiro" wrapped on the founder card.
- **Length:** Portuguese runs 20 to 35 % longer than English. Labels, chips, tabs and the top strip
  are written as short as the English, with the shorter synonym: "Comprar" not "Comprar melhoria",
  "Fatia" not "Participação de mercado", "Jornal" not "Notícias", "Pódio" not "Classificação".
  Short forms used where very tight are listed in the tables.

## Core terms

| English | Português | Note |
| --- | --- | --- |
| Hype | Hype | Kept, masculine. See above |
| Cash | Dinheiro | Masculine |
| Compute | Computação | Feminine; "comput." never: write around it |
| Model (tier) | Modelo | |
| Tier | Nível | "Nível {tier}"; "Nív. {tier}" where very tight |
| Regulation (meter) | Regulação | Regulators = "reguladores", "órgãos reguladores" |
| Backlash (meter) | Rejeição | Public backlash = "rejeição pública"; "a opinião pública vira" |
| Rival AGI (meter) | AGI rival | |
| Rival labs | Labs rivais | |
| Data centre | Data center | Masculine, plural "data centers" |
| Users | Usuários | "{amount} usuários" |
| Region | Região | |
| Home region | Região sede | "Sede" on the chip |
| Market share | Fatia de mercado | The Brazilian press word; "fatia" alone where tight |
| World share | Fatia mundial | |
| Ban / banned | Ban / banido | Map stamp: BANIDO. "Banir" is what Brazilians say of apps ("app banido"); shorter than "proibido" |
| Event (card) | Evento | |
| Headline | Manchete | |
| BREAKING | URGENTE | The Brazilian TV and news-site kicker |
| EXCLUSIVE | EXCLUSIVO | |
| DEVELOPING | EM APURAÇÃO | The Brazilian newsroom phrase for a story still being checked |
| Moment (tap bubble) | Bolha | Good ones are "oportunidades", bad ones "ameaças". "Bolha" also winks at the AI bubble ("a bolha da IA") |
| Achievement | Conquista | Standard in Brazilian games and stores |
| Score | Pontuação | "Pontos" where tight |
| Day | Dia | "Dia 12" |
| Speed / Pause | Velocidade / Pausar | |
| Tutorial / How to play | Tutorial / Como jogar | |
| Benchmark | benchmark | Kept, as Brazilian tech people say it (plural "benchmarks") |
| GPU, token, prompt | GPU, token, prompt | Kept. "a GPU", "as GPUs" (Brazilian press adds the s) |
| Open weights | Pesos abertos | "Abrir os pesos" |
| Alignment / safety | Alinhamento / segurança | |
| Lobbying | Lobby | "fazer lobby"; lobbyists = "lobistas" |
| Upgrade | Melhoria | Node, upgrade |
| Launch (in a region) | Lançar / lançamento | |
| Build (a data centre) | Construir | |
| Investors | Investidores | |
| Startup | startup | Kept, feminine ("a startup") |
| Leaderboard | Ranking | |
| Demo | Demo | Feminine |
| Run (one game) | Partida | |

## The three routes (trees)

| English | Português | Note |
| --- | --- | --- |
| Trees (tab) | Árvore | The rail fits five or six letters; "Árvores" in running text |
| Map (tab) | Mapa | |
| News (tab) | Jornal | "Notícias" is too wide for the rail |
| Race (tab) | Pódio | The standings tab; "Corrida" is too wide for the rail |
| Capability | Poder | The tree tab fits about eight capitals beside its count ("PODER 7/12"); "Capacidade" was cut off. Models, GPUs, chips, robotics: raw power |
| Reach | Alcance | |
| Shadow | Sombra | |
| Node / upgrade | Melhoria | Owned state on a tile: "Ativa" ("Comprada" did not fit the tile); in the sheet and buttons "Comprada" |
| Requires | Requer | "Requer: {nodes}" |

## Endings

| English | Português |
| --- | --- |
| AGI (win) | AGI |
| Monopoly | Monopólio |
| Dependence ("the world runs on you") | Dependência |
| Banned worldwide | Banido no mundo todo |
| Public revolt | Revolta popular |
| Rival reached AGI | Um rival chegou à AGI |

## Founders

Founder types are named with epicene words, since the player can be anyone.

| English | Português | Note |
| --- | --- | --- |
| The Researcher | A Sumidade | "Uma sumidade" is a top expert of any gender, with a touch of irony |
| The Hustler | Cara de Pau | Epicene ("o/a cara de pau"): brazen, shameless and a little admired, exactly the hustler |
| The Insider | Porta Giratória | Brazilian political term for officials who move into the industry they regulated |

## Difficulty

The level cards fit about nine capitals, and the name limit is 14 characters.

| English | Português | Note |
| --- | --- | --- |
| Sandbox | Moleza | "Easy-peasy": what Brazilian players call an easy level ("Caixa de areia" did not fit) |
| Frontier | Fronteira | As in "modelos de fronteira", "lab de fronteira" |
| Arms Race | Escalada | "Corrida armamentista" does not fit; "escalada" is the word for an arms race heating up |
| Hard Takeoff | Pesadelo | "Modo pesadelo", the usual game word for the hardest level; "Decolagem brusca" (the AI-safety term) did not fit |
| Difficulty | Dificuldade | |
| Sprint (run length) | Rápida | "Partida rápida" in running text |
| Full run (run length) | Completa | "Partida completa" in running text |

## Garage (idle mode)

| English | Português | Note |
| --- | --- | --- |
| Garage | Garagem | |
| Race (mode) | Corrida | |
| Modes | Modos | |
| tokens | tokens | Kept, as Brazilian AI people say it |
| Tap | Toque | Imperative in instructions; "Tocar" on a button |
| Build (tab) | Montar | |
| Upgrades | Melhorias | |
| Ship (a model) | Lançar | "Ship it" = "Lança!" (spoken imperative inside the fiction) |
| Generation / next model | Geração / próximo modelo | |
| Lab Rep | Reputação | "Rep." where very tight |
| Perk | Vantagem | |
| Combo | Combo | |
| Golden moment | Momento dourado | |
| Away earnings | Ganhos offline | "offline" is what Brazilian idle games say |
| Owned | Você tem | "Você tem {count}"; "Tem: {count}" where tight |
| Stage (where the lab lives) | Fase | "Abre na fase {stage}": the article goes on "fase", never on the name |
| The Garage / The Office / The Data Centre | Garagem / Escritório / Data Center | Stage names, no article |
| The Company Town | Cidade-Empresa | The Brazilian term for a company-built town |
| Latent Space | Espaço Latente | The ML term in Portuguese |
| Training run | Treino | "Rodada de treino" in running text |
| Candidate (model) | Candidato | |
| Slot | Vaga | |
| Keep / Swap in / Scrap | Manter / Trocar / Descartar | |
| Rarity: Weekend Project / Series A / Frontier / Allegedly Sentient | Projeto de fim de semana / Série A / Fronteira / Supostamente senciente | "Série A" as in startup funding. If a chip ever cuts the first one, "Projeto de fds" is the short form |
| Staff | Equipe | |
| Research / Product / Safety (lanes) | Pesquisa / Produto / Segurança | |
| Helpers / townsfolk | Ajudantes / moradores | |
| Auto-buy | Compra automática | "Auto" on tight chips |
| Lab happening | Ocorrência | |
| Incident | Incidente | |
| Ship day | Dia de lançamento | Steps: Dia do benchmark, Urgente, Dia do lançamento |
| Launch (plan) | Lançamento | |
| Hype it / Play it safe / Open the weights | Hypar / Jogar seguro / Abrir os pesos | |
| Milestone | Marco | |
| Model names (VibeOracle 3.5 ...) | Unchanged | Never translated |
| Away storage | Depósito offline | "Depósito" alone in the header chip; "Depósito cheio" |
| Daily mission(s) | Missão(ões) diária(s) | "Missões" on the button |
| Claim (a reward) | Resgatar | Button "Resgatar"; done state "Resgatado". The Brazilian game word |
| Daily crate | Caixa diária | Lower case, never alone and capitalised |
| Streak | Sequência | |
| Day off | Folga | |
| Paradigm Shift | Mudança de Paradigma | |
| Moats (the Paradigm currency) | Fossos | "Fosso competitivo" is the Brazilian business term; capitalised as a currency, like Hype |
| Paradigm tree | Árvore de paradigma | |

## Daily challenge and front page

| English | Português | Note |
| --- | --- | --- |
| Daily challenge | Desafio diário | "Diário" alone on buttons and in the share text |
| Streak | Sequência | "Sequência 3", "Melhor sequência" |
| Practise again | Treinar de novo | Practice run: "treino", "não conta" |
| Twist (of the day) | Reviravolta | Mostly the twist's name alone |
| Share / Copied | Compartilhar / Copiado | |
| Front page | Capa | Edition = "edição" |
| Market weather | Clima do mercado | |
| Market share (box) | Fatia de mercado | |

Front-page templates are written for Portuguese, not translated line by line; placeholders stay
free of agreement. Newspaper names are parodies of the genre, never real papers: they follow the
Brazilian naming pattern ("Diário do Prompt", "Correio da Alucinação", "Gazeta Latente") and avoid
every word that is a real paper's name on its own ("Folha", "Estado", "Globo").

## Numbers

Set in `src/ui/locale/registry.ts`, listed in `docs/LOCALES.md`.

| What | English | Português | Note |
| --- | --- | --- | --- |
| Decimal | 0.5 | 0,5 | Accepted |
| Thousands | 2,526 | 2.526 | Accepted (the Brazilian norm) |
| Percent | 43% | 43% | Accepted (no space, as in Brazilian apps and news) |
| Thousand / million / billion / trillion | K / M / B / T | mil / mi / bi / tri | Changed. See below |
| Bigger (idle) | Qa, Qi, Sx ... | Qa, Qi, Sx ... | Kept in every language |
| Cash (dollars) | $850M, $1.2B | $850 mi, $1,2 bi | Changed: dollar sign before the amount. See below |
| Hours, minutes, seconds | 3h 12m, 4m 05s | 3h 12m, 4m 05s | Accepted: h, m, s are also the Portuguese letters (hora, minuto, segundo) |
| Days (durations) | 2d 4h | 2d 4h | Accepted: d is also "dia" |

**Why mil / mi / bi / tri.** In Brazil "bilhão" is 10^9 and "trilhão" 10^12 (short scale), so the
English letters would not be wrong in Brazil, but no Brazilian writes "1,2 B": the press, banks and
apps all write "mil", "mi", "bi" and "tri" ("R$ 1,2 bi", "US$ 850 mi", "3,4 mi de usuários"). They
are at most three letters, as the registry requires, and cannot be misread. (In Portugal "bilião"
is 10^12, which is one more reason not to write a bare "B".)

- **Thousand: mil** ("12,3 mil", "1,2 mil usuários"). Two letters longer than "K", but "K" for
  thousand reads as gamer slang in Brazil and "mil" is what everyone writes.
- **Million: mi.** **10^9: bi.** **10^12: tri.** Universal in the Brazilian press.

**Why the dollar sign before the amount.** Brazilian money is always written with the sign first
("R$ 10", "US$ 850 mi"). "850 mi $" looks foreign to a Brazilian reader; "$850 mi" reads as a
shortened "US$ 850 mi". The format code writes no space after a sign that comes first, so it is
"$850 mi", which matches what Brazilian startup and finance posts write.
