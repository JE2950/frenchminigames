// Les verbes modaux au parc d'attractions: the shared word bank for both lessons.
// A modal (or a verb of liking) + an infinitive: je peux nager, tu veux manger, il doit attendre, j'adore crier.
window.MODAUX = (() => {
  const P = ['je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles'];
  const PI = { je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 };   // which form each pronoun takes
  const PEN = { je: 'I', tu: 'you', il: 'he', elle: 'she', on: 'we', nous: 'we', vous: 'you (all)', ils: 'they', elles: 'they' };
  // [infinitive, meaning, the six present-tense forms, English pattern]
  const VERBS = {
    pouvoir:   { en: 'can, to be able to, to be allowed to', f: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], modal: true },
    vouloir:   { en: 'to want (to)', f: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], modal: true },
    devoir:    { en: 'must, to have to', f: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], modal: true },
    savoir:    { en: 'to know how to', f: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], modal: true },
    aimer:     { en: 'to like', f: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'] },
    adorer:    { en: 'to love', f: ['adore', 'adores', 'adore', 'adorons', 'adorez', 'adorent'] },
    'détester': { en: 'to hate', f: ['déteste', 'détestes', 'déteste', 'détestons', 'détestez', 'détestent'] },
    'préférer': { en: 'to prefer', f: ['préfère', 'préfères', 'préfère', 'préférons', 'préférez', 'préfèrent'] },
  };
  // [infinitive phrase, English base, English -ing, picture, the infinitive alone]
  const ACTS = [
    ['monter dans les montagnes russes', 'ride the rollercoaster', 'riding the rollercoaster', 'montagnes'],
    ['faire la grande roue', 'go on the big wheel', 'going on the big wheel', 'roue'],
    ['manger une glace', 'eat an ice cream', 'eating ice cream', 'glace'],
    ['acheter une barbe à papa', 'buy some candyfloss', 'buying candyfloss', 'barbe'],
    ['boire une limonade', 'drink a lemonade', 'drinking lemonade', 'limonade'],
    ['prendre une photo', 'take a photo', 'taking photos', 'photo'],
    ['faire la queue', 'queue', 'queueing', 'queue'],
    ['visiter la maison hantée', 'visit the haunted house', 'visiting the haunted house', 'fantome'],
    ['conduire les autos tamponneuses', 'drive the bumper cars', 'driving the bumper cars', 'auto'],
    ['voir le spectacle', 'see the show', 'seeing the show', 'spectacle'],
    ['gagner un nounours', 'win a teddy bear', 'winning teddy bears', 'nounours'],
    ['nager dans la piscine', 'swim in the pool', 'swimming in the pool', 'piscine'],
    ['crier très fort', 'scream really loudly', 'screaming really loudly', 'crier'],
    ['attendre mes amis', 'wait for my friends', 'waiting for my friends', 'montre'],
    ['lire le plan', 'read the map', 'reading the map', 'plan'],
    ['payer les billets', 'pay for the tickets', 'paying for the tickets', 'billet'],
  ].map(([fr, en, ing, pic]) => ({ fr, en, ing, pic, inf: fr.split(' ')[0] }));
  const vowel = s => /^[aeiouéèêh]/i.test(s);
  const cap = s => s[0].toUpperCase() + s.slice(1);
  // the subject before a verb form: j' before a vowel
  const subj = (p, form) => p === 'je' && vowel(form) ? "j'" : p + ' ';
  const form = (verb, p) => VERBS[verb].f[PI[p]];
  // ne … pas wraps the first verb: je ne peux pas, je n'aime pas
  const neg = (p, f) => (p === 'je' ? 'je ' : p + ' ') + (vowel(f) ? "n'" : 'ne ') + f + ' pas';
  const he = p => PI[p] === 2;
  // on means 'we' here, so it takes the English we-form: we have to, we don't want to
  const doThey = p => he(p) && p !== 'on' ? 'does' : 'do';
  function english(verb, p, act, negative) {
    const S = cap(PEN[p]).replace(' (all)', '');
    const s3 = he(p) && p !== 'on';
    switch (verb) {
      case 'pouvoir': return `${S} ${negative ? "can't" : 'can'} ${act.en}`;
      case 'vouloir': return negative ? `${S} ${doThey(p)}n't want to ${act.en}` : `${S} want${s3 ? 's' : ''} to ${act.en}`;
      case 'devoir': return negative ? `${S} mustn't ${act.en}` : `${S} ${s3 ? 'has' : 'have'} to ${act.en}`;
      case 'savoir': return negative ? `${S} ${doThey(p)}n't know how to ${act.en}` : `${S} know${s3 ? 's' : ''} how to ${act.en}`;
      case 'aimer': return negative ? `${S} ${doThey(p)}n't like ${act.ing}` : `${S} like${s3 ? 's' : ''} ${act.ing}`;
      case 'adorer': return `${S} love${s3 ? 's' : ''} ${act.ing}`;
      case 'détester': return `${S} hate${s3 ? 's' : ''} ${act.ing}`;
      case 'préférer': return `${S} prefer${s3 ? 's' : ''} ${act.ing}`;
    }
  }
  // a whole sentence: { fr, en, parts } where parts are the building blocks
  function sentence(verb, p, act, negative) {
    const f = form(verb, p);
    const parts = negative ? [p === 'je' ? 'je' : p, vowel(f) ? "n'" + f : 'ne', ...(vowel(f) ? [] : [f]), 'pas', ...act.fr.split(' ')] : [subj(p, f).trim(), f, ...act.fr.split(' ')];
    if (!negative && p === 'je' && vowel(f)) parts.splice(0, 2, "j'" + f);
    const fr = cap((negative ? neg(p, f) : subj(p, f) + f) + ' ' + act.fr) + '.';
    return { fr, en: english(verb, p, act, negative) + '.', parts, verb, p, act, f, negative };
  }
  // pixel pictures, 8 × 8
  const PAL = { k: '#1b1b1b', w: '#ffffff', r: '#d33a2c', g: '#3fa33a', y: '#f5c518', b: '#8b5a2b', o: '#e8812a', l: '#2f6fd6', s: '#cfe3ff', x: '#9e9e9e', p: '#f28ab8', c: '#6ad0f0', n: '#5b3a1a', v: '#8b5bd6' };
  const SP = {
    montagnes: '........|.xx.....|x..x..x.|x..xx.xx|....x.x.|rr...x..|kk......|xxxxxxxx',
    roue: '..xxxx..|.x.xx.x.|x..xx..x|xxxxxxxx|x..xx..x|.x.xx.x.|..xxxx..|.b....b.',
    glace: '..pppp..|.ppwppp.|.pppppp.|..pppp..|..oooo..|...oo...|...oo...|....o...',
    barbe: '.pppp...|pppwpp..|pppppp..|pppppp..|.pppp...|...b....|....b...|.....b..',
    limonade: '......r.|.....r..|.xxxxx..|.xyyyx..|.xyyyx..|.xyyyx..|.xyyyx..|..xxx...',
    photo: '........|.xx.....|kkkkkkkk|kxxwwxxk|kxwkkwxk|kxwkkwxk|kxxwwxxk|kkkkkkkk',
    queue: '.kk..kk.|.ss..ss.|.ll..rr.|.ll..rr.|.ll..rr.|.kk..kk.|.k.k.k.k|........',
    fantome: '..wwww..|.wwwwww.|.wkwwkw.|.wwwwww.|.wwkkww.|.wwwwww.|.wwwwww.|.w.ww.w.',
    auto: '........|...kk...|..ckkc..|.cccccc.|cccccccc|cccccccc|.kk..kk.|.kk..kk.',
    spectacle: 'r......r|rr....rr|rryyyyrr|rr.yy.rr|rr....rr|rr.kk.rr|rr.kk.rr|bbbbbbbb',
    nounours: 'bb....bb|bbbbbbbb|.bkbbkb.|.bbnnbb.|..bbbb..|bbbbbbbb|.bbbbbb.|.bb..bb.',
    piscine: '........|.c...c..|ccc.ccc.|cccccccc|llllllll|cccccccc|llllllll|llllllll',
    crier: '.yyyyyy.|yyyyyyyy|yykyykyy|yyyyyyyy|yy.kk.yy|yy.kk.yy|yyyyyyyy|.yyyyyy.',
    montre: '..kkkk..|.kwwwwk.|kwwkwwwk|kwwkwwwk|kwwkkkwk|kwwwwwwk|.kwwwwk.|..kkkk..',
    plan: '........|yyyyyyyy|yggylyry|ygyyllyy|yyyylyyy|yrrryygy|yyyyyyyy|........',
    billet: '........|rrrrrrrr|rwwwwwwr|r.yy...r|r.yy...r|rwwwwwwr|rrrrrrrr|........',
    star: '...yy...|...yy...|yyyyyyyy|.yyyyyy.|..yyyy..|.yy..yy.|yy....yy|........',
    adore: '.yyyyyy.|yyyyyyyy|yryyyyry|rrryyrrr|yryyyyry|ykyyyyky|yykkkkyy|.yyyyyy.',
    aime: '.yyyyyy.|yyyyyyyy|yykyykyy|yyyyyyyy|ykyyyyky|yykkkkyy|yyyyyyyy|.yyyyyy.',
    naime: '.yyyyyy.|yyyyyyyy|yykyykyy|yyyyyyyy|yyyyyyyy|yykkkkyy|ykyyyyky|.yyyyyy.',
    deteste: '.oooooo.|okooooko|ookookoo|oookkooo|oooooooo|ookkkkoo|okooooko|.oooooo.',
    prefere: '...yy...|...yy...|yyyyyyyy|.yyyyyy.|..yyyy..|.yy..yy.|yy....yy|........',
  };
  const spr = (k, cls = '') => `<svg class="sp ${cls}" viewBox="0 0 8 8" aria-hidden="true">${SP[k].split('|').map((row, y) => [...row].map((c, x) => c === '.' ? '' : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>`).join('')).join('')}</svg>`;
  // after ne … pas, un/une would become de (pas de glace), so negative sentences only use phrases with le, la, les or no article
  const negOK = act => !/ (un|une|des) /.test(' ' + act.fr + ' ');
  return { negOK, P, PI, PEN, VERBS, ACTS, vowel, cap, subj, form, neg, english, sentence, spr, SP, PAL };
})();
