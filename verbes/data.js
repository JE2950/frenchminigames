// La Salle de Gym: French verbs in the present tense.
// Groups: er (regular -er), er2 (-er with a spelling change), ir (regular -ir, like finir), re (regular -re, like vendre), irr (irregular).
// Each verb: infinitive, English [base, he/she form] or six English forms, and for the irregular ones the six French forms.
window.VERBES = (() => {
  const PRON = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];
  const PRON_SHORT = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  const EN_PRON = ['I', 'you (tu)', 'he / she', 'we', 'you (vous)', 'they'];
  const GROUPS = {
    er: { name: 'Regular -er', short: '-er', colour: '#3fa33a', tip: 'parler: parl + e, es, e, ons, ez, ent' },
    er2: { name: '-er with a spelling change', short: '-er*', colour: '#8fbf3a', tip: 'manger → nous mangeons · acheter → j’achète' },
    ir: { name: 'Regular -ir', short: '-ir', colour: '#2f6fd6', tip: 'finir: fin + is, is, it, issons, issez, issent' },
    re: { name: 'Regular -re', short: '-re', colour: '#8b5bd6', tip: 'vendre: vend + s, s, –, ons, ez, ent' },
    irr: { name: 'Irregular', short: 'irr.', colour: '#d33a2c', tip: 'être, avoir, aller, faire … learn them by heart' },
  };
  const V = [];
  const add = (g, inf, en, extra) => V.push(Object.assign({ id: inf, g, inf, en }, extra || {}));
  // regular -er: the 20 verbs from the -er lesson, and a few more
  [['parler', ['speak', 'speaks']], ['aimer', ['like', 'likes']], ['adorer', ['love', 'loves']], ['détester', ['hate', 'hates']], ['jouer', ['play', 'plays']], ['regarder', ['watch', 'watches']],
   ['écouter', ['listen to', 'listens to']], ['habiter', ['live', 'lives']], ['travailler', ['work', 'works']], ['chanter', ['sing', 'sings']], ['danser', ['dance', 'dances']], ['visiter', ['visit', 'visits']],
   ['penser', ['think', 'thinks']], ['aider', ['help', 'helps']], ['chercher', ['look for', 'looks for']], ['téléphoner', ['phone', 'phones']], ['étudier', ['study', 'studies']], ['donner', ['give', 'gives']],
   ['arriver', ['arrive', 'arrives']], ['rester', ['stay', 'stays']], ['porter', ['wear', 'wears']], ['trouver', ['find', 'finds']]].forEach(([inf, en]) => add('er', inf, en));
  // -er with a spelling change (full forms, and where the stem changes)
  add('er2', 'manger', ['eat', 'eats'], { f: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'] });
  add('er2', 'nager', ['swim', 'swims'], { f: ['nage', 'nages', 'nage', 'nageons', 'nagez', 'nagent'] });
  add('er2', 'voyager', ['travel', 'travels'], { f: ['voyage', 'voyages', 'voyage', 'voyageons', 'voyagez', 'voyagent'] });
  add('er2', 'commencer', ['begin', 'begins'], { f: ['commence', 'commences', 'commence', 'commençons', 'commencez', 'commencent'] });
  add('er2', 'acheter', ['buy', 'buys'], { f: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'] });
  add('er2', 'préférer', ['prefer', 'prefers'], { f: ['préfère', 'préfères', 'préfère', 'préférons', 'préférez', 'préfèrent'] });
  // regular -ir and -re
  [['finir', ['finish', 'finishes']], ['choisir', ['choose', 'chooses']], ['remplir', ['fill', 'fills']], ['réussir', ['succeed', 'succeeds']], ['grandir', ['grow up', 'grows up']], ['rougir', ['blush', 'blushes']], ['obéir', ['obey', 'obeys']], ['punir', ['punish', 'punishes']]]
    .forEach(([inf, en]) => add('ir', inf, en));
  [['vendre', ['sell', 'sells']], ['attendre', ['wait for', 'waits for']], ['entendre', ['hear', 'hears']], ['répondre', ['answer', 'answers']], ['perdre', ['lose', 'loses']], ['descendre', ['go down', 'goes down']], ['rendre', ['give back', 'gives back']]]
    .forEach(([inf, en]) => add('re', inf, en));
  // irregulars
  const I = (inf, en, f, top) => add('irr', inf, en, { f: f.split(' '), top });
  I('être', ['am', 'are', 'is', 'are', 'are', 'are'], 'suis es est sommes êtes sont', 1);
  I('avoir', ['have', 'has'], 'ai as a avons avez ont', 1);
  I('aller', ['go', 'goes'], 'vais vas va allons allez vont', 1);
  I('faire', ['do', 'does'], 'fais fais fait faisons faites font', 1); V[V.length - 1].mean = 'to do, to make';
  I('prendre', ['take', 'takes'], 'prends prends prend prenons prenez prennent');
  I('comprendre', ['understand', 'understands'], 'comprends comprends comprend comprenons comprenez comprennent');
  I('apprendre', ['learn', 'learns'], 'apprends apprends apprend apprenons apprenez apprennent');
  I('venir', ['come', 'comes'], 'viens viens vient venons venez viennent');
  I('pouvoir', ['can', 'can'], 'peux peux peut pouvons pouvez peuvent');
  I('vouloir', ['want', 'wants'], 'veux veux veut voulons voulez veulent');
  I('devoir', ['must', 'must'], 'dois dois doit devons devez doivent');
  I('savoir', ['know', 'knows'], 'sais sais sait savons savez savent');
  I('voir', ['see', 'sees'], 'vois vois voit voyons voyez voient');
  I('dire', ['say', 'says'], 'dis dis dit disons dites disent');
  I('mettre', ['put', 'puts'], 'mets mets met mettons mettez mettent');
  I('boire', ['drink', 'drinks'], 'bois bois boit buvons buvez boivent');
  I('lire', ['read', 'reads'], 'lis lis lit lisons lisez lisent');
  I('écrire', ['write', 'writes'], 'écris écris écrit écrivons écrivez écrivent');
  I('sortir', ['go out', 'goes out'], 'sors sors sort sortons sortez sortent');
  I('partir', ['leave', 'leaves'], 'pars pars part partons partez partent');
  I('dormir', ['sleep', 'sleeps'], 'dors dors dort dormons dormez dorment');

  const END = { er: ['e', 'es', 'e', 'ons', 'ez', 'ent'], ir: ['is', 'is', 'it', 'issons', 'issez', 'issent'], re: ['s', 's', '', 'ons', 'ez', 'ent'] };
  const stem = v => v.inf.slice(0, -2);
  const forms = v => v.f || END[v.g].map(e => stem(v) + e);
  const form = (v, p) => forms(v)[p];
  const vowel = s => /^[aeéèêiîoôuûh]/i.test(s);
  const withPron = (v, p) => { const f = form(v, p); return p === 0 && vowel(f) ? 'j’' + f : ['je', 'tu', 'il', 'nous', 'vous', 'ils'][p] + ' ' + f; };
  // stem + ending, for the brick builder (regular verbs and spelling changes only)
  function split(v, p) {
    if (END[v.g]) return { stem: stem(v), end: END[v.g][p] };
    if (v.g === 'er2') { const f = form(v, p), e = ['e', 'es', 'e', 'ons', 'ez', 'ent'][p]; return { stem: f.slice(0, f.length - e.length), end: e }; }
    return null;
  }
  const meaning = v => v.mean || 'to ' + (v.en.length === 6 ? 'be' : v.en[0] === 'can' ? 'be able to' : v.en[0] === 'must' ? 'have to' : v.en[0]);
  function english(v, p) {
    if (v.en.length === 6) return `${EN_PRON[p]} ${v.en[p]}`.replace('I are', 'I am');
    return `${EN_PRON[p]} ${p === 2 ? v.en[1] : v.en[0]}`;
  }
  return { PRON, PRON_SHORT, EN_PRON, GROUPS, VERBS: V, END, stem, forms, form, withPron, split, meaning, english, vowel };
})();
