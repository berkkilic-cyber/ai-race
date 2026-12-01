# <Language> glossary (template)

Copy this file to `docs/GLOSSARY.<code>.md` (for example `GLOSSARY.es.md`) before translating a
single string, fill in every decision and the target column, and keep it up to date: every
string in the language follows it. If a term changes, change it here first, then everywhere.
`docs/GLOSSARY.tr.md` is a finished example; `docs/LOCALES.md` explains the files and checks.

The game is a parody: a satirical strategy game about AI labs racing to AGI. The tone is dry,
quick and a little mean about the industry, never about the player. Write for players of the
language, not word for word: a line that is funny in English and flat in translation should
be rewritten so it is funny in the language.

## Big decisions (record each, with the reason)

- **Hype stays "Hype".** It is a resource (a currency the player spends), not just a word for
  excitement. Keep the English word unless the language has a word that players already use
  for exactly this, and that is as short. Record how it takes plural, case or gender, if the
  language needs that.
- **AGI stays "AGI".** Keep the English abbreviation unless the local one is what the press and
  tech people actually write.
- **"Lab" stays "lab"** in running text, if tech people in the language say it; otherwise pick
  the shortest natural word. It appears in tight labels.
- **Cash and Compute:** pick the everyday word, as short as possible (they sit in the top strip).
- **Parody names are never translated.** MVIDIA, NopenAI, Zlaude, Germini, ChatJPT, DeepSleek,
  Llamarama, LeaderBored, the rival labs, the brands, the newspaper names and the model names
  (VibeOracle 3.5 ...) keep their exact spelling. Record how the language attaches grammar to
  them (an apostrophe, an article, nothing).
- **Never name a real company, product, model or person,** and do not add local ones (no local
  banks, telcos, apps or celebrities). The Jest parody test fails on a list of real names; it is
  case-sensitive, so ordinary words that collide with a name ("Meta" as "goal") must not start
  a sentence: write around them.
- **Placeholders** (`{lab}`, `{region}`, `{model}`, `{amount}`, ...) are kept exactly, letter for
  letter, and every placeholder in the English string appears in the translation. Their values
  are names and numbers chosen at run time, so the sentence must work whatever the value is:
  write it so a variable needs **no grammatical case, gender or number agreement** (as the
  subject, after a colon or dash, or next to a noun that carries the grammar: "the {region}
  region", "the lab {lab}"). Never glue a suffix or an elision to a placeholder.
- **How the player is addressed:** record the choice (informal/formal "you", or impersonal) and
  use it everywhere. Buttons are short imperatives in that form.
- **Gender-neutral writing:** record how you handle roles (founder, researcher, rivals) without
  guessing a gender.
- **Numbers:** the format is set per language in `src/ui/locale/registry.ts` and listed in
  `docs/LOCALES.md` (decimal mark, thousands, percent, K / M / B / T, dollar sign, durations).
  Check it, and record here whether you accept it or want it changed (and why). Never write a
  number format into a string: the code formats numbers before they reach `{amount}`.
- **Casing:** text shown in capitals is upper-cased in code (`src/ui/locale/casing.ts`). Never
  write capitals into a string to get that effect. If the language has casing rules that
  JavaScript's default mapping gets wrong (as Turkish i/İ), say so: it needs a `casing` rule in
  the registry.
- **Length:** labels, buttons and difficulty cards are tight (some fit about nine capitals).
  Prefer the shorter word; record short forms used where a label is very tight.

## Core terms

| English | <Language> | Note |
| --- | --- | --- |
| Hype | | Resource; kept in English unless decided otherwise above |
| Cash | | Resource |
| Compute | | Resource; note a short form if needed |
| Model (tier) | | |
| Tier | | "Tier {tier}"; note the top-strip short form |
| Regulation (meter) | | |
| Backlash (meter) | | |
| Rival AGI (meter) | | |
| Rival labs | | |
| Data centre | | |
| Users | | "{amount} users" |
| Region | | |
| Home region | | |
| Market share | | |
| World share | | |
| Ban / banned | | Map stamp, in capitals |
| Event (card) | | |
| Headline | | |
| BREAKING | | News kicker |
| EXCLUSIVE | | News kicker |
| DEVELOPING | | News kicker |
| Moment (tap bubble) | | The bubbles on the map: good ones are opportunities, bad ones threats |
| Achievement | | The usual word in games |
| Score | | |
| Day | | "Day 12" |
| Speed / Pause | | |
| Tutorial / How to play | | |
| Benchmark | | Often kept in English |
| GPU, token, prompt | | Often kept in English |
| Open weights | | |
| Alignment / safety | | |
| Lobbying | | |

## The three routes (trees)

| English | <Language> | Note |
| --- | --- | --- |
| Trees (tab) | | The rail label fits five or six letters |
| Capability | | |
| Reach | | |
| Shadow | | |
| Node / upgrade | | |
| Requires | | |

## Endings

| English | <Language> |
| --- | --- |
| AGI (win) | |
| Monopoly | |
| Dependence ("the world runs on you") | |
| Banned worldwide | |
| Public revolt | |
| Rival reached AGI | |

## Founders

| English | <Language> | Note |
| --- | --- | --- |
| The Researcher | | |
| The Hustler | | A street-smart operator: admiration and warning at once |
| The Insider | | |

## Difficulty

The level cards fit about nine capitals: short game words rather than translations.

| English | <Language> | Note |
| --- | --- | --- |
| Sandbox | | Easiest |
| Frontier | | As in "frontier lab" |
| Arms Race | | |
| Hard Takeoff | | Hardest (the AI-safety term) |
| Difficulty | | |

## Garage (idle mode)

| English | <Language> | Note |
| --- | --- | --- |
| Garage | | |
| Race (mode) | | |
| Modes | | |
| tokens | | |
| Tap | | |
| Build (tab) | | |
| Upgrades | | |
| Ship (a model) | | "Ship it!" |
| Generation / next model | | |
| Lab Rep | | |
| Perk | | |
| Combo | | |
| Golden moment | | |
| Away earnings | | |
| Owned | | |
| Stage (where the lab lives) | | Stage names are placeholders in some lines: no agreement |
| The Garage / The Office / The Data Centre | | Stage names |
| The Company Town | | |
| Latent Space | | |
| Training run | | |
| Candidate (model) | | |
| Slot | | |
| Keep / Swap in / Scrap | | |
| Rarity: Weekend Project / Series A / Frontier / Allegedly Sentient | | |
| Staff | | |
| Research / Product / Safety (lanes) | | |
| Helpers / townsfolk | | |
| Auto-buy | | |
| Lab happening | | |
| Incident | | |
| Ship day | | Three steps: Benchmark day, Breaking news, Launch day |
| Launch (plan) | | |
| Hype it / Play it safe / Open the weights | | |
| Milestone | | |
| Model names (VibeOracle 3.5 ...) | Unchanged | Never translated |
| Away storage | | |
| Daily mission(s) | | |
| Claim (a reward) | | |
| Daily crate | | |
| Streak | | |
| Day off | | |
| Paradigm Shift | | |
| Moats (the Paradigm currency) | | A currency, like Hype |
| Paradigm tree | | |

## Daily challenge and front page

| English | <Language> | Note |
| --- | --- | --- |
| Daily challenge | | Also in the share text |
| Streak | | |
| Practise again | | Practice runs do not count |
| Twist (of the day) | | |
| Share / Copied | | |
| Front page | | Edition names |
| Market weather | | |
| Market share (box) | | |

Front-page templates are written for the language, not translated line by line; placeholders
stay free of grammar. Newspaper names are parodies of the genre, never real papers.

## Numbers

Set in `src/ui/locale/registry.ts`, listed in `docs/LOCALES.md`. Record the language's row and
your verdict:

| What | English | <Language> | Note |
| --- | --- | --- | --- |
| Decimal | 0.5 | | |
| Thousands | 2,526 | | |
| Percent | 43% | | |
| Thousand / million / billion / trillion | K / M / B / T | | Short: the UI is tight |
| Bigger (idle) | Qa, Qi, Sx ... | Qa, Qi, Sx ... | Kept in every language |
| Cash (dollars) | $850M, $1.2B | | |
| Hours, minutes, seconds | 3h 12m, 4m 05s | | |
| Days (durations) | 2d 4h | | |
