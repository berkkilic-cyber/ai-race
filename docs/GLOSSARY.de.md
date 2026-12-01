# German glossary (Deutsches Glossar)

Every German string follows this file. If a term changes, change it here first, then everywhere.
Standard German for Germany, Austria and Switzerland, written with German orthography (ß and ss as
in Germany; a Swiss build would only swap ß for ss). Template: `docs/GLOSSARY.template.md`; the
Turkish glossary (`docs/GLOSSARY.tr.md`) is the worked example.

The game is a parody of the AI industry. The German voice is the dry, slightly snotty tone of a
German tech column or a satirical news site: short sentences, startup Denglisch where the
industry really talks like that ("shippen", "Pitch", "Series A"), plain German everywhere else.
Mean about the industry, never about the player.

## Big decisions

- **The player is "du".** Informal, everywhere (German games, apps and startups all say "du").
  "Dein Lab", "deine Rivalen". Never "Sie".
- **Buttons are infinitives**, as German software and games write them: "Kaufen", "Bauen",
  "Weiter", "Nochmal spielen", "Abholen". Short calls to action inside running text and in the
  tutorial use the du-imperative ("Tipp auf die Blase", "Bau ein Rechenzentrum"). Exclamations
  that are jokes stay jokes ("Raus damit!").
- **Hype stays "Hype"** (der Hype). German tech press, startup people and gamers all say it
  ("der KI-Hype", "gehypt"). It is a resource: used like a currency with no article and no
  plural ("120 Hype", "Nicht genug Hype"). Verb: "hypen" ("Hypen" on the launch button).
- **AI is "KI"** (künstliche Intelligenz), as every German newspaper and tech site writes it:
  "KI-Lab", "KI-Modell", "KI-Rennen". **AGI stays "AGI"** (die AGI): German press writes "AGI"
  or "allgemeine KI"; the short form is what tech people say.
- **"Lab" stays "Lab"** (das Lab, die Labs). German startup and tech people say "KI-Lab"; "Labor"
  sounds like test tubes and is longer. Compounds with a hyphen: "Lab-Ruf".
- **Cash becomes "Geld".** The everyday word, as short as "Cash", and what German tycoon games
  use. ("Cash" exists as slang but "Nicht genug Cash" reads like a rap lyric.)
- **Compute stays "Compute"** (das Compute). German AI people and the tech press say "Compute"
  next to "Rechenleistung"; "Rechenleistung" (14 letters) does not fit the top strip. Running
  text may say "Rechenleistung" where the sentence wants a German word, labels say "Compute".
- **Data centre is "Rechenzentrum"** (plural "Rechenzentren"); "RZ" is the established IT
  abbreviation and is used only where a chip or row is very tight.
- **Parody names are never translated.** MVIDIA, NopenAI, Zlaude, Germini, ChatJPT, DeepSleek,
  Llamarama, LeaderBored, Applause Intelligence, Amazoom Cloud, Moogle, Feta, the rival labs
  (Overfit Industries, Gründlich Intelligenz, Thousand Lanterns Lab, Canopy Cognition), the
  newspaper names, the model names (VibeOracle 3.5 ...) and the game's name "Benchmaxxing" keep
  their exact spelling. They take no article and no case ending in running text; where German
  wants an article, a noun carries it: "das Lab {lab}", "der Chip-Hersteller MVIDIA". Never a
  genitive -s on a name.
- **Placeholders** ({lab}, {region}, {model}, {rival}, {amount}, {stage} ...) are kept letter for
  letter. German declines articles and adjectives by case and gender, and a variable has neither.
  So a variable always stands where it needs no agreement: as the subject in the nominative
  ("{lab} startet in {region}."), after a colon or a dash ("Neuer Rivale: {lab}"), after a
  preposition that needs no article before a name ("in {region}", "von {lab}"), or next to a
  noun that carries the grammar ("das Lab {lab}", "die Region {region}", "Modell {model}").
  Never "des {lab}s", never an adjective ending agreeing with a variable. Counts ("{count}") come
  before a noun whose plural is also fine with 1 where possible, or the sentence becomes a label
  ("Kandidaten: {count}").
- **Gender-neutral writing:** the player is "du", so most text needs no role noun. Founder types
  are named with words that carry no gender for the person: "Das Genie" and "Das Schlitzohr"
  (neuter nouns), and "Insider" with no article (the anglicism is used for every gender).
  Groups of other people use the generic plural common in German games and news
  ("Nutzer", "Forscher", "Rivalen"); no gender star, no Binnen-I: they break line lengths in a
  landscape UI and no German game uses them.
- **Casing:** German nouns are capitalised in the strings, as German requires. Text shown in
  capitals is upper-cased in code (`src/ui/locale/casing.ts`); JavaScript's default mapping turns
  ß into SS, which is correct German upper-casing. No `casing` rule needed.
- **Length:** German runs 20-35 % longer than English. In buttons, chips, tabs and the top strip
  the German text is kept as short as the English: articles are dropped in labels, short words
  are preferred ("Tempo" not "Geschwindigkeit", "Ruf" not "Reputation"), and established
  abbreviations are used where a label is very tight ("RZ", "Std.", "max."). Compounds longer
  than about 12 letters are avoided in labels or split with a hyphen.
- **Headlines** read like German tech headlines: verb-second, present tense, a colon after the
  subject ("{lab}: Neues Modell schlägt alle Benchmarks"), no articles where a German headline
  would drop them.
- **Jokes are rewritten, not translated.** A pun that only works in English becomes a German joke
  of the same length and tone. Never an explanation.

## Core terms

| English | Deutsch | Note |
| --- | --- | --- |
| Run (one game) | Partie | "Neue Partie", "Partielänge", "Volle Partie"; "Rennen" for the mode and the race itself |
| Founder | Gründer / Gründerprofil | The founder step and card: "Gründerprofil" (it names a type, not a person) |
| Hype | Hype | Kept; no plural, no article as a resource |
| Cash | Geld | Resource |
| Compute | Compute | Kept (das Compute); "Rechenleistung" in running text only |
| Model (tier) | Modell | "Modell 3" |
| Tier | Stufe | "Stufe {tier}" |
| Regulation (meter) | Regulierung | Regulators = "Regulierer" / "die Aufsicht" |
| Backlash (meter) | Empörung | Public backlash = "öffentliche Empörung"; "Shitstorm" only in flavour text |
| Rival AGI (meter) | Rivalen-AGI | |
| Rival labs | Rivalen | "Rivalisierende Labs" only in running text |
| Data centre | Rechenzentrum | Plural "Rechenzentren"; "RZ" where very tight |
| Users | Nutzer | "{amount} Nutzer" (same form singular and plural) |
| Region | Region | "in {region}", "die Region {region}" |
| Home region | Heimatregion | "Heimat" in a tight chip |
| Market share | Marktanteil | |
| World share | Weltanteil | |
| Ban / banned | Verbot / verboten | Map stamp: VERBOTEN |
| Event (card) | Ereignis | |
| Headline | Schlagzeile | |
| BREAKING | EILMELDUNG | |
| EXCLUSIVE | EXKLUSIV | |
| DEVELOPING | NEUE DETAILS | As German live tickers write it |
| Moment (tap bubble) | Blase | Good ones are "Chancen", bad ones "Gefahren"; "Moment" avoided (reads as "wait a moment") |
| Achievement | Erfolg | The standard word in German game platforms |
| Score | Punkte | "Punktzahl" only where a noun is needed in a sentence |
| Day | Tag | "Tag 12" |
| Speed / Pause | Tempo / Pause | |
| Tutorial / How to play | Tutorial / So geht's | |
| Benchmark | Benchmark | Kept (der Benchmark), as German tech press writes it |
| GPU, token, prompt | GPU, Token, Prompt | Kept, nouns capitalised |
| Open weights | offene Gewichte | "Open-Weights-Lab" for the brand kind |
| Alignment / safety | Alignment / Sicherheit | |
| Lobbying | Lobbyarbeit | "Lobby" in tight labels |

## The three routes (trees)

| English | Deutsch | Note |
| --- | --- | --- |
| Trees (tab) | Bäume | Five letters, fits the rail |
| Capability | Technik | Models, GPUs, chips; "Fähigkeit" is long and vague |
| Reach | Reichweite | The marketing word |
| Shadow | Schatten | |
| Node / upgrade | Upgrade | German gamers say "Upgrade" (das Upgrade, die Upgrades) |
| Requires | Benötigt | "Benötigt: {nodes}" |

## Endings

| English | Deutsch |
| --- | --- |
| AGI (win) | Erste AGI |
| Monopoly | Monopol |
| Dependence ("the world runs on you") | Abhängigkeit ("Die Welt läuft auf {lab}") |
| Banned worldwide | Weltweit verboten |
| Public revolt | Volksaufstand |
| Rival reached AGI | Rivale erreicht AGI |

## Founders

| English | Deutsch | Note |
| --- | --- | --- |
| The Researcher | Das Genie | Neuter noun: no gender for the player. Ironic enough for the "no idea what a P&L is" text |
| The Hustler | Das Schlitzohr | German word for a cunning operator, admiring and warning at once; neuter |
| The Insider | Insider | No article; the anglicism is used for any gender |

## Difficulty

The level cards show about eight capitals beside the multiplier ("Pkt. ×1,35"), and the name may
have at most 14 characters. The multiplier on the card is "Pkt. ×{mult}"; elsewhere "Punkte ×{mult}".

| English | Deutsch | Note |
| --- | --- | --- |
| Sandbox | Sandbox | German gamers say "Sandbox" ("Sandbox-Modus"); "Sandkasten" (10 capitals) was clipped on the card |
| Frontier | Vorhut | "Vanguard": the frontier labs as the front line; "Frontier" means nothing in German |
| Arms Race | Wettlauf | "Race against each other". "Wettrüsten", the exact term, was clipped on the card next to "Pkt. ×1,35"; eight capitals is the most a card shows beside its multiplier |
| Hard Takeoff | Endspiel | "Harter Takeoff" is too long and unknown outside AI safety; "Endspiel" says hardest |
| Difficulty | Schwierigkeit | "Stufe" is taken by Tier |

## Garage (idle mode)

| English | Deutsch | Note |
| --- | --- | --- |
| Garage | Garage | |
| Race (mode) | Rennen | |
| Modes | Modi | |
| tokens | Token | Kept; same form singular and plural ("120 Token") |
| Tap | Tippen | Imperative "Tipp" |
| Build (tab) | Bauen | |
| Upgrades | Upgrades | |
| Ship (a model) | Release / veröffentlichen | Tab "Release"; "Ship it!" = "Raus damit!"; running text "veröffentlichen" or "rausbringen"; "shippen" only in jokes and the banner ("Du hast geshippt") |
| Generation / next model | Generation / nächstes Modell | |
| Lab Rep | Lab-Ruf | "Ruf" alone where tight |
| Perk | Perk | As German gamers say it |
| Combo | Combo | |
| Golden moment | Goldene Blase | Follows "Blase" for the tap bubbles |
| Away earnings | Offline-Ertrag | |
| Owned | im Besitz | "{count} Stück" in tight rows |
| Stage (where the lab lives) | Standort | "Stufe" is taken by Tier; "Standort: {stage}" so the name needs no article |
| The Garage / The Office / The Data Centre | Garage / Büro / Rechenzentrum | Stage names without article, so they work as labels and placeholders ("Ab Standort {stage}", "Nächster: {name}") |
| The Company Town | Firmenstadt | |
| Latent Space | Latenter Raum | The term German ML texts use |
| Training run | Trainingslauf | |
| Candidate (model) | Kandidat | "Kandidaten: {count}" |
| Slot | Slot | |
| Keep / Swap in / Scrap | Behalten / Einsetzen / Verschrotten | |
| Rarity: Weekend Project / Series A / Frontier / Allegedly Sentient | Wochenendprojekt / Series A / Spitzenklasse / Angeblich bewusst | "Series A" as the German startup scene says it; "Spitzenklasse" reads as a rarity tier, "Vorhut" (the difficulty) would not |
| Staff | Team | |
| Research / Product / Safety (lanes) | Forschung / Produkt / Sicherheit | |
| Helpers / townsfolk | Helfer / Einwohner | |
| Auto-buy | Autokauf | |
| Lab happening | Lab-Ereignis | "Ereignis" alone where clear |
| Incident | Störung | |
| Ship day | Release-Tag | The three steps: Benchmark-Tag, Eilmeldung, Launch-Tag |
| Launch (plan) | Launch(-Plan) | |
| Hype it / Play it safe / Open the weights | Hypen / Auf Nummer sicher / Gewichte freigeben | |
| Milestone | Meilenstein | |
| Model names (VibeOracle 3.5 ...) | Unchanged | Never translated |
| Away storage | Offline-Speicher | "Speicher" in the chip; "Speicher voll" |
| Daily mission(s) | Tagesmission(en) | "Missionen" on the button |
| Claim (a reward) | Abholen | Done: "Abgeholt" |
| Daily crate | Tageskiste | |
| Streak | Serie | "Serie: {count} Tage" |
| Day off | Freier Tag | |
| Paradigm Shift | Paradigmenwechsel | The established German term; verb "wechseln" |
| Moats (the Paradigm currency) | Burggräben | The German business term for an economic moat; always plural, as English always says "Moats" |
| Paradigm tree | Paradigmenbaum | |

## Daily challenge and front page

| English | Deutsch | Note |
| --- | --- | --- |
| Daily challenge | Tages-Challenge | German gamers say "Challenge"; "Tägliche Herausforderung" is too long. Share text "Benchmaxxing Täglich #25" style keeps the English structure |
| Streak | Serie | |
| Practise again | Nochmal üben | Practice runs: "Training", "zählt nicht" |
| Twist (of the day) | Twist | Kept; the twist's name says the rest |
| Share / Copied | Teilen / Kopiert | |
| Front page | Titelseite | Edition = "Ausgabe" |
| Market weather | Marktwetter | |
| Market share (box) | Marktanteil | |

Front-page templates are written for German, not translated line by line; placeholders stay free
of grammar (subject position, after a colon, or after a noun). Newspaper names are parodies of the
genre (tabloid, business daily, tech blog), never real papers.

## Numbers

Formatted by hand in `src/ui/format.ts` from the `de` entry in `src/ui/locale/registry.ts`.

| What | English | Deutsch | Note |
| --- | --- | --- | --- |
| Decimal | 0.5 | 0,5 | |
| Thousands | 2,526 | 2.526 | |
| Percent | 43% | 43% | No space: the formal "43 %" is too wide for the top strip, and "43%" is usual in apps and news |
| Thousand / million / billion / trillion | K / M / B / T | Tsd / Mio / Mrd / Bio | Changed from K / M / B / T: "B" would read as Billion, which in German is 10^12. These are the German abbreviations everyone knows from news and bank statements, written without the final dot because the registry allows three letters and "1,2 Mio. $." would double up with sentence dots. A no-break space before the unit |
| Bigger (idle) | Qa, Qi, Sx ... | Qa, Qi, Sx ... | German has Billiarde, Trillion ... but no short forms players know; the idle letters stay |
| Cash (dollars) | $850M, $1.2B | 850 Mio $, 1,2 Mrd $ | Dollar sign after the amount, as German writes currency ("1,2 Mrd. $" in the press) |
| Hours, minutes, seconds | 3h 12m, 4m 05s | 3 h 12 min, 4 min 05 s | The SI symbols, which German uses in timetables and apps; shorter than "Std."/"Min."/"Sek." |
| Days (durations) | 2d 4h | 2 Tg 4 h | "Tg" is the usual German short form for Tag ("d" reads English) |
