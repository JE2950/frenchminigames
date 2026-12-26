// Builds the listening bank for Écoute ! from the units' own word banks.
// Writes ecoute/bank.js (window.ECOUTE: units, sets, items, dialogues) and ecoute/src/clips.json (what ElevenLabs reads).
// Voices: c = Chloé (female), a = Antoine (male). Each word or sentence is recorded in both voices; dialogue lines have one speaker.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
global.window = {};
require(path.join(ROOT, 'ville/data.js')); require(path.join(ROOT, 'modaux/data.js')); require(path.join(ROOT, 'verbes/data.js'));
const V = window.VILLE, M = window.MODAUX, VB = window.VERBES;
const cap = s => s[0].toUpperCase() + s.slice(1);

const units = [], clips = [];
function unit(id, title, en, link, sets, dialogues) {
  units.push({ id, title, en, link, sets, dialogues: dialogues || [] });
  for (const s of sets) for (const it of s.items) {
    if (it.id) continue;   // the same item used in a second set: one clip
    it.id = `${id}-${s.id}-${String(s.items.indexOf(it) + 1).padStart(2, '0')}`;
    // every word and sentence in both voices, unless the line belongs to one speaker; files are <id>-c.mp3 and <id>-a.mp3
    it.voices = it.voice ? [it.voice] : ['c', 'a']; delete it.voice;
    for (const v of it.voices) clips.push({ id: `${it.id}-${v}`, voice: v, text: it.say || it.fr });
  }
  for (const d of dialogues || []) d.lines.forEach((l, i) => {
    l.id = `${id}-${d.id}-${String(i + 1).padStart(2, '0')}`;
    clips.push({ id: l.id, voice: l.voice, text: l.say || l.fr });
  });
}
const it = (fr, en, extra) => Object.assign({ fr, en }, extra || {});
// a dialogue: lines as [voice, French, English], then questions [question, right, wrong, wrong, wrong]
const dlg = (id, title, en, who, lines, qs) => ({ id, title, en, who, lines: lines.map(([voice, fr, enl]) => ({ voice, fr, en: enl })), qs: qs.map(([q, right, ...wrong]) => ({ q, right, wrong })) });
const WHO = { c: 'Chloé', a: 'Antoine' };

// ═══ 1. Le Louvre: adjectives ═══
const PHR = [
  ['un chat noir', 'a black cat'], ['une chemise blanche', 'a white shirt'], ['un chapeau vert', 'a green hat'], ['une robe verte', 'a green dress'], ['une voiture rouge', 'a red car'],
  ['des fleurs jaunes', 'some yellow flowers'], ['un vélo bleu', 'a blue bike'], ['une cravate violette', 'a purple tie'], ['un chat gris', 'a grey cat'], ['une porte rose', 'a pink door'],
  ['un grand jardin', 'a big garden'], ['une petite maison', 'a small house'], ['un petit garçon', 'a little boy'], ['une grande école', 'a big school'], ['une jolie robe', 'a pretty dress'],
  ['un livre intéressant', 'an interesting book'], ['une histoire intéressante', 'an interesting story'], ['un sac lourd', 'a heavy bag'], ['un professeur strict', 'a strict teacher'],
  ['une voiture rapide', 'a fast car'], ['une maison moderne', 'a modern house'], ['une histoire drôle', 'a funny story'], ['un chien heureux', 'a happy dog'], ['une fille heureuse', 'a happy girl'],
  ['un garçon paresseux', 'a lazy boy'], ['une sœur sportive', 'a sporty sister'], ['un gentil garçon', 'a kind boy'], ['une longue robe', 'a long dress'], ['un bon livre', 'a good book'],
  ['une bonne histoire', 'a good story'], ['une voiture chère', 'an expensive car'], ['un beau chapeau', 'a beautiful hat'], ['une belle maison', 'a beautiful house'], ['un bel homme', 'a handsome man'],
  ['un vieux vélo', 'an old bike'], ['une vieille dame', 'an old lady'], ['un vieil ami', 'an old friend'], ['un nouveau livre', 'a new book'], ['une nouvelle voiture', 'a new car'],
  ['un nouvel ami', 'a new friend'], ['les yeux bleus', 'blue eyes'], ['les cheveux blonds', 'blonde hair'], ['les cheveux longs', 'long hair'], ['les cheveux roux', 'ginger hair'],
  ['une chemise démodée', 'an old-fashioned shirt'], ['un chapeau affreux', 'an awful hat'], ['une ville calme', 'a quiet town'], ['un chien dangereux', 'a dangerous dog'],
].map(([fr, en]) => it(fr, en, { gap: fr.split(' ').find((w, i) => i > 0 && !/^(chat|chemise|pull|robe|voiture|fleurs|vélo|cravate|porte|jardin|maison|garçon|école|livre|histoire|sac|professeur|chien|fille|sœur|chapeau|homme|dame|ami|yeux|cheveux|ville)$/.test(w)) }));
// Ami or amie? The two words sound the same, so only the adjective tells you.
const AMI = [['grand', 'grande', 'tall'], ['petit', 'petite', 'short'], ['intelligent', 'intelligente', 'clever'], ['sportif', 'sportive', 'sporty'], ['heureux', 'heureuse', 'happy'],
  ['gentil', 'gentille', 'kind'], ['sérieux', 'sérieuse', 'serious'], ['paresseux', 'paresseuse', 'lazy'], ['bavard', 'bavarde', 'chatty'], ['amusant', 'amusante', 'funny'],
  ['généreux', 'généreuse', 'generous'], ['blond', 'blonde', 'fair-haired']];
const amiItems = AMI.flatMap(([m, f, en]) => [it(`Mon ami est ${m}.`, `My (boy) friend is ${en}.`, { cls: 'boy', gap: m }), it(`Mon amie est ${f}.`, `My (girl) friend is ${en}.`, { cls: 'girl', gap: f })]);
unit('louvre', 'Le Louvre', 'Adjectives: colours, agreement and position', '../index.html#louvre', [
  { id: 'phr', name: 'Nouns and adjectives', en: 'un chat noir, une petite maison, un vieil ami …', games: ['choose', 'dictee', 'gap', 'tf', 'speed'], items: PHR },
  { id: 'ami', name: 'Ami or amie?', en: 'They sound the same: listen to the adjective', games: ['classify', 'dictee', 'gap'], classes: { boy: 'mon ami (a boy)', girl: 'mon amie (a girl)' }, items: amiItems },
], [
  dlg('d1', 'Ma famille', 'Chloé describes her family', 'Chloé and Antoine', [
    ['a', 'Comment est ta sœur ?', 'What is your sister like?'], ['c', 'Ma sœur est grande et sportive. Elle a les cheveux longs et les yeux verts.', 'My sister is tall and sporty. She has long hair and green eyes.'],
    ['a', 'Et ton frère ?', 'And your brother?'], ['c', 'Mon frère est petit et un peu paresseux, mais il est très drôle.', 'My brother is small and a bit lazy, but he is very funny.']],
    [['What colour are the sister’s eyes?', 'green', 'blue', 'brown', 'grey'], ['What is the brother like?', 'small, a bit lazy and very funny', 'tall and sporty', 'small and serious', 'tall and funny'],
     ['What kind of hair does the sister have?', 'long', 'short', 'blonde', 'ginger']]),
  dlg('d2', 'Au musée', 'Antoine and Chloé look at a painting in the Louvre', 'Antoine and Chloé', [
    ['c', 'Regarde ce tableau ! Il est magnifique.', 'Look at this painting! It is magnificent.'], ['a', 'Oui. J’aime la vieille dame avec le chapeau noir.', 'Yes. I like the old lady with the black hat.'],
    ['c', 'Moi, je préfère le petit chien blanc.', 'I prefer the little white dog.'], ['a', 'Il est mignon, mais le tableau est très cher !', 'It is cute, but the painting is very expensive!']],
    [['What does Antoine like in the painting?', 'the old lady with the black hat', 'the little white dog', 'the young man', 'the red flowers'],
     ['What does Chloé prefer?', 'the little white dog', 'the old lady', 'the black hat', 'the big garden'], ['What does Antoine say about the painting at the end?', 'it is very expensive', 'it is ugly', 'it is new', 'it is small']]),
]);

// ═══ 2. L'école: subjects, opinions, the time ═══
const SUBJ = [['les maths', 'maths'], ['le français', 'French'], ['l’anglais', 'English'], ['l’histoire', 'history'], ['la géographie', 'geography'], ['les sciences', 'science'],
  ['l’informatique', 'IT'], ['l’EPS', 'PE'], ['la musique', 'music'], ['le dessin', 'art'], ['la technologie', 'technology'], ['le théâtre', 'drama'], ['le latin', 'Latin'],
  ['l’allemand', 'German'], ['l’espagnol', 'Spanish'], ['la biologie', 'biology'], ['la chimie', 'chemistry'], ['la physique', 'physics']]
  // l’EPS on its own: only Antoine’s recording reads the letters clearly
  .map(([fr, en]) => it(fr, en, { ...(fr === 'l’EPS' ? { say: 'l’É.P.S.', voice: 'a' } : {}), cls: fr.startsWith('les') ? 'les' : fr.startsWith('l’') ? 'l’' : fr.split(' ')[0], gap: fr.split(/[ ’]/)[0] + (fr.includes('’') ? '’' : '') }));
const OPIN = [
  ['J’adore la musique parce que c’est amusant.', 'I love music because it’s fun.', 'like'], ['J’aime le dessin parce que c’est créatif.', 'I like art because it’s creative.', 'like'],
  ['J’aime bien l’histoire parce que c’est intéressant.', 'I really like history because it’s interesting.', 'like'], ['J’aime assez le français parce que le prof est sympa.', 'I quite like French because the teacher is nice.', 'like'],
  ['J’adore l’EPS parce que c’est facile.', 'I love PE because it’s easy.', 'like'], ['J’aime les sciences parce que c’est intéressant.', 'I like science because it’s interesting.', 'like'],
  ['Je n’aime pas les maths parce que c’est difficile.', 'I don’t like maths because it’s difficult.', 'dislike'], ['Je déteste la géographie parce que c’est ennuyeux.', 'I hate geography because it’s boring.', 'dislike'],
  ['Je n’aime pas l’anglais parce que le prof est trop sévère.', 'I don’t like English because the teacher is too strict.', 'dislike'], ['Je déteste la technologie parce que c’est nul.', 'I hate technology because it’s rubbish.', 'dislike'],
  ['Je n’aime pas du tout le théâtre parce que c’est ennuyeux.', 'I don’t like drama at all because it’s boring.', 'dislike'], ['Je déteste l’informatique parce que c’est difficile.', 'I hate IT because it’s difficult.', 'dislike'],
].map(([fr, en, cls]) => it(fr, en, { cls, say: fr === 'l’EPS' ? 'l’EPS.' : fr }));
const TIMES = [['8h00', 'Il est huit heures.'], ['8h15', 'Il est huit heures et quart.'], ['8h30', 'Il est huit heures et demie.'], ['8h45', 'Il est neuf heures moins le quart.'],
  ['9h15', 'Il est neuf heures et quart.'], ['10h00', 'Il est dix heures.'], ['10h10', 'Il est dix heures dix.'], ['10h30', 'Il est dix heures et demie.'], ['11h45', 'Il est midi moins le quart.'],
  ['12h00', 'Il est midi.'], ['1h00', 'Il est une heure.'], ['2h20', 'Il est deux heures vingt.'], ['3h40', 'Il est quatre heures moins vingt.'], ['4h05', 'Il est quatre heures cinq.'],
  ['2h50', 'Il est trois heures moins dix.'], ['7h25', 'Il est sept heures vingt-cinq.']]
  .map(([t, fr]) => it(fr, t.replace('h', ':'), { gap: fr.replace(/^Il est /, '').replace(/\.$/, '') }));
const TT = [['Le lundi, à neuf heures, j’ai maths.', 'On Mondays at nine o’clock I have maths.'], ['Le mardi, à dix heures et demie, j’ai histoire.', 'On Tuesdays at half past ten I have history.'],
  ['Le mercredi, à huit heures et demie, j’ai EPS.', 'On Wednesdays at half past eight I have PE.'], ['Le jeudi, à onze heures et quart, j’ai musique.', 'On Thursdays at quarter past eleven I have music.'],
  ['Le vendredi, à midi moins le quart, j’ai dessin.', 'On Fridays at quarter to twelve I have art.'], ['Le lundi, à deux heures, j’ai français.', 'On Mondays at two o’clock I have French.'],
  ['Le jeudi, à neuf heures moins le quart, j’ai sciences.', 'On Thursdays at quarter to nine I have science.'], ['Le mardi, à une heure et demie, j’ai anglais.', 'On Tuesdays at half past one I have English.']]
  .map(([fr, en]) => it(fr, en, { say: fr.replace('EPS', 'E.P.S') }));
unit('ecole', 'L’école', 'School subjects, opinions and the time', '../index.html#ecole', [
  { id: 'subj', name: 'Les matières', en: 'la géographie, l’histoire, les maths …', games: ['choose', 'dictee', 'classify', 'speed'], classes: { le: 'le', la: 'la', 'l’': 'l’', les: 'les' }, items: SUBJ },
  { id: 'opin', name: 'Opinions and reasons', en: 'J’adore la musique parce que c’est amusant.', games: ['choose', 'classify', 'tf'], classes: { like: '👍 likes it', dislike: '👎 doesn’t like it' }, items: OPIN },
  { id: 'time', name: 'Quelle heure est-il ?', en: 'huit heures et demie, midi moins le quart …', games: ['choose', 'gap', 'speed', 'dictee'], items: TIMES },
  { id: 'tt', name: 'The timetable', en: 'Le lundi, à neuf heures, j’ai maths.', games: ['choose', 'tf'], items: TT },
], [
  dlg('d1', 'Ma journée au collège', 'Antoine talks about his school day', 'Chloé and Antoine', [
    ['c', 'Qu’est-ce que tu as le lundi ?', 'What do you have on Mondays?'], ['a', 'À neuf heures, j’ai maths. Je n’aime pas les maths parce que c’est difficile.', 'At nine o’clock I have maths. I don’t like maths because it’s difficult.'],
    ['c', 'Et après ?', 'And after that?'], ['a', 'À dix heures et demie, j’ai dessin. J’adore le dessin parce que c’est créatif !', 'At half past ten I have art. I love art because it’s creative!']],
    [['What does Antoine have at nine o’clock?', 'maths', 'art', 'French', 'music'], ['Why doesn’t he like it?', 'it’s difficult', 'it’s boring', 'the teacher is strict', 'it’s rubbish'],
     ['When does he have art?', 'at half past ten', 'at ten o’clock', 'at quarter past ten', 'at half past nine']]),
  dlg('d2', 'Ta matière préférée', 'Chloé and Antoine talk about favourite subjects', 'Antoine and Chloé', [
    ['a', 'Quelle est ta matière préférée ?', 'What is your favourite subject?'], ['c', 'Ma matière préférée, c’est l’histoire. C’est très intéressant.', 'My favourite subject is history. It’s very interesting.'],
    ['a', 'Tu aimes la géographie ?', 'Do you like geography?'], ['c', 'Non, je déteste la géographie. Le prof est trop sévère !', 'No, I hate geography. The teacher is too strict!']],
    [['What is Chloé’s favourite subject?', 'history', 'geography', 'science', 'English'], ['What does she think of geography?', 'she hates it', 'she loves it', 'she quite likes it', 'she has never studied it'],
     ['Why?', 'the teacher is too strict', 'it’s difficult', 'it’s boring', 'it’s too long']]),
]);

// ═══ 3. La tour Eiffel: prepositions, places, countries, directions ═══
const PREP = [['Le chat est sur la table.', 'The cat is on the table.', 'sur'], ['Le chat est sous la table.', 'The cat is under the table.', 'sous'], ['Le chat est dans la valise.', 'The cat is in the suitcase.', 'dans'],
  ['Le chat est devant le lit.', 'The cat is in front of the bed.', 'devant'], ['Le chat est derrière la chaise.', 'The cat is behind the chair.', 'derrière'], ['Le chat est à côté du sac.', 'The cat is next to the bag.', 'à côté du'],
  ['Le chat est entre la table et la chaise.', 'The cat is between the table and the chair.', 'entre'], ['Le chat est loin de la valise.', 'The cat is far from the suitcase.', 'loin de'],
  ['L’oiseau est sur le lit.', 'The bird is on the bed.', 'sur'], ['L’oiseau est sous la chaise.', 'The bird is under the chair.', 'sous'], ['L’oiseau est dans le sac.', 'The bird is in the bag.', 'dans'],
  ['L’oiseau est derrière la valise.', 'The bird is behind the suitcase.', 'derrière'], ['L’oiseau est devant la table.', 'The bird is in front of the table.', 'devant'], ['L’oiseau est à côté de la chaise.', 'The bird is next to the chair.', 'à côté de'],
  ['L’oiseau est près du lit.', 'The bird is near the bed.', 'près du'], ['Le chat est en face de la porte.', 'The cat is opposite the door.', 'en face de']]
  .map(([fr, en, gap]) => it(fr, en, { gap }));
const AU = [['Je vais au zoo.', 'I am going to the zoo.', 'au'], ['Je vais à la plage.', 'I am going to the beach.', 'à la'], ['Je vais à l’hôpital.', 'I am going to the hospital.', 'à l’'],
  ['Je vais aux toilettes.', 'I am going to the toilets.', 'aux'], ['Je vais au bowling.', 'I am going to the bowling alley.', 'au'], ['Je vais à la bibliothèque.', 'I am going to the library.', 'à la'],
  ['Je vais à l’hôtel.', 'I am going to the hotel.', 'à l’'], ['Je vais au centre sportif.', 'I am going to the sports centre.', 'au'], ['Je vais à la mairie.', 'I am going to the town hall.', 'à la'],
  ['Je vais à l’office de tourisme.', 'I am going to the tourist office.', 'à l’'], ['Je vais à la pâtisserie.', 'I am going to the cake shop.', 'à la'], ['Je vais au centre-ville.', 'I am going to the town centre.', 'au']]
  .map(([fr, en, cls]) => it(fr, en, { cls, gap: cls }));
const WHERE = [['J’habite à Londres.', 'I live in London.', 'à'], ['Je vais à Paris.', 'I am going to Paris.', 'à'], ['J’habite en Angleterre.', 'I live in England.', 'en'], ['Je vais en France.', 'I am going to France.', 'en'],
  ['J’habite en Espagne.', 'I live in Spain.', 'en'], ['Je vais en Italie.', 'I am going to Italy.', 'en'], ['Je vais au Japon.', 'I am going to Japan.', 'au'], ['J’habite aux États-Unis.', 'I live in the USA.', 'aux'],
  ['J’habite à la campagne.', 'I live in the countryside.', 'à'], ['J’habite dans un petit village.', 'I live in a small village.', 'dans'], ['Je vais en ville.', 'I am going into town.', 'en'],
  ['Dans ma ville, il y a un cinéma.', 'In my town there is a cinema.', 'dans']].map(([fr, en, cls]) => it(fr, en, { cls, gap: cls === 'dans' && fr.startsWith('Dans') ? 'Dans' : cls }));
const DIR = [['Allez tout droit.', 'Go straight on.'], ['Tournez à gauche.', 'Turn left.'], ['Tournez à droite.', 'Turn right.'], ['Prenez la première rue à droite.', 'Take the first street on the right.'],
  ['Prenez la deuxième rue à gauche.', 'Take the second street on the left.'], ['Traversez le pont.', 'Cross the bridge.'], ['Au carrefour, tournez à droite.', 'At the crossroads, turn right.'],
  ['Aux feux, tournez à gauche.', 'At the traffic lights, turn left.'], ['Au rond-point, allez tout droit.', 'At the roundabout, go straight on.'], ['C’est près d’ici.', 'It’s near here.'],
  ['C’est loin.', 'It’s far.'], ['C’est à cinq minutes à pied.', 'It’s five minutes on foot.'], ['Traversez la rue.', 'Cross the street.'], ['C’est sur votre gauche.', 'It’s on your left.']].map(([fr, en]) => it(fr, en));
unit('eiffel', 'La tour Eiffel', 'Prepositions, places, countries and directions', '../index.html#eiffel', [
  { id: 'prep', name: 'Où est le chat ?', en: 'sur, sous, dans, devant, derrière, à côté de …', games: ['choose', 'gap', 'tf', 'dictee'], items: PREP },
  { id: 'au', name: 'au, à la, à l’, aux', en: 'Je vais au zoo, à la plage, à l’hôpital, aux toilettes', games: ['classify', 'choose', 'dictee'], classes: { au: 'au', 'à la': 'à la', 'à l’': 'à l’', aux: 'aux' }, items: AU },
  { id: 'where', name: 'à, en, au, aux, dans', en: 'à Londres, en France, au Japon …', games: ['classify', 'choose', 'gap'], classes: { à: 'à', en: 'en', au: 'au', aux: 'aux', dans: 'dans' }, items: WHERE },
  { id: 'dir', name: 'Directions', en: 'Tournez à gauche. Allez tout droit. …', games: ['choose', 'tf', 'speed', 'dictee'], items: DIR },
], [
  dlg('d1', 'Pour aller à la gare ?', 'Antoine asks Chloé the way to the station', 'Antoine and Chloé', [
    ['a', 'Pardon, madame. Pour aller à la gare, s’il vous plaît ?', 'Excuse me. How do I get to the station, please?'], ['c', 'Allez tout droit, puis tournez à gauche aux feux.', 'Go straight on, then turn left at the traffic lights.'],
    ['a', 'C’est loin ?', 'Is it far?'], ['c', 'Non, c’est à cinq minutes à pied. La gare est en face de la banque.', 'No, it’s five minutes on foot. The station is opposite the bank.']],
    [['Where does Antoine want to go?', 'the station', 'the bank', 'the beach', 'the museum'], ['Where does he turn left?', 'at the traffic lights', 'at the roundabout', 'at the crossroads', 'at the bridge'],
     ['Where is the station?', 'opposite the bank', 'next to the bank', 'behind the bank', 'far from the bank']]),
  dlg('d2', 'Où est le chat ?', 'Chloé can’t find her cat', 'Chloé and Antoine', [
    ['c', 'Où est le chat ? Il n’est pas dans sa chambre.', 'Where is the cat? It isn’t in its room.'], ['a', 'Il est sous la table ?', 'Is it under the table?'],
    ['c', 'Non. Ah, regarde ! Il est dans la valise, à côté du lit !', 'No. Oh, look! It is in the suitcase, next to the bed!'], ['a', 'Il veut partir en vacances en France !', 'It wants to go on holiday to France!']],
    [['Where does Antoine think the cat is?', 'under the table', 'on the bed', 'in the garden', 'behind the door'], ['Where is the cat?', 'in the suitcase', 'under the table', 'on the chair', 'in the bag'],
     ['What is next to the suitcase?', 'the bed', 'the table', 'the door', 'the chair']]),
]);

// ═══ 4. Le parc d'attractions: modal verbs (and the modaux lessons) ═══
const PARC_SPEC = [['pouvoir', 'je', 0, 0], ['pouvoir', 'tu', 3, 0], ['pouvoir', 'nous', 11, 1], ['pouvoir', 'ils', 1, 0], ['pouvoir', 'elle', 8, 1],
  ['vouloir', 'je', 2, 0], ['vouloir', 'tu', 1, 0], ['vouloir', 'il', 7, 1], ['vouloir', 'vous', 4, 0], ['vouloir', 'elles', 10, 0],
  ['devoir', 'je', 6, 0], ['devoir', 'on', 15, 0], ['devoir', 'tu', 13, 0], ['devoir', 'nous', 6, 0], ['devoir', 'ils', 6, 1],
  ['savoir', 'je', 11, 0], ['savoir', 'tu', 14, 0], ['savoir', 'il', 11, 1], ['aimer', 'je', 12, 0], ['aimer', 'elle', 5, 0], ['aimer', 'nous', 9, 1],
  ['adorer', 'j', 0, 0], ['adorer', 'ils', 2, 0], ['détester', 'je', 6, 0], ['détester', 'tu', 7, 0], ['préférer', 'je', 3, 0], ['préférer', 'vous', 1, 0],
  ['aimer', 'tu', 0, 0], ['pouvoir', 'on', 5, 0], ['vouloir', 'nous', 9, 0]];
const parcItems = PARC_SPEC.map(([v, p, a, neg]) => { if (neg && !M.negOK(M.ACTS[a])) throw new Error('un/une/des after ne … pas: ' + M.ACTS[a].fr); const s = M.sentence(v, p === 'j' ? 'je' : p, M.ACTS[a], !!neg); return it(s.fr, s.en, { pic: M.ACTS[a].pic, cls: neg ? 'neg' : 'pos', gap: s.f, verb: v }); });
unit('parc', 'Le parc d’attractions', 'pouvoir, vouloir, devoir, savoir, aimer + infinitive', '../modaux/lecon-1.html', [
  { id: 'mod', name: 'At the theme park', en: 'Je peux faire la grande roue. Tu veux manger une glace ?', games: ['choose', 'pic', 'gap', 'tf', 'speed', 'dictee'], items: parcItems },
  { id: 'neg', name: 'Yes or no?', en: 'Listen for ne … pas: je peux / je ne peux pas', games: ['classify'], classes: { pos: '✓ can / wants / likes …', neg: '✗ ne … pas' }, items: parcItems },
], [
  dlg('d1', 'La grande roue', 'Chloé and Antoine decide what to do', 'Chloé and Antoine', [
    ['c', 'Tu veux faire la grande roue ?', 'Do you want to go on the big wheel?'], ['a', 'Non, je ne veux pas. Je préfère monter dans les montagnes russes !', 'No, I don’t want to. I prefer riding the rollercoaster!'],
    ['c', 'D’accord, mais d’abord on doit faire la queue.', 'OK, but first we have to queue.'], ['a', 'Pas de problème. Je peux manger une glace dans la queue !', 'No problem. I can eat an ice cream in the queue!']],
    [['What does Chloé suggest first?', 'the big wheel', 'the rollercoaster', 'the haunted house', 'the bumper cars'], ['What does Antoine prefer?', 'the rollercoaster', 'the big wheel', 'the show', 'the pool'],
     ['What will Antoine do in the queue?', 'eat an ice cream', 'take a photo', 'read the map', 'drink a lemonade']]),
  dlg('d2', 'La maison hantée', 'Antoine is scared of the haunted house', 'Antoine and Chloé', [
    ['a', 'Je déteste la maison hantée. Je ne veux pas entrer !', 'I hate the haunted house. I don’t want to go in!'], ['c', 'Mais tu dois venir ! Mes amis sont là.', 'But you have to come! My friends are there.'],
    ['a', 'Bon, d’accord. Mais je vais crier très fort !', 'Fine, OK. But I’m going to scream really loudly!'], ['c', 'Et après, on peut gagner un nounours.', 'And afterwards, we can win a teddy bear.']],
    [['What does Antoine hate?', 'the haunted house', 'the big wheel', 'queueing', 'the show'], ['Why must he come?', 'her friends are there', 'it’s free', 'it’s raining', 'it’s closing'],
     ['What can they do afterwards?', 'win a teddy bear', 'eat candyfloss', 'swim in the pool', 'see the show']]),
]);

// ═══ 5. Dans ma ville: places, au / à la, il y a, on peut, aller, invitations ═══
const P = V.PLACES;
const placeItems = P.map(p => it(V.the(p), V.theEn(p), { pic: p.pic, cls: p.art === 'l’' || p.art === "l'" ? 'l’' : p.art, gap: p.art === 'l’' || p.art === "l'" ? 'l’' : p.art }));
const toItems = P.filter((_, i) => i % 3 !== 2).map(p => { const t = V.to(p); const w = t.startsWith('aux') ? 'aux' : t.startsWith('au ') ? 'au' : t.startsWith('à l’') ? 'à l’' : 'à la';
  return it(`Je vais ${t}.`, `I am going to ${V.theEn(p)}.`, { pic: p.pic, cls: w, gap: w }); });
const ILYA = [['gare', 1], ['piscine', 1], ['cinéma', 1], ['château', 1], ['patinoire', 0], ['stade', 0], ['musée', 1], ['gare', 0], ['magasins', 1], ['église', 0], ['parc', 1], ['banque', 0]]
  .map(([k, yes]) => { const p = P.find(x => x.fr === k); return yes ? it(`Dans ma ville, il y a ${V.a(p)}.`, `In my town there is ${V.aEn(p)}.`.replace('there is some', 'there are some'), { pic: p.pic, cls: 'yes', gap: V.a(p).split(' ')[0] })
    : it(`Dans ma ville, il n’y a pas ${V.de(p)}.`, `In my town there isn’t ${V.aEn(p)}.`.replace('isn’t some', 'aren’t any'), { pic: p.pic, cls: 'no', gap: V.de(p).startsWith('d’') ? 'd’' : 'de' }); });
const PEUT = ['piscine', 'cinéma', 'gare', 'boulangerie', 'stade', 'musée', 'patinoire', 'café', 'poste', 'parc']
  .map(k => { const p = P.find(x => x.fr === k); return it(`${cap(V.to(p))}, on peut ${p.go}.`, `At ${V.theEn(p)} you can ${p.goEn}.`, { pic: p.pic }); });
const ALLER = [['je', 'parc', 'I am going to the park.'], ['tu', 'cinéma', 'You are going to the cinema.'], ['il', 'stade', 'He is going to the stadium.'], ['elle', 'piscine', 'She is going to the swimming pool.'],
  ['nous', 'café', 'We are going to the café.'], ['vous', 'gare', 'You are going to the station.'], ['ils', 'patinoire', 'They are going to the ice rink.'], ['elles', 'magasins', 'They are going to the shops.'],
  ['on', 'marché', 'We are going to the market.']].map(([pr, k, en]) => { const p = P.find(x => x.fr === k), f = V.ALLER[pr];
    return it(`${cap(pr === 'je' ? 'je' : pr)} ${f} ${V.to(p)}.`, en, { pic: p.pic, gap: f, cls: pr }); });
const INV = [['Tu veux aller au cinéma samedi ?', 'Do you want to go to the cinema on Saturday?', 'q', 'c'], ['Oui, je veux bien. Bonne idée !', 'Yes, I’d like to. Good idea!', 'yes', 'a'],
  ['Tu veux aller à la piscine ce soir ?', 'Do you want to go to the swimming pool this evening?', 'q', 'a'], ['Désolée, je ne peux pas. Je dois faire mes devoirs.', 'Sorry, I can’t. I have to do my homework.', 'no', 'c'],
  ['Tu veux venir au parc cet après-midi ?', 'Do you want to come to the park this afternoon?', 'q', 'c'], ['Pourquoi pas ? On peut jouer au foot.', 'Why not? We can play football.', 'yes', 'a'],
  ['On va au café ?', 'Shall we go to the café?', 'q', 'a'], ['Non, merci. Je ne veux pas.', 'No, thanks. I don’t want to.', 'no', 'c'],
  ['Tu veux aller à la patinoire dimanche ?', 'Do you want to go to the ice rink on Sunday?', 'q', 'c'], ['Tu rigoles ! Je déteste ça.', 'You’re joking! I hate that.', 'no', 'a'],
  ['On se retrouve où ?', 'Where shall we meet?', 'q', 'a'], ['Devant le cinéma, à deux heures.', 'In front of the cinema, at two o’clock.', 'ans', 'c']]
  .map(([fr, en, cls, voice]) => it(fr, en, { cls, voice }));
unit('ville', 'Dans ma ville', 'Places in town, au / à la, il y a, on peut, aller, invitations', '../ville/lecon-1.html', [
  { id: 'place', name: 'Les endroits', en: 'la gare, le cinéma, l’église, les magasins …', games: ['pic', 'choose', 'classify', 'speed', 'dictee'], classes: { le: 'le', la: 'la', 'l’': 'l’', les: 'les' }, items: placeItems },
  { id: 'to', name: 'Je vais au / à la …', en: 'Je vais au cinéma, à la gare, à l’église, aux magasins', games: ['classify', 'pic', 'gap', 'dictee'], classes: { au: 'au', 'à la': 'à la', 'à l’': 'à l’', aux: 'aux' }, items: toItems },
  { id: 'ilya', name: 'il y a … / il n’y a pas de …', en: 'Dans ma ville, il y a une piscine, mais il n’y a pas de gare.', games: ['classify', 'tf', 'gap'], classes: { yes: '✓ il y a', no: '✗ il n’y a pas de' }, items: ILYA },
  { id: 'peut', name: 'On peut …', en: 'À la piscine, on peut nager.', games: ['choose', 'pic', 'tf'], items: PEUT },
  { id: 'aller', name: 'aller', en: 'je vais, tu vas, il va, nous allons …', games: ['choose', 'gap', 'dictee'], items: ALLER },
  { id: 'inv', name: 'Tu veux sortir ?', en: 'inviting, accepting and saying no', games: ['choose', 'classify'], classes: { q: '❓ an invitation or question', yes: '✓ yes', no: '✗ no', ans: '📍 where and when' }, items: INV },
], [
  dlg('d1', 'Samedi soir', 'Chloé invites Antoine out', 'Chloé and Antoine', [
    ['c', 'Salut Antoine ! Tu veux aller au cinéma samedi soir ?', 'Hi Antoine! Do you want to go to the cinema on Saturday evening?'], ['a', 'Désolé, je ne peux pas. Je dois aller chez ma grand-mère.', 'Sorry, I can’t. I have to go to my grandmother’s.'],
    ['c', 'Et dimanche ? On peut aller à la patinoire.', 'And Sunday? We can go to the ice rink.'], ['a', 'Oui, je veux bien ! On se retrouve devant la gare à deux heures ?', 'Yes, I’d like to! Shall we meet in front of the station at two o’clock?']],
    [['Why can’t Antoine go on Saturday?', 'he has to go to his grandmother’s', 'he has homework', 'he is ill', 'he hates films'], ['Where will they go on Sunday?', 'the ice rink', 'the cinema', 'the swimming pool', 'the park'],
     ['Where and when will they meet?', 'in front of the station at two o’clock', 'at the cinema at two o’clock', 'in front of the station at ten o’clock', 'at the ice rink at four o’clock']]),
  dlg('d2', 'Ma ville', 'Antoine describes his town', 'Antoine and Chloé', [
    ['c', 'Comment est ta ville ?', 'What is your town like?'], ['a', 'C’est une petite ville. Il y a un château, un parc et une piscine.', 'It’s a small town. There is a castle, a park and a swimming pool.'],
    ['c', 'Il y a un cinéma ?', 'Is there a cinema?'], ['a', 'Non, il n’y a pas de cinéma. Mais on peut aller au café et au marché.', 'No, there isn’t a cinema. But you can go to the café and the market.']],
    [['What is Antoine’s town like?', 'small', 'big', 'modern', 'boring'], ['Which of these is NOT in his town?', 'a cinema', 'a castle', 'a park', 'a swimming pool'],
     ['Where can you go instead?', 'the café and the market', 'the shops and the station', 'the museum and the church', 'the stadium and the ice rink']]),
]);

// ═══ 6. Les verbes: singular or plural, verb forms, infinitives ═══
// Singular or plural? Only pairs you can hear: a different sound or a liaison (elles‿aiment).
const SP = [['il finit', 'ils finissent', 'finir', 'finish'], ['elle vend', 'elles vendent', 'vendre', 'sell'], ['il prend', 'ils prennent', 'prendre', 'take'], ['il a', 'ils ont', 'avoir', 'have'],
  ['il est', 'ils sont', 'être', 'be'], ['elle fait', 'elles font', 'faire', 'do'], ['il va', 'ils vont', 'aller', 'go'], ['il peut', 'ils peuvent', 'pouvoir', 'can'], ['elle veut', 'elles veulent', 'vouloir', 'want'],
  ['il doit', 'ils doivent', 'devoir', 'must'], ['il boit', 'ils boivent', 'boire', 'drink'], ['elle lit', 'elles lisent', 'lire', 'read'], ['il dort', 'ils dorment', 'dormir', 'sleep'],
  ['elle aime', 'elles aiment', 'aimer', 'like'], ['il arrive', 'ils arrivent', 'arriver', 'arrive'], ['il choisit', 'ils choisissent', 'choisir', 'choose']];
const EN3 = { finish: ['he finishes', 'they finish'], sell: ['she sells', 'they sell'], take: ['he takes', 'they take'], have: ['he has', 'they have'], be: ['he is', 'they are'], do: ['she does', 'they do'],
  go: ['he goes', 'they go'], can: ['he can', 'they can'], want: ['she wants', 'they want'], must: ['he must', 'they must'], drink: ['he drinks', 'they drink'], read: ['she reads', 'they read'],
  sleep: ['he sleeps', 'they sleep'], like: ['she likes', 'they like'], arrive: ['he arrives', 'they arrive'], choose: ['he chooses', 'they choose'] };
const spItems = SP.flatMap(([s, p, inf, k]) => [it(s, EN3[k][0], { cls: 'sing', gap: s.split(' ')[1], inf }), it(p, EN3[k][1], { cls: 'plur', gap: p.split(' ')[1], inf })]);
const FORMS = [['nous mangeons', 'we eat'], ['vous finissez', 'you finish'], ['nous allons', 'we go'], ['vous faites', 'you do'], ['nous sommes', 'we are'], ['vous êtes', 'you are'],
  ['nous avons', 'we have'], ['vous avez', 'you have'], ['nous prenons', 'we take'], ['vous dites', 'you say'], ['nous commençons', 'we begin'], ['vous vendez', 'you sell'],
  ['j’habite', 'I live'], ['j’aime', 'I like'], ['je joue', 'I play'], ['je suis', 'I am'], ['j’ai', 'I have'], ['je vais', 'I go'], ['tu fais', 'you do'], ['tu peux', 'you can'],
  ['je bois', 'I drink'], ['tu écris', 'you write'], ['je mets', 'I put'], ['tu viens', 'you come']]
  .map(([fr, en]) => it(fr, en, { cls: /^(j’|je )/.test(fr) ? 'je' : fr.split(' ')[0], gap: fr.replace(/^(j’|je |tu |nous |vous )/, '') }));
const infItems = VB.VERBS.map(v => it(v.inf, VB.meaning(v), { grp: v.g }));
unit('verbes', 'Les verbes', 'Present tense verbs, pronouns and infinitives', '../verbes/index.html', [
  { id: 'sp', name: 'Singular or plural?', en: 'il finit / ils finissent, elle aime / elles‿aiment', games: ['classify', 'choose', 'dictee'], classes: { sing: 'one person (il / elle)', plur: 'more than one (ils / elles)' }, items: spItems },
  { id: 'forms', name: 'Who is it?', en: 'nous mangeons, vous faites, j’habite …', games: ['classify', 'choose', 'dictee', 'speed'], classes: { je: 'je / j’', tu: 'tu', nous: 'nous', vous: 'vous' }, items: FORMS },
  { id: 'inf', name: 'Infinitives', en: 'all 64 verbs in the verb gym', games: ['choose', 'dictee', 'speed'], items: infItems },
], [
  dlg('d1', 'Le week-end', 'Chloé and Antoine talk about their weekend', 'Chloé and Antoine', [
    ['a', 'Qu’est-ce que tu fais le week-end ?', 'What do you do at the weekend?'], ['c', 'Le samedi, je joue au tennis avec ma sœur. Nous finissons à midi.', 'On Saturdays I play tennis with my sister. We finish at midday.'],
    ['a', 'Et le dimanche ?', 'And on Sundays?'], ['c', 'Le dimanche, mes parents vont au marché et moi, je lis un livre.', 'On Sundays my parents go to the market and I read a book.']],
    [['What does Chloé do on Saturdays?', 'she plays tennis with her sister', 'she goes to the market', 'she reads a book', 'she plays football'],
     ['When do they finish?', 'at midday', 'at two o’clock', 'at ten o’clock', 'in the evening'], ['What does Chloé do on Sundays?', 'she reads a book', 'she goes to the market', 'she plays tennis', 'she sleeps']]),
]);

const bank = { voices: WHO, units };
fs.writeFileSync(path.join(ROOT, 'ecoute/bank.js'), '// Built by ecoute/src/build_bank.js: do not edit by hand.\nwindow.ECOUTE = ' + JSON.stringify(bank) + ';\n');
fs.writeFileSync(path.join(__dirname, 'clips.json'), JSON.stringify(clips, null, 0));
const chars = clips.reduce((n, c) => n + c.text.length, 0);
console.log(units.map(u => `${u.id}: ${new Set(u.sets.flatMap(s => s.items.map(x => x.id))).size} items, ${u.dialogues.length} dialogues`).join(' · '));
console.log(clips.length, 'clips,', chars, 'characters');
