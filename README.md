# Les Mini-Jeux Français

Four Minecraft-style French escape games in one page. Open `index.html` in a browser, or turn on GitHub Pages for this repo. There is nothing to install.

Each game has three rooms with five locks in each, so 15 questions. A setup screen lets the teacher choose the topics and the question types: multiple choice, typed answers with accent buttons, or both.

| Mode | Setting | Grammar |
|---|---|---|
| 1 | **Le Louvre**: locked in overnight, past a sleeping guard and a talking Joconde | Adjective agreement and position: colours, regular, -e, irregular (heureux, gentil, génial…), beau/nouveau/vieux (bel, nouvel, vieil), and the BAGS rhyme |
| 2 | **L'école**: Madame Sévère has confiscated your pencil case | School subjects with le/la/l'/les, opinions and reasons (j'aime la musique parce que…), je suis fort(e) en…, and reading the timetable (à neuf heures et quart) |
| 3 | **La tour Eiffel**: the lift left without you, and the pigeons are on strike | Prepositions of place (with pictures), au/à la/à l'/aux, à/en/au/dans (en ville, dans ma ville, à Paris, en France), and directions on a map |
| 4 | **Le parc d'attractions**: fifteen golden tokens for a ride on the big wheel | pouvoir, vouloir, devoir, savoir and aimer, adorer, détester, préférer + infinitive; ne … pas round the first verb; asking with tu |

The vocabulary, genders and grammar come from the French department's own sheets:
- the CE vocabulary list and the IIs CE vocab pack;
- Adjectives (Scholarship French) and the written activity on adjectival agreement;
- Personal descriptions and the My school booklet;
- the whole-school matrix and the Dynamo 1 schemes of work (Modules 2 and 5).

Controls: WASD to walk, the mouse to look, E or a click to use, Esc to pause. On a tablet, use the on-screen stick and the USE button.

## Quick practice: Word Blaster

The **Quick practice** button on the title screen opens a typing game for the mode picked above it. Pigeons swoop over Paris carrying a French phrase with a gap, plus its English (*les ___ vélos · the small bikes*). Type the missing French and press Enter to shoo them away. It uses the topics ticked on the title screen and has accent buttons; an answer with only an accent wrong still hits, for fewer points. Three hearts, faster waves, a best score for each mode, and a list of things to practise at the end.

## Les verbes modaux: two lessons for Year 6 (`modaux/`)

A theme-park unit on a modal verb + an infinitive, built for two one-hour lessons. It uses the same park, words and pictures as Mode 4.

- `modaux/lecon-1.html`: **pouvoir and vouloir**. A shooting gallery for the verb forms, a sentence builder, park signs and the ticket booth (on peut / on ne peut pas, tu veux … ?), and a rollercoaster race.
- `modaux/lecon-2.html`: **devoir, savoir, aimer, adorer, détester, préférer**. The shooting gallery, a pouvoir / vouloir / devoir / savoir sort, likes and dislikes with faces, and a mixed race.
- `modaux/Fiche-modaux-lecon-1.pdf` and `modaux/Fiche-modaux-lecon-2.pdf`: four-page worksheets for each lesson (two pages of tasks with a story and a challenge, a help page, and the answers). Rebuild them with `python3 modaux/src/build_fiches.py` (needs node, Chrome and `npm i @fontsource/lexend`).

The pages work on an iPad: every game is tap-only, apart from the typed answers. Lesson 2 links to the 3D park (`index.html#parc`), and Mode 4's title screen links back to both lessons and both worksheets.
