# Les Mini-Jeux Français

Five Minecraft-style French escape games in one page, with listening games for every topic. Open `index.html` in a browser, or turn on GitHub Pages for this repo. There is nothing to install.

Each game has three rooms with five locks in each, so 15 questions. A setup screen lets the teacher choose the topics and the question types: multiple choice, typed answers with accent buttons, or both.

| Mode | Setting | Grammar |
|---|---|---|
| 1 | **Le Louvre**: locked in overnight, past a sleeping guard and a talking Joconde | Adjective agreement and position: colours, regular, -e, irregular (heureux, gentil, génial…), beau/nouveau/vieux (bel, nouvel, vieil), and the BAGS rhyme |
| 2 | **L'école**: Madame Sévère has confiscated your pencil case | School subjects with le/la/l'/les, opinions and reasons (j'aime la musique parce que…), je suis fort(e) en…, and reading the timetable (à neuf heures et quart) |
| 3 | **La tour Eiffel**: the lift left without you, and the pigeons are on strike | Prepositions of place (with pictures), au/à la/à l'/aux, à/en/au/dans (en ville, dans ma ville, à Paris, en France), and directions on a map |
| 4 | **Le parc d'attractions**: fifteen golden tokens for a ride on the big wheel | pouvoir, vouloir, devoir, savoir and aimer, adorer, détester, préférer + infinitive; ne … pas round the first verb; asking with tu |
| 5 | **Dans ma ville**: a town rallye round Belleville, fifteen stickers, then the view from the château | Places in town with le / la / l' / les, il y a un / une / des and il n'y a pas de, aller + au / à la / à l' / aux, on peut + infinitive, and inviting a friend out (tu veux sortir ?) |

The vocabulary, genders and grammar come from the French department's own sheets:
- the CE vocabulary list and the IIs CE vocab pack;
- Adjectives (Scholarship French) and the written activity on adjectival agreement;
- Personal descriptions and the My school booklet;
- the whole-school matrix and the Dynamo 1 schemes of work (Modules 2 and 5).

Controls: WASD to walk, the mouse to look, E or a click to use, Esc to pause. On a tablet, use the on-screen stick and the USE button.

## Quick practice: Word Blaster

The **Quick practice** button on the title screen opens a typing game for the mode picked above it. Pigeons swoop over Paris carrying a French phrase with a gap, plus its English (*les ___ vélos · the small bikes*). Type the missing French and press Enter to shoo them away. It uses the topics ticked on the title screen and has accent buttons; an answer with only an accent wrong still hits, for fewer points. Three hearts, faster waves, a best score for each mode, and a list of things to practise at the end.

## Écoute ! listening games (`ecoute/`)

The **🎧 Écoute !** button on the title screen opens listening games for the mode picked above it. Every lesson page, both trainers and the verb gym link to it too. There are six topics, one for each mode plus the verbs, with 857 clips recorded in ElevenLabs by two native French voices, Chloé and Antoine. Every word and sentence is recorded in both voices.

| Topic | What pupils hear |
|---|---|
| Le Louvre | nouns with adjectives (un chat noir, un vieil ami); *ami or amie?*, where only the adjective tells you (Mon amie est petite) |
| L'école | the subjects with le / la / l' / les; opinions and reasons; the time (midi moins le quart); the timetable |
| La tour Eiffel | où est le chat ? (sur, sous, à côté du …); au / à la / à l' / aux; à Londres, en France, au Japon; directions |
| Le parc d'attractions | modal sentences from the modaux lessons, with their pictures; *yes or no?*, listening for ne … pas |
| Dans ma ville | the 24 places with their pictures; je vais au / à la; il y a / il n'y a pas de; on peut; aller; invitations and replies |
| Les verbes | *one or more than one?* (il finit / ils finissent, elle aime / elles‿aiment); *who is it?* (nous mangeons, j'habite); all 64 infinitives |

Games: Écoute et choisis (choose the meaning), Les images (tap the picture), Trie ! (tap the right box), Le mot qui manque (missing word), Vrai ou faux, Dictée (with Relaxed / Strict accents and accent buttons) and Contre la montre (60 seconds). Each topic also has one or two short dialogues between Chloé and Antoine with comprehension questions, a "show the words" switch, and a replay button on every line. 🐢 plays any clip slowly. Pupils can choose the voice and which parts of the topic to practise; the page remembers this on each device.

The verb gym has its own **Écoute** stations built on the same clips: which verb did you hear?, dictée of infinitives, one or more than one?, who is it? and what does it mean?

How the audio was made: `ecoute/src/build_bank.js` builds the script and the question bank (`ecoute/bank.js`) from the units' own word banks, and writes the clip list. The clips were made with Eleven Multilingual v2, then every clip was transcribed by ElevenLabs Scribe and compared with its script; garbled or hesitant clips were made again. The levels were then evened out (the same loudness for both voices, a short silence before and after).

## La Salle de Gym: the verb trainer (`verbes/`)

The **La Salle de Gym** button on the title screen opens a verb trainer for the present tense. It brings the Latin Verb Builder's activities across to French: 64 verbs in five groups (regular -er, -er with a spelling change, regular -ir, regular -re, and irregulars such as être, avoir, aller, faire, prendre and the modals). Filters at the top choose the groups and the persons, or **Choose verbs** opens a list of all 64 verbs to tick your own selection, with quick picks for the big four, the -er verbs and all regular verbs. The page remembers the filters on each device.

- **Trier**: sort verbs into their groups. A wrong pick explains why (e.g. *aller ends in -er, but je vais, nous allons: it is irregular*).
- **Construire**: snap pronoun + stem + ending bricks together, with j’ before a vowel. Regular groups only.
- **La Gym**: stations in five groups.
  - *Verb forms*: conjugate, gapped tables (with and without a word bank), pick the ending, match the forms.
  - *Vocabulary*: which verb? (English → infinitive), type the infinitive, infinitive anagrams, Beat the Robot with infinitives, vocab boxing, match the meanings, one of three.
  - *Translation*: French to English, English to French.
  - *Spelling*: anagrams and Beat the Robot with verb forms.
  - *Les pronoms*: who's who (English → pronoun), swap in a pronoun (Marie → elle, mon frère et moi → nous), which pronoun fits the verb ending, tu or vous, je or j', match the pronouns, type the pronoun. A wrong answer is never one that would also be right (nous and on, il / elle / on with the same form, ils and elles).
  - *Games*: Boxing.
- **Accents**: Relaxed (achete counts for achète) or Strict (accents must be right, with accent buttons under the typing boxes and a "check the accents" note when only an accent is wrong). Saved per device with the other filters.
- **Fiches**: printable worksheets from the same stations, with an answer key.

The boxing gloves and the robot in `verbes/gym/` are blocky voxel pictures made in Gemini to match the Mini-Jeux.

`verbes/gym.js` and `verbes/worksheet.js` are forks of the Verb Builder's shared files. The only change is that the language name and the praise word can be set (`langName: 'French'`, `praise: 'Bravo !'`); Latin stays the default.

## Les verbes modaux: two lessons for Year 6 (`modaux/`)

A theme-park unit on a modal verb + an infinitive, built for two one-hour lessons. It uses the same park, words and pictures as Mode 4.

- `modaux/lecon-1.html`: **pouvoir and vouloir**. A shooting gallery for the verb forms, a sentence builder, park signs and the ticket booth (on peut / on ne peut pas, tu veux … ?), and a rollercoaster race.
- `modaux/lecon-2.html`: **devoir, savoir, aimer, adorer, détester, préférer**. The shooting gallery, a pouvoir / vouloir / devoir / savoir sort, likes and dislikes with faces, and a mixed race.
- `modaux/infinitifs.html`: **the infinitives trainer**. Match the park infinitives to their meanings, pick the infinitive after a modal (je veux manger, not mange), sort -er / -re / -oir endings, and a race.
- `modaux/Fiche-modaux-lecon-1.pdf` and `modaux/Fiche-modaux-lecon-2.pdf`: four-page worksheets for each lesson (two pages of tasks with a story and a challenge, a help page, and the answers). Rebuild them with `python3 modaux/src/build_fiches.py` (needs node, Chrome and `npm i @fontsource/lexend`).

The pages work on an iPad: every game is tap-only, apart from the typed answers. Lesson 2 links to the 3D park (`index.html#parc`), and Mode 4's title screen links back to both lessons and both worksheets.

## Dans ma ville: two lessons (`ville/`)

A town unit that follows the Year 6 Michaelmas scheme of work (places in town, il y a / il n'y a pas de, à + the article, on peut + infinitive, tu veux sortir ?). The places come from the Linguascope "En ville" and "Les magasins" sheets and Dynamo 1 Module 5; the same word list (`ville/data.js`) feeds the lessons, the worksheets and Mode 5.

- `ville/lecon-1.html`: **les endroits, il y a**. Tap the place on a town map, sort le / la / l' / les, build "Dans ma ville, il y a … / il n'y a pas de …" sentences, and a bus race.
- `ville/lecon-2.html`: **où vas-tu ? on peut … tu veux sortir ?** A shooting gallery for au / à la / à l' / aux, what you can do at each place, aller sentences, replying to invitations from your diary, and a bus race.
- `ville/aller.html`: **the aller trainer**. A shooting gallery for the six forms, a who-goes sort, sentences with aller (positive, negative and questions), and a bus race.
- `ville/Fiche-ville-lecon-1.pdf` and `ville/Fiche-ville-lecon-2.pdf`: four-page worksheets (tasks, a challenge, a help page and answers). Rebuild them with `python3 ville/src/build_fiches.py`.

On the title screen, each unit's lesson and worksheet buttons show only when its own mode is selected (Mode 4 for the modal verbs, Mode 5 for the town).
