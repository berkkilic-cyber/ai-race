# Spanish glossary (Glosario de español)

Every Spanish string follows this table. If a term changes, change it here first, then everywhere.
`docs/LOCALES.md` explains the files and checks; `docs/GLOSSARY.tr.md` is the Turkish counterpart.

Target: neutral international Spanish that reads naturally in Mexico, Spain and the rest of Latin
America. Where the two sides differ we prefer the Latin American word, and we avoid words that are
strongly marked for one country ("ordenador" / "computadora", "móvil" / "celular", "coche" / "carro",
"vale", "chévere", "padre", "guay"): we write around them ("teléfono", "equipo", "auto" only if
unavoidable). No "vosotros", no voseo.

The tone is the English one: dry, quick, a little mean about the industry, never about the player.
A joke that only works in English is replaced by a Spanish joke of the same length and tone, never
translated word for word and never explained.

## Big decisions

- **Hype stays "Hype".** Spanish-language tech press, startup Twitter and gamers all say "hype"
  ("el hype", "hay mucho hype", "hypear"). No Spanish word works as a currency: "expectación" and
  "revuelo" are long and are not something you spend. It is masculine: "el Hype", "mucho Hype".
  Capitalised when it is the resource, like Cash and Compute. Verb (Garage launch plan): "Dale hype".
- **Cash becomes "Dinero".** The everyday word, understood everywhere. "Efectivo" is too long for the
  top strip and means banknotes; "Caja" (the accounting word) reads as "box"; "cash" is slang in some
  countries only. Masculine: "mucho Dinero", "te falta Dinero".
- **Compute becomes "Cómputo".** What Spanish-speaking tech people and the press say ("capacidad de
  cómputo", "comprar cómputo"). Masculine.
- **AGI stays "AGI".** "IAG" (inteligencia artificial general) exists, but tech people and most news
  write "AGI". It takes the feminine article, as "inteligencia" does: "la AGI", "llegar a la AGI".
  "AI" in running text is always "IA" (the only form used in Spanish).
- **"Lab" stays "lab"** (plural "labs", masculine: "el lab", "los labs"). Spanish tech people say "los
  labs de IA"; "laboratorio" is too long for labels and appears only where the text is roomy and it
  reads better.
- **The player is "tú".** Informal, second person singular, everywhere, never "usted", never "vos" or
  "vosotros". Buttons are tú imperatives: "Construye", "Compra", "Lanza", "Continúa". Where a button
  is very tight an infinitive or a noun is acceptable ("Comprar", "Más").
- **Parody names are never translated.** MVIDIA, NopenAI, Zlaude, Germini, ChatJPT, DeepSleek,
  Llamarama, Applause Intelligence, Amazoom Cloud, Moogle, Feta, LeaderBored, the four rival labs,
  the newspaper names, the model names (VibeOracle 3.5 ...) and the game's name "Benchmaxxing" keep
  their exact spelling. Grammar goes around them: an article only where Spanish needs one and it
  does not depend on the name ("el chip de MVIDIA", "la gente de NopenAI").
- **Never a real company, product or person,** and no local ones added (no local banks, telcos,
  apps, football clubs or celebrities). The Jest parody test is case-sensitive and includes ordinary
  words: a capitalised "Meta" at the start of a sentence is never written ("objetivo" instead); "HAL"
  and "Turing" are avoided too.
- **Placeholders** (`{lab}`, `{region}`, `{model}`, `{amount}`, `{rival}` ...) are kept exactly. Spanish
  agrees adjectives and articles with nouns, and a variable can be masculine or feminine, singular or
  plural. So a variable never carries an article or an agreeing adjective: we write "el lab {lab}",
  "la región {region}" / "en {region}" (a place name after "en" needs nothing), "{lab} lanzó ...", or put
  it after a colon or a dash. Participles after a variable are avoided ("{lab}: vetado en {region}"
  becomes "Veto a {lab} en {region}"). Numbers in `{count}` / `{amount}` get a noun that is already
  plural-neutral where possible ("{count} × ...", "Unidades: {count}").
- **Gender-neutral writing.** Roles are written with epicene nouns ("la persona fundadora" is avoided
  as too formal; we use "quien fundó", "el equipo", "tu gente", "la plantilla"). Founder types are named
  with words that do not mark gender (see Founders). Rivals are labs ("los labs rivales"), which are
  masculine as things, not people.
- **Numbers:** see the table at the end. We changed the `es` units from K / M / B / T to
  K / M / mM / B, because "B" in Spanish is "billón" (10^12).
- **Casing:** text shown in capitals is upper-cased in code (`src/ui/locale/casing.ts`); JavaScript's
  default mapping is right for Spanish (á → Á, ñ → Ñ, ü → Ü), so `casing: 'default'`. Spanish keeps
  its accents in capitals (ÚLTIMA HORA). Titles and labels use sentence case (only the first word and
  names capitalised), as Spanish does, never English title case.
- **Punctuation:** opening ¡ and ¿ always. Quotes: “ ” as in the English source (the English files use
  straight quotes "…", we keep those). Thousands and decimals are never typed into strings.
- **Length:** Spanish runs 15 to 30 % longer than English. Labels, chips, tabs and the top strip are
  written as short as the English: "Comprar" not "Comprar mejora", "Cómputo" not "Capacidad de
  cómputo", "Mejoras" not "Árboles de mejoras". Short forms used where very tight are listed below.

## Core terms

| English | Español | Note |
| --- | --- | --- |
| Hype | Hype | Kept, masculine. See above |
| Cash | Dinero | |
| Compute | Cómputo | |
| Model (tier) | Modelo | |
| Tier | Nivel | "Nivel {tier}"; "Nv. {tier}" where very tight |
| Regulation (meter) | Regulación | Regulators = "reguladores" |
| Backlash (meter) | Rechazo | Public backlash = "rechazo social" |
| Rival AGI (meter) | AGI rival | |
| Rival labs | Labs rivales | |
| Data centre | Centro de datos | Plural "centros de datos" |
| Users | Usuarios | "{amount} usuarios" (the generic masculine plural; standard in apps) |
| Region | Región | |
| Home region | Región base | "Base" on the chip |
| Market share | Cuota de mercado | Understood in Spain and Latin America; "cuota" alone where tight |
| World share | Cuota mundial | |
| Ban / banned | Veto / vetado | Map stamp: VETADO. Shorter than "prohibido" and the press word ("veto a la app") |
| Event (card) | Evento | |
| Headline | Titular | |
| BREAKING | ÚLTIMA HORA | |
| EXCLUSIVE | EXCLUSIVA | |
| DEVELOPING | EN DESARROLLO | |
| Moment (tap bubble) | Burbuja | Good ones are "oportunidades", bad ones "amenazas". "Burbuja" also winks at the AI bubble |
| Achievement | Logro | Standard in Spanish games |
| Score | Puntuación | "Puntos" where tight |
| Day | Día | "Día 12" |
| Speed / Pause | Velocidad / Pausa | |
| Tutorial / How to play | Tutorial / Cómo jugar | |
| Benchmark | benchmark | Kept, as Spanish tech people say it (plural "benchmarks") |
| GPU, token, prompt | GPU, token, prompt | Kept. "la GPU", "las GPU" (no plural s, as the press writes it) |
| Open weights | Pesos abiertos | "Abre los pesos" |
| Alignment / safety | Alineación / seguridad | |
| Lobbying | Lobby | "hacer lobby"; lobbyists = "lobistas" |
| Upgrade | Mejora | |
| Launch (in a region) | Lanzar / lanzamiento | |
| Build (a data centre) | Construir | |
| Investors | Inversores | |
| Startup | startup | Kept, feminine ("la startup") |
| Leaderboard | Ranking | |
| Demo | Demo | Feminine |

## The three routes (trees)

| English | Español | Note |
| --- | --- | --- |
| Trees (tab) | Árbol | The rail label fits five or six letters; "Árboles" in running text |
| News (tab) | Prensa | "Noticias" did not fit the rail |
| Race (tab) | Podio | The standings tab; "Carrera" did not fit the rail |
| Capability | Capacidad | |
| Reach | Alcance | |
| Shadow | Sombra | |
| Node / upgrade | Mejora | |
| Requires | Requiere | "Requiere: {nodes}" |

## Endings

| English | Español |
| --- | --- |
| AGI (win) | AGI |
| Monopoly | Monopolio |
| Dependence ("the world runs on you") | Dependencia |
| Banned worldwide | Vetado en todo el mundo |
| Public revolt | Revuelta popular |
| Rival reached AGI | Un rival llegó a la AGI |

## Founders

Founder types are named without grammatical gender, since the player can be anyone.

| English | Español | Note |
| --- | --- | --- |
| The Researcher | La Eminencia | "Una eminencia" is a top expert, of any gender, with a touch of irony |
| The Hustler | Buscavidas | Invariable (el/la buscavidas): street-smart, admired and distrusted at once |
| The Insider | Puerta Giratoria | The Spanish political term for regulators who move into the industry they regulated, which is exactly this founder's story |

## Difficulty

The level cards fit about nine capitals, and the name limit is 14 characters.

| English | Español | Note |
| --- | --- | --- |
| Sandbox | Novato | The usual Spanish game word for the easiest level ("Arenero" reads as a cat litter tray) |
| Frontier | Frontera | As in "modelos de frontera", "lab de frontera" |
| Arms Race | Escalada | "Carrera armamentista" does not fit; "escalada" is the word for an arms race heating up |
| Hard Takeoff | Infierno | The hardest level, the usual game word ("modo infierno"); "Despegue abrupto" (the AI-safety term) and "Hecatombe" did not fit the card |
| Difficulty | Dificultad | |
| Sprint (run length) | Exprés | |
| Full run (run length) | Completa | "Partida completa" in running text |

## Garage (idle mode)

| English | Español | Note |
| --- | --- | --- |
| Garage | Garaje | |
| Race (mode) | Carrera | |
| Modes | Modos | |
| tokens | tokens | Kept, as Spanish AI people say it |
| Tap | Toca | |
| Build (tab) | Crear | |
| Upgrades | Mejoras | |
| Ship (a model) | Lanzar | "Ship it" = "¡Lánzalo!" |
| Generation / next model | Generación / siguiente modelo | |
| Lab Rep | Reputación | "Rep." where very tight |
| Perk | Ventaja | |
| Combo | Combo | |
| Golden moment | Momento dorado | |
| Away earnings | Ganancias offline | "offline" is what Spanish idle games say |
| Owned | Tienes | "Tienes {count}" |
| Stage (where the lab lives) | Etapa | "Se abre en la etapa {stage}": the article goes on "etapa", never on the name |
| The Garage / The Office / The Data Centre | Garaje / Oficina / Centro de Datos | Stage names, no article |
| The Company Town | Ciudad Empresa | |
| Latent Space | Espacio Latente | The ML term in Spanish |
| Training run | Entrenamiento | "Ronda de entrenamiento" in running text |
| Candidate (model) | Candidato | |
| Slot | Espacio | |
| Keep / Swap in / Scrap | Conservar / Cambiar / Desechar | |
| Rarity: Weekend Project / Series A / Frontier / Allegedly Sentient | Proyecto Casero / Serie A / Frontera / Supuestamente Consciente | "Serie A" as in startup funding |
| Staff | Equipo | |
| Research / Product / Safety (lanes) | Investigación / Producto / Seguridad | |
| Helpers / townsfolk | Ayudantes / vecinos | |
| Auto-buy | Autocompra | |
| Lab happening | Suceso | |
| Incident | Incidente | |
| Ship day | Día de lanzamiento | Steps: Día del benchmark, Última hora, Día del lanzamiento |
| Launch (plan) | Lanzamiento | |
| Hype it / Play it safe / Open the weights | Dale hype / A lo seguro / Abre los pesos | |
| Milestone | Hito | |
| Model names (VibeOracle 3.5 ...) | Unchanged | Never translated |
| Away storage | Almacén offline | "Almacén" alone in the header chip; "Almacén lleno" |
| Daily mission(s) | Misión(es) diaria(s) | "Misiones" on the button |
| Claim (a reward) | Cobrar | Button "Cobrar"; done state "Cobrado" |
| Daily crate | Caja diaria | |
| Streak | Racha | |
| Day off | Día libre | |
| Paradigm Shift | Cambio de paradigma | |
| Moats (the Paradigm currency) | Fosos | The business term "foso defensivo"; capitalised as a currency, like Hype |
| Paradigm tree | Árbol de paradigma | |

## Daily challenge and front page

| English | Español | Note |
| --- | --- | --- |
| Daily challenge | Reto diario | "Diario" alone on buttons and in the share text |
| Streak | Racha | "Racha 3", "Mejor racha" |
| Practise again | Practicar otra vez | Practice run: "práctica", "no puntúa" |
| Twist (of the day) | Giro | Mostly the twist's name alone |
| Share / Copied | Compartir / Copiado | |
| Front page | Portada | Edition = "edición" |
| Market weather | Clima del mercado | |
| Market share (box) | Cuota de mercado | |

Front-page templates are written for Spanish, not translated line by line; placeholders stay
free of agreement. Newspaper names are parodies of the genre, never real papers.

## Numbers

Set in `src/ui/locale/registry.ts`, listed in `docs/LOCALES.md`.

| What | English | Español | Note |
| --- | --- | --- | --- |
| Decimal | 0.5 | 0,5 | Accepted |
| Thousands | 2,526 | 2.526 | Accepted (the RAE allows a dot or a space; a dot is what apps use) |
| Percent | 43% | 43% | Accepted (no space, as in apps and news) |
| Thousand / million / billion / trillion | K / M / B / T | K / M / mM / B | Changed. See below |
| Bigger (idle) | Qa, Qi, Sx ... | Qa, Qi, Sx ... | Kept in every language |
| Cash (dollars) | $850M, $1.2B | 850 M $, 1,2 mM $ | Dollar sign after the amount, with no-break spaces |
| Hours, minutes, seconds | 3h 12m, 4m 05s | 3h 12m, 4m 05s | Accepted: h, m, s are also the Spanish letters (hora, minuto, segundo) |
| Days (durations) | 2d 4h | 2d 4h | Accepted: d is also "día" |

**Why K / M / mM / B.** In Spanish "billón" is 10^12 and 10^9 is "mil millones", so the English "B"
for 10^9 would make 1.2 billion dollars read as 1.2 trillion. The CLDR short forms are
"mil / M / mil M / B", but the registry allows at most three characters per unit and "mil M" has five.

- **Thousand: K.** "10K", "1,2 K" is how Spanish-language social media, YouTube and games write
  thousands; it is a letter shorter than "mil" in the top strip.
- **Million: M.** Universal ("850 M $").
- **10^9: mM** ("mil millones": small m for mil, capital M for millones). It cannot be read as a
  billón, and it is the three-letter short form of the CLDR "mil M". "MM" was rejected: in Chile,
  Colombia and Peru "MM" means millions, in Spain it can mean thousands of millions.
- **10^12: B** (billón), the correct Spanish unit and the CLDR one ("1,2 billones" in the press).
  Since 10^9 is no longer "B", nothing on screen uses B in the English sense.
