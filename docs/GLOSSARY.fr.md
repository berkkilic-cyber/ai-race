# French glossary (Glossaire français)

Every French string follows this file. If a term changes, change it here first, then everywhere.
`docs/LOCALES.md` explains the files and checks; `docs/GLOSSARY.template.md` is the template and
`docs/GLOSSARY.tr.md`, `docs/GLOSSARY.es.md`, `docs/GLOSSARY.de.md` are the finished siblings.

Target: standard French of France that also reads naturally in Belgium, Switzerland and Québec.
No slang that belongs to one country ("bagnole", "kiffer", "septante", "char", "magasiner"), no
verlan. Where France and Québec differ we pick the word both understand ("courriel" and "mail" are
both avoided; "téléphone", not "portable" or "cellulaire").

The voice is the dry, slightly snide tone of a French tech newsletter or a satirical news site:
short sentences, startup franglais where the French industry really talks like that ("start-up",
"benchmark", "keynote", "pitch", "levée de fonds", "mise en prod"), plain French everywhere else.
Mean about the industry, never about the player. A joke that only works in English is replaced by a
French joke of the same length and tone, never translated word for word and never explained.

## Big decisions

- **The player is "tu".** Informal, everywhere, as French mobile games, apps and start-ups do
  ("ton labo", "tes rivaux"). Never "vous" for the player. ("Vous" appears only where a
  character addresses a group in a quote.)
- **Buttons are infinitives**, the convention of French software and game UIs: "Acheter",
  "Construire", "Continuer", "Rejouer", "Récupérer", "Fermer". Instructions in the tutorial and in
  running text use the tu-imperative ("Touche la bulle", "Construis un centre de données").
  Exclamations that are jokes stay jokes ("En prod !").
- **AI is "IA"** (l'IA, une IA), as every French paper writes it. "KI" or "AI" never.
- **AGI stays "AGI"** (feminine: "l'AGI", "atteindre l'AGI", "AGI rivale"). "IAG" (intelligence
  artificielle générale) exists and appears in a few institutional texts, but French tech press,
  newsletters and AI people write "AGI" (often glossed once as "intelligence artificielle
  générale"), and players know the acronym from the news. It also keeps the share text identical
  to the English one.
- **Hype stays "Hype".** French tech press and players say "la hype" ("la hype de l'IA", "hyper un
  produit", "c'est très hypé"). No French word is a currency: "battage" (the Québec office's
  proposal) and "engouement" are long and are not something you spend. Feminine in France
  ("la Hype"); as a resource it takes no article: "120 Hype", "Pas assez de Hype". Capitalised
  when it is the resource, like Cash and Calcul.
- **Cash stays "Cash".** French start-up talk is built on it ("brûler du cash", "être à court de
  cash", "cash-flow"); "Argent" is neutral but longer in the top strip and flat in the jokes,
  "Trésorerie" is too long, "Fric" is slang. Masculine, no article as a resource: "Pas assez de
  Cash", "Rapporte plus de Cash".
- **Compute becomes "Calcul".** French AI people and the press say "puissance de calcul",
  "capacité de calcul", "acheter du calcul". Six letters: fits the top strip. Masculine.
  "Puissance de calcul" only in roomy running text.
- **"Lab" becomes "labo"** (le labo, les labos). It is what French tech people actually say ("les
  labos d'IA", "un labo de recherche"); "laboratoire" is too long for labels and is used only in
  formal or roomy text; "lab" alone reads as an anglicism. Exception: the default lab name
  "Garage Mind Labs" and rival names keep their English "Lab(s)".
- **Data centre is "centre de données"** (plural "centres de données"). Québec uses only that,
  French press uses it next to "data center". "Data center" appears in flavour text where a
  French headline would really write it.
- **Start-up is "start-up"** (hyphen, the French press spelling; plural "start-up", invariable as
  most French papers write it). **Benchmark stays "benchmark"** (le benchmark), as French tech press
  writes it; "banc d'essai" only in jokes.
- **Parody names are never translated.** MVIDIA, NopenAI, Zlaude, Germini, ChatJPT, DeepSleek,
  Llamarama, Applause Intelligence, Amazoom Cloud, Moogle, Feta, LeaderBored, the four rival labs
  (Overfit Industries, Gründlich Intelligenz, Thousand Lanterns Lab, Canopy Cognition), the
  newspaper names, the model names (VibeOracle 3.5 ...) and the game's name "Benchmaxxing" keep
  their exact spelling. They take no article; where French wants one, a noun carries it ("le
  fondeur MVIDIA", "le labo NopenAI", "l'assistant Zlaude").
- **Placeholders** ({lab}, {region}, {rival}, {model}, {amount}, {stage}, {name} ...) are kept letter
  for letter. French elides (de/d', le/l', que/qu'), contracts (à + le = au, de + les = des) and
  agrees articles and adjectives with gender and number; a variable has none of that, and its
  first letter is unknown. So a variable never follows "de", "le", "la", "que", "à", "en" or
  "au", and nothing agrees with it. It stands:
  - as the subject at the start ("{lab} lance {model}."), or after a colon or a dash
    ("Nouveau rival : {lab}", "{region} : interdiction levée");
  - after a noun that carries the grammar: "le labo {lab}", "le modèle {model}", "l'étape
    {stage}", "le marché {region}" (business French says "le marché France", "le marché Japon":
    region names need no article or preposition there), "la région {region}";
  - after "par", "pour", "avec", "contre", "chez", "sur", which never elide or contract
    ("racheté par {rival}");
  - numbers: "×{count}", "{count} sur {total}", or a label ("Modèles : {count}"). Nouns after a
    number are written so 1 reads acceptably, or the line becomes a label.
  Region names are written without an article ("États-Unis", "Royaume-Uni et Irlande") so they
  work as labels and after "le marché".
- **Gender-neutral writing:** the player is "tu", so most text needs no role noun. Founder types
  are nicknames whose grammatical gender is the word's, not the person's (le Cerveau, le Requin,
  le Réseau, as one says "c'est le cerveau de l'équipe" of anyone). Groups of other people use
  the generic masculine plural common in French games and news ("utilisateurs", "chercheurs",
  "rivaux"); no point médian ("utilisateur·rices"): it breaks line lengths in a landscape UI and
  no French game uses it. Adjectives about the player are avoided ("Tu es interdit" becomes
  "Interdiction ici").
- **Casing:** sentence case everywhere (only the first word and names capitalised), never English
  title case: "Région d'origine", not "Région D'Origine". Text shown in capitals is upper-cased in
  code; JavaScript's default mapping is right for French (é → É, à → À, œ → Œ, ç → Ç), and French
  keeps its accents on capitals (ALERTE INFO, ÉVÉNEMENT, À SUIVRE), so `casing: 'default'`.
- **Typography:**
  - A **no-break space before ? ! : ;** and **inside « »** (« comme ça »). We use **U+00A0** (the
    ordinary no-break space), never the narrow U+202F: none of the bundled text fonts (Anton,
    Barlow, Barlow Condensed, Big Shoulders, B612, Chakra Petch, Fraunces, Fredoka, Hanken
    Grotesk, Instrument Sans, Saira and Sofia Sans Extra Condensed, Azeret Mono) has a U+202F
    glyph (checked with fontTools), so it would fall back to another font or a box. All of them
    have U+00A0, « », ’, É, À, Ç, Œ, œ and …. The same U+00A0 as the number formatter uses.
  - **Quotes:** « guillemets » with no-break spaces inside; “ ” only for a quote inside a quote.
  - **Apostrophe:** the typographic ’ (U+2019) everywhere ("l’AGI"), never the straight '.
  - **Ellipsis:** the single character … .
  - No space before a period or comma; a normal space after "—" and before it.
- **Length:** French runs 15 to 25 % longer than English. In buttons, chips, tabs and the top strip
  the French is kept as short as the English: articles dropped in labels, short words preferred
  ("Calcul" not "Puissance de calcul", "Cote" not "Réputation du labo", "Rejouer" not "Jouer à
  nouveau"), and the usual abbreviations where a label is very tight ("Niv.", "max.", "Régul.").
- **Headlines** read like French tech headlines: present tense, a colon after the subject
  ("{lab} : un nouveau modèle pulvérise tous les benchmarks"), articles dropped where a French
  title drops them, an ironic last clause where the English has one.

## Core terms

| English | Français | Note |
| --- | --- | --- |
| Run (one game) | Partie | "Nouvelle partie", "Partie complète" |
| Race | Course | The mode and the AGI race: "la course à l'AGI" |
| Founder | Profil (fondateur) | The step: "Profil"; running text "fondateur" as a role in the generic masculine |
| Hype | Hype | Kept; see above |
| Cash | Cash | Kept; see above |
| Compute | Calcul | "puissance de calcul" in roomy text |
| Model (tier) | Modèle | "Modèle 3" |
| Tier | Niveau | "Niveau {tier}"; "Niv. {tier}" in the top strip; "N{tier}" in the standings column |
| Regulation (meter) | Régulation | French press says "régulation de l’IA"; regulators = "régulateurs" |
| Backlash (meter) | Grogne | "la grogne" is the press word for public discontent; 6 letters |
| Rival AGI (meter) | AGI rivale | |
| Rival labs | Labos rivaux | "rivaux" alone in labels |
| Data centre | Centre de données | Plural "centres de données" |
| Users | Utilisateurs | "{amount} utilisateurs"; "util." never: rewrite instead |
| Region | Région | "la région {region}", "le marché {region}" |
| Home region | Région d’origine | "Base" on the tight chip |
| Market share | Part de marché | |
| World share | Part mondiale | |
| Ban / banned | Interdiction / interdit | Map stamp: INTERDIT |
| Event (card) | Événement | Traditional spelling with two acute accents (both are correct) |
| Headline | Titre / gros titre | "à la une" for front page |
| BREAKING | ALERTE INFO | What French news channels print |
| EXCLUSIVE | EXCLUSIF | |
| DEVELOPING | À SUIVRE | |
| Moment (tap bubble) | Bulle | Good ones "opportunités", bad ones "menaces"; also winks at the AI bubble |
| Achievement | Succès | The word French game platforms use |
| Score | Score | |
| Day | Jour | "Jour 12" |
| Speed / Pause | Vitesse / Pause | |
| Tutorial / How to play | Tutoriel / Comment jouer | |
| Benchmark | benchmark | Kept, masculine |
| GPU, token, prompt | GPU, token, prompt | Kept, masculine, no plural s on GPU ("des GPU") |
| Open weights | Poids ouverts | "Ouvrir les poids"; "modèle à poids ouverts" |
| Alignment / safety | Alignement / sécurité | |
| Lobbying | Lobbying | "faire du lobbying"; lobbyists = "lobbyistes" |
| Upgrade | Amélioration | |
| Launch (in a region) | Lancer / lancement | |
| Build (a data centre) | Construire | |
| Investors | Investisseurs | |
| Start-up | start-up | |
| Leaderboard | Classement | |
| Demo | Démo | Feminine |
| Keynote | keynote | Feminine ("la keynote"), as French tech press uses it |

## The three routes (trees)

| English | Français | Note |
| --- | --- | --- |
| Trees (tab) | Arbres | Six letters, fits the rail |
| News (tab) | Infos | |
| Race (tab) | Course | |
| Map (tab) | Carte | |
| Capability | Puissance | Models, GPUs, chips: raw power. "Capacité" is vague in French |
| Reach | Portée | |
| Shadow | Ombre | "dans l’ombre" |
| Node / upgrade | Amélioration | |
| Requires | Requis | "Requis : {nodes}" |

## Endings

| English | Français |
| --- | --- |
| AGI (win) | Première AGI |
| Monopoly | Monopole |
| Dependence ("the world runs on you") | Dépendance ("Le monde tourne sur {lab}") |
| Banned worldwide | Interdit partout |
| Public revolt | Révolte populaire |
| Rival reached AGI | AGI rivale |

## Founders

| English | Français | Note |
| --- | --- | --- |
| The Researcher | Le Cerveau | Said of anyone ("le cerveau de la bande"); ironic enough for "no idea what a P&L is" |
| The Hustler | Le Requin | Business French for a ruthless operator: admired and feared at once ("un requin de la finance") |
| The Insider | Le Réseau | "Avoir du réseau": the connections are the whole personality. Not "pantouflage", which is France-only |

## Difficulty

The level cards show about nine capitals beside the multiplier; names are at most 14 characters.

| English | Français | Note |
| --- | --- | --- |
| Sandbox | Touriste | The French game word for the gentlest mode ("mode touriste"); "Bac à sable" is 11 capitals |
| Frontier | Frontière | As in "modèles de frontière", the term French AI writing uses |
| Arms Race | Escalade | "Course aux armements" does not fit; "escalade" is the word for an arms race heating up |
| Hard Takeoff | Enfer | The French game word for the hardest mode ("mode enfer"); "Cauchemar" (9 capitals) was clipped on the card beside "Score ×1,75", "Décollage brutal" does not fit |
| Difficulty | Difficulté | |
| Sprint (run length) | Sprint | Same in French |
| Full run (run length) | Complète | "Partie complète" in running text |

## Garage (idle mode)

| English | Français | Note |
| --- | --- | --- |
| Garage | Garage | Same word |
| Race (mode) | Course | |
| Modes | Modes | |
| tokens | tokens | Kept, masculine, as French AI people say it ("jeton" only in jokes) |
| Tap | Toucher | Imperative "Touche" |
| Build (tab) | Bâtir | Five letters for the tab; "Construire" in running text. The Garage tabs are verbs: Bâtir / Améliorer / Labo / Sortir |
| Upgrades | Améliorations | The tab reads "Améliorer": "Améliorations" pushed "Sortir" off the 667-wide screen |
| Ship (a model) | Sortir / mettre en prod | Tab "Sortir"; "Ship it!" = "En prod !"; running text "sortir un modèle" |
| Generation / next model | Génération / modèle suivant | |
| Lab Rep | Cote | "la cote du labo": four letters, the French word for standing |
| Perk | Atout | |
| Combo | Combo | |
| Golden moment | Bulle dorée | Follows "bulle" |
| Away earnings | Gains hors ligne | |
| Owned | Possédé(s) | "×{count}" or "Possédés : {count}" in tight rows |
| Stage (where the lab lives) | Étape | "l’étape {stage}", "Étape : {stage}": never an article on the name |
| The Garage / The Office / The Data Centre | Garage / Bureaux / Centre de données | Stage names without article |
| The Company Town | Ville-usine | The French word for a town built around one employer |
| Latent Space | Espace latent | The ML term in French |
| Training run | Entraînement | |
| Candidate (model) | Candidat | |
| Slot | Place | "Places : {count}" |
| Keep / Swap in / Scrap | Garder / Remplacer / Jeter | |
| Rarity: Weekend Project / Series A / Frontier / Allegedly Sentient | Bricolage / Série A / Frontière / Soi-disant conscient | "Série A" as French start-ups say it |
| Staff | Équipe | |
| Research / Product / Safety (lanes) | Recherche / Produit / Sécurité | |
| Helpers / townsfolk | Assistants / habitants | |
| Auto-buy | Achat auto | |
| Lab happening | Imprévu | |
| Incident | Incident | |
| Ship day | Jour J | The three steps: Jour du benchmark, Alerte info, Jour du lancement |
| Launch (plan) | Lancement | |
| Hype it / Play it safe / Open the weights | À fond la hype / Jouer la sécurité / Ouvrir les poids | |
| Milestone | Jalon | |
| Model names (VibeOracle 3.5 ...) | Unchanged | Never translated |
| Away storage | Réserve hors ligne | "Réserve" in the chip; "Réserve pleine" |
| Daily mission(s) | Mission(s) du jour | "Missions" on the button |
| Claim (a reward) | Récupérer | Done: "Récupéré" |
| Daily crate | Coffre du jour | |
| Streak | Série | "Série : {count} j" |
| Day off | Jour off | French offices say "jour off"; understood in Québec too |
| Paradigm Shift | Changement de paradigme | |
| Moats (the Paradigm currency) | Douves | The French rendering of the investor's "moat"; always plural, capitalised as a currency |
| Paradigm tree | Arbre du paradigme | |

## Daily challenge and front page

| English | Français | Note |
| --- | --- | --- |
| Daily challenge | Défi du jour | "Défi" alone on buttons |
| Streak | Série | "Série 3", "Meilleure série" |
| Practise again | S’entraîner | Practice runs: "entraînement", "ne compte pas" |
| Twist (of the day) | Variante | Mostly the twist's name alone |
| Share / Copied | Partager / Copié | |
| Front page | La une | Edition = "édition" |
| Market weather | Météo des marchés | |
| Market share (box) | Parts de marché | |

Front-page templates are written for French, not translated line by line; placeholders stay
free of grammar. Newspaper names are parodies of the genre (tabloid, business daily, tech
newsletter), never real papers.

## Numbers

Formatted by hand in `src/ui/format.ts` from the `fr` entry in `src/ui/locale/registry.ts`.

| What | English | Français | Note |
| --- | --- | --- | --- |
| Decimal | 0.5 | 0,5 | |
| Thousands | 2,526 | 2 526 | No-break space U+00A0 (French typography wants the narrow U+202F, which no bundled font has) |
| Percent | 43% | 43 % | The French rule: a no-break space before %. Kept despite the tight UI: French apps, banks and papers write it, and "43%" looks foreign to a French reader. Checked in the screenshots |
| Thousand / million / 10^9 / 10^12 | K / M / B / T | k / M / Md / Bn | Changed. See below |
| Bigger (idle) | Qa, Qi, Sx ... | Qa, Qi, Sx ... | Kept in every language |
| Cash (dollars) | $850M, $1.2B | 850 M $, 1,2 Md $ | Dollar sign after the amount, with no-break spaces, as French writes currency |
| Hours, minutes, seconds | 3h 12m, 4m 05s | 3 h 12 min, 4 min 05 s | The French (SI) symbols; "m" is the metre in French |
| Days (durations) | 2d 4h | 2 j 4 h | "j" for jour, as French apps write it ("d" is English) |

**Why k / M / Md / Bn.** In French "billion" is 10^12 and 10^9 is "milliard", so the English "B"
for 10^9 would make 1.2 billion dollars read as 1.2 trillion (and "T" would read as "trillion",
10^18).

- **Thousand: k.** The SI prefix and the French short form ("10 k€", "un salaire à 50 k");
  lower case, as French writes it.
- **Million: M.** Universal ("850 M$").
- **10^9: Md.** The official abbreviation of "milliard", used by the Banque de France, Insee and
  the business press ("1,2 Md€", "Mds" in plural headlines). "Mrd" is German.
- **10^12: Bn.** "Billion" has no fixed short form in French; "Bn" cannot be read as "milliard"
  or "million" and is three characters at most, as the test requires. It only shows on huge cash
  piles late in a run.
