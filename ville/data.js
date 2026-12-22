// Dans ma ville: the shared word bank for the lesson pages, the worksheets and Mode 5 of the 3D game.
// Places from the Linguascope "En ville" and "Les magasins" sheets and Dynamo 1 Module 5,
// grammar from the Year 6 Michaelmas scheme of work (il y a, à + article, on peut + infinitive, tu veux sortir ?).
window.VILLE = (() => {
  const PAL = { k: '#1b1b1b', w: '#ffffff', r: '#d33a2c', g: '#3fa33a', y: '#f5c518', b: '#8b5a2b', o: '#e8a24a', l: '#2f6fd6', s: '#cfe3ff', x: '#9e9e9e', p: '#f28ab8', c: '#6ad0f0', n: '#5b3a1a', v: '#8b5bd6', d: '#555a60', e: '#2a7a3a', m: '#9c2a3a' };
  // 10 × 10 pixel pictures, one row per string
  const SP = {
    gare: ['..........', '.kkkkkkkk.', '.krrrrrrk.', '.kswssswk.', '.krrrrrrk.', '.kyrrrryk.', '.kkkkkkkk.', '..k....k..', 'xxxxxxxxxx', '.x..x..x..'],
    cinema: ['..........', 'kwkwkwkwkw', 'wkwkwkwkwk', '..........', 'kkkkkkkkkk', 'kwwwwwwwwk', 'kwkkwkkkwk', 'kwwwwwwwwk', 'kkkkkkkkkk', '..........'],
    piscine: ['..........', '....yy....', '...yyyy...', '....yy....', '.s..ss..s.', '.cccccccc.', 'cllcllcllc', 'cccccccccc', 'llllllllll', 'llllllllll'],
    supermarche: ['..........', 'k.........', '.kxxxxxxxx', '.kx.x.x.xx', '.kxxxxxxxx', '..kx.x.x.x', '..kxxxxxxx', '..k.......', '..kkkkkkkk', '...k....k.'],
    banque: ['..........', 'gggggggggg', 'gwwwwwwwwg', 'gww.yyy.wg', 'gwwyy...wg', 'gwyyyy..wg', 'gwwyy...wg', 'gww.yyy.wg', 'gwwwwwwwwg', 'gggggggggg'],
    poste: ['..........', '..........', 'yyyyyyyyyy', 'ykyyyyyyky', 'yykyyyykyy', 'yyykyykyyy', 'yyyykkyyyy', 'yyyyyyyyyy', 'yyyyyyyyyy', '..........'],
    college: ['....r.....', '....rr....', '....k.....', '...xxx....', '..xxxxxx..', '.xxxxxxxx.', 'xxlxlxxlxx', 'xxlxlxxlxx', 'xxxxbbxxxx', 'xxxxbbxxxx'],
    chateau: ['x.x....x.x', 'xxx....xxx', 'xxx.xx.xxx', 'xxxxxxxxxx', 'xxkxxxxkxx', 'xxxxxxxxxx', 'xxxxkkxxxx', 'xxxkkkkxxx', 'xxxkkkkxxx', 'gggggggggg'],
    stade: ['..........', '...kkkk...', '..kwwwwk..', '.kwkkwwwk.', '.kwkkwkwk.', '.kwwwkkwk.', '.kwkwwwwk.', '..kwwwwk..', '...kkkk...', '..........'],
    musee: ['....xx....', '..xxxxxx..', '.xxxxxxxx.', 'xxxxxxxxxx', '..........', '.x.x..x.x.', '.x.x..x.x.', '.x.x..x.x.', '.x.x..x.x.', 'xxxxxxxxxx'],
    boulangerie: ['..........', '.......ooo', '......oboo', '.....oooo.', '....oboo..', '...oooo...', '..oboo....', '.oooo.....', '.ooo......', '..........'],
    boucherie: ['..........', '....rrrr..', '...rrrrrr.', '..rrrwrrrr', '..rrrrrrrr', '...rrrrrr.', '....rrrr..', '.....ww...', '......ww..', '.......ww.'],
    restaurant: ['..........', 'x.x.....x.', 'x.x.www.x.', 'xxx.wwwwx.', '.x.wwwwwx.', '.x.wwwwwx.', '.x..wwwwx.', '.x...www..', '.x.......x', '..........'],
    pharmacie: ['..........', '...gggg...', '...gggg...', 'gggggggggg', 'gggggggggg', 'gggggggggg', 'gggggggggg', '...gggg...', '...gggg...', '..........'],
    librairie: ['..........', '.rrrrrrr..', '.rwwwwwrk.', '.rwkkkwrk.', '.rwwwwwrk.', '.rwkkkwrk.', '.rwwwwwrk.', '.rrrrrrrk.', '..kkkkkkk.', '..........'],
    epicerie: ['.....g....', '....g.....', '..rrgrr...', '.rrrrrrr..', '.rrrrrrr.o', '.rrrrrrroo', '..rrrrr.oo', '.......oo.', '......oo..', '..........'],
    eglise: ['....y.....', '...yyy....', '....y.....', '...xxx....', '...xxx....', '..xxxxx...', '.xxxxxxx..', '.xxlxlxx..', '.xxxbbxx..', '.xxxbbxx..'],
    marche: ['rwrwrwrwrw', 'rwrwrwrwrw', '.b......b.', '.b......b.', '.b......b.', '.bgg.rr.b.', '.bgg.rroo.', 'bbbbbbbbbb', '.b......b.', '.b......b.'],
    parc: ['...ggg....', '..ggggg...', '.ggggggg..', '.gggeggg..', '..ggggg...', '....b.....', '....b.....', '....b.....', 'gggggggggg', 'gggggggggg'],
    patinoire: ['..........', '..kk......', '..kk......', '..kkk.....', '..kkkkkk..', '..kkkkkkk.', '...x..x...', '.xxxxxxxx.', 'ssssssssss', 'cccccccccc'],
    centrecommercial: ['..........', '...k..k...', '..k....k..', '.pppppppp.', '.pppppppp.', '.ppwwpppp.', '.ppwwpppp.', '.pppppppp.', '.pppppppp.', '..........'],
    centreloisirs: ['..........', '..........', '.k......k.', 'kkk....kkk', 'kkkxxxxkkk', 'kkkxxxxkkk', 'kkk....kkk', '.k......k.', '..........', '..........'],
    cafe: ['..x.x.....', '...x.x....', '..x.x.....', '.wwwwwww..', '.wbbbbbwww', '.wbbbbbw.w', '.wwwwwwwww', '..wwwww...', 'xxxxxxxxxx', '..........'],
    magasins: ['lwlwlwlwlw', 'lwlwlwlwlw', '.xxxxxxxx.', '.xsssxssx.', '.xsssxssx.', '.xsssxssx.', '.xxxxxxxx.', '.xsssxbbx.', '.xsssxbbx.', 'xxxxxxxxxx'],
    star: ['....y.....', '....y.....', '...yyy....', 'yyyyyyyyy.', '.yyyyyyy..', '..yyyyy...', '..yy.yy...', '.yy...yy..', '.y.....y..', '..........'],
    bus: ['..........', 'yyyyyyyyy.', 'ysswsswsy.', 'ysswsswsyy', 'yyyyyyyyyy', 'yyyyyyyyyy', 'ykkyyyykky', '.kk....kk.', '..........', '..........'],
    oui: ['..........', '........g.', '.......gg.', '......gg..', '.g...gg...', '.gg.gg....', '..ggg.....', '...g......', '..........', '..........'],
    non: ['..........', '.r......r.', '..r....r..', '...r..r...', '....rr....', '....rr....', '...r..r...', '..r....r..', '.r......r.', '..........'],
  };
  // the places use the Minecraft-style pictures in img/ (one PNG each); the other icons are drawn from SP
  const IMG = ['gare', 'cinema', 'piscine', 'supermarche', 'banque', 'poste', 'college', 'chateau', 'stade', 'musee', 'boulangerie', 'boucherie', 'restaurant', 'pharmacie', 'librairie', 'epicerie', 'eglise', 'marche', 'parc', 'patinoire', 'centrecommercial', 'centreloisirs', 'cafe', 'magasins'];
  let base = 'img/';
  function spr(k, cls) {
    if (IMG.includes(k)) return `<svg class="p8 ${cls || ''}" viewBox="0 0 10 10" aria-hidden="true"><image href="${base}${k}.png" width="10" height="10"/></svg>`;
    const rows = SP[k] || SP.star, n = rows.length; let r = '';
    rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') r += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[ch]}"/>`; }));
    return `<svg class="p8 ${cls || ''}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
  }

  // the places: noun, article, English, picture, and what you go there for ("On y va pour …")
  const PLACES = [
    ['gare', 'la', 'the station', 'gare', 'prendre un train', 'catch a train', 'Linguascope'],
    ['cinéma', 'le', 'the cinema', 'cinema', 'regarder un film', 'watch a film', 'Linguascope'],
    ['piscine', 'la', 'the swimming pool', 'piscine', 'nager', 'swim', 'Linguascope'],
    ['supermarché', 'le', 'the supermarket', 'supermarche', 'faire les courses', 'do the shopping', 'Linguascope'],
    ['banque', 'la', 'the bank', 'banque', 'échanger de l’argent', 'change money', 'Linguascope'],
    ['poste', 'la', 'the post office', 'poste', 'acheter des timbres', 'buy stamps', 'Linguascope'],
    ['collège', 'le', 'the secondary school', 'college', 'apprendre', 'learn', 'Linguascope'],
    ['château', 'le', 'the castle', 'chateau', 'visiter les tours', 'visit the towers', 'Linguascope'],
    ['stade', 'le', 'the stadium', 'stade', 'voir un match de foot', 'see a football match', 'Linguascope'],
    ['musée', 'le', 'the museum', 'musee', 'voir des tableaux', 'see some paintings', 'Linguascope'],
    ['boulangerie', 'la', 'the baker’s', 'boulangerie', 'acheter du pain', 'buy bread', 'Linguascope'],
    ['boucherie', 'la', 'the butcher’s', 'boucherie', 'acheter de la viande', 'buy meat', 'Linguascope'],
    ['restaurant', 'le', 'the restaurant', 'restaurant', 'manger avec des amis', 'eat with friends', 'Linguascope'],
    ['pharmacie', 'la', 'the chemist’s', 'pharmacie', 'acheter des médicaments', 'buy medicine', 'Linguascope'],
    ['librairie', 'la', 'the bookshop', 'librairie', 'acheter des livres', 'buy books', 'Linguascope'],
    ['épicerie', 'l’', 'the grocer’s', 'epicerie', 'acheter des fruits', 'buy fruit', 'Linguascope'],
    ['église', 'l’', 'the church', 'eglise', 'écouter un concert', 'listen to a concert', 'Dynamo'],
    ['marché', 'le', 'the market', 'marche', 'acheter des légumes', 'buy vegetables', 'Dynamo'],
    ['parc', 'le', 'the park', 'parc', 'jouer au foot', 'play football', 'Dynamo'],
    ['patinoire', 'la', 'the ice rink', 'patinoire', 'faire du patin à glace', 'go ice skating', 'Dynamo'],
    ['centre commercial', 'le', 'the shopping centre', 'centrecommercial', 'faire du shopping', 'go shopping', 'Dynamo'],
    ['centre de loisirs', 'le', 'the leisure centre', 'centreloisirs', 'faire du sport', 'do sport', 'Dynamo'],
    ['café', 'le', 'the café', 'cafe', 'boire un chocolat chaud', 'drink a hot chocolate', 'Dynamo'],
    ['magasins', 'les', 'the shops', 'magasins', 'acheter des vêtements', 'buy clothes', 'Dynamo'],
  ].map(([fr, art, en, pic, go, goEn, src]) => ({ fr, art, en, pic, go, goEn, src, g: art === 'les' ? 'pl' : art === 'la' ? 'f' : art === 'le' ? 'm' : (['épicerie', 'église'].includes(fr) ? 'f' : 'm') }));

  const vowel = s => /^[aeéèêiîoôuûh]/i.test(s);
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const the = p => p.art === 'l’' ? 'l’' + p.fr : `${p.art} ${p.fr}`;                       // la gare, l’église
  const a = p => p.g === 'pl' ? 'des ' + p.fr : (p.g === 'f' ? 'une ' : 'un ') + p.fr;          // une gare, des magasins
  const de = p => (vowel(p.fr) ? 'd’' : 'de ') + p.fr;                                          // de gare, d’église
  const to = p => p.art === 'le' ? 'au ' + p.fr : p.art === 'les' ? 'aux ' + p.fr : p.art === 'l’' ? 'à l’' + p.fr : 'à la ' + p.fr;   // au cinéma
  const toWord = p => to(p).split(p.fr)[0].trim();                                             // au, à la, à l’, aux
  const theEn = p => p.en, aEn = p => p.g === 'pl' ? 'some shops' : (/^the [aeiou]/.test(p.en) ? 'an ' : 'a ') + p.en.replace(/^the /, '');

  // aller and the people who go
  const ALLER = { je: 'vais', tu: 'vas', il: 'va', elle: 'va', on: 'va', nous: 'allons', vous: 'allez', ils: 'vont', elles: 'vont' };
  const PEN = { je: 'I', tu: 'you', il: 'he', elle: 'she', on: 'we', nous: 'we', vous: 'you', ils: 'they', elles: 'they' };
  const goEn = (p, place) => `${cap(PEN[p])} ${p === 'je' ? 'am' : ['il', 'elle'].includes(p) ? 'is' : 'are'} going to ${place.en}`;
  // invitations (Dynamo 1 Module 5, unité 2)
  const WHEN = [['samedi', 'on Saturday'], ['ce soir', 'this evening'], ['cet après-midi', 'this afternoon'], ['dimanche matin', 'on Sunday morning'], ['ce weekend', 'this weekend']];
  const YES = [['Oui, je veux bien.', 'Yes, I’d like to.'], ['D’accord. Bonne idée !', 'OK. Good idea!'], ['Pourquoi pas ?', 'Why not?']];
  const NO = [['Désolé(e), je ne peux pas. Je dois faire mes devoirs.', 'Sorry, I can’t. I have to do my homework.'], ['Non, merci. Je ne veux pas.', 'No, thanks. I don’t want to.'], ['Tu rigoles ! Je déteste ça.', 'You’re joking! I hate that.']];
  return { PAL, SP, IMG, setBase: b => { base = b; }, spr, PLACES, vowel, cap, the, a, de, to, toWord, theEn, aEn, ALLER, PEN, goEn, WHEN, YES, NO };
})();
