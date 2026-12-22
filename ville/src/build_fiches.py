# Builds ville/Fiche-ville-lecon-1.pdf and Fiche-ville-lecon-2.pdf (Dans ma ville).
# Usage: python3 ville/src/build_fiches.py [path to node_modules/@fontsource]
# Needs node (to read the pixel pictures from data.js) and google-chrome (to print the PDF).
# The page style is shared with the modal-verb worksheets in modaux/src/build_fiches.py.
import base64, json, os, re, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here); repo = os.path.dirname(root)
fonts = sys.argv[1] if len(sys.argv) > 1 else '/tmp/node_modules/@fontsource'
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
LEX = {str(w): b64(f'{fonts}/lexend/files/lexend-latin-{w}-normal.woff2') for w in (400, 700, 800)}

src = open(os.path.join(repo, 'modaux', 'src', 'build_fiches.py')).read()
CSS = re.search(r'CSS = """(.*?)"""', src, re.S).group(1).replace('%%', '%')
for w in LEX: CSS = CSS.replace(f'%({w})s', LEX[w])
CSS = CSS.replace('background:repeating-linear-gradient(90deg,#d33a2c 0 11mm,#f4efe4 11mm 22mm)', 'background:repeating-linear-gradient(90deg,#2f5fbf 0 10mm,#f4efe4 10mm 20mm,#d33a2c 20mm 30mm)')
CSS += """
.pics{display:grid;grid-template-columns:repeat(5,1fr);gap:2.5mm}
.pc{background:#fff;border:.5mm solid #1b1b1b;padding:1.5mm;text-align:center;font-size:11px}
.pc svg{width:13mm;height:13mm;margin:0 auto 1mm;background:#cfe3ff;border:.35mm solid #000}
.pc .ln{border-bottom:.35mm solid #9a9a9a;height:6mm}
.pc .n{font-weight:800;color:#7a2418}
.mk{display:inline-grid;place-items:center;width:5.5mm;height:5.5mm;border:.4mm solid #000;border-radius:50%;color:#fff;font-weight:800;font-size:10px;vertical-align:middle}
.mk.y{background:#3d8a3d}.mk.x{background:#c0392b}
.tick td{text-align:center}.tick td:first-child{text-align:left}
.letter{background:#fffbe8;border:.6mm solid #1b1b1b;box-shadow:inset 0 0 0 .6mm #f1e3b6;padding:3mm 4.5mm;font-size:13px;line-height:1.6;font-family:Lexend,sans-serif}
.letter .sig{text-align:right;font-weight:700}
.bank{display:flex;flex-wrap:wrap;gap:1.5mm 2.5mm;margin:0 0 2mm}.bank span{background:#fff;border:.35mm solid #1b1b1b;padding:.4mm 2mm;font-weight:700}
.sms{display:grid;gap:2mm}.sms div{max-width:80%;border:.4mm solid #000;border-radius:3mm;padding:1.5mm 3mm;background:#fff;line-height:1.7}.sms .me{justify-self:end;background:#dff3d4}
"""

dump = subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);const V=window.VILLE;"
                       "console.log(JSON.stringify({SP:V.SP,PAL:V.PAL,P:V.PLACES}))", os.path.join(root, 'data.js')], capture_output=True, text=True, check=True).stdout
D = json.loads(dump); SP, PAL, PL = D['SP'], D['PAL'], {p['fr']: p for p in D['P']}

def spr(k):
    png = os.path.join(root, 'img', k + '.png')
    if os.path.exists(png):        # the Minecraft-style pictures of the places
        return f'<svg class="sp" viewBox="0 0 10 10"><image href="data:image/png;base64,{b64(png)}" width="10" height="10"/></svg>'
    rows = SP[k]; n = len(rows)
    cells = ''.join(f'<rect x="{x}" y="{y}" width="1.02" height="1.02" fill="{PAL[c]}"/>' for y, row in enumerate(rows) for x, c in enumerate(row) if c != '.')
    return f'<svg class="sp" viewBox="0 0 {n} {n}" shape-rendering="crispEdges">{cells}</svg>'

vowel = lambda s: s[0] in 'aeéèêiîoôuûh'
the = lambda p: ('l’' + p['fr']) if p['art'] == 'l’' else f"{p['art']} {p['fr']}"
a_ = lambda p: ('des ' if p['g'] == 'pl' else 'une ' if p['g'] == 'f' else 'un ') + p['fr']
de = lambda p: ('d’' if vowel(p['fr']) else 'de ') + p['fr']
to = lambda p: {'le': 'au ', 'les': 'aux ', 'l’': 'à l’', 'la': 'à la '}[p['art']] + p['fr']
P = lambda k: PL[k]

def top(title, tag, icons):
    ic = ''.join(f'<span>{spr(k)}</span>' for k in icons)
    return f'<header class="top"><div class="ttl"><h1>{title}</h1><div class="tag">{tag}</div></div><div class="ic">{ic}</div></header>'
WHO = '<div class="who"><span>Nom :</span><span>Date :</span></div>'
def foot(n, of, label):
    stars = ''.join(spr('star') for _ in range(3))
    return f'<div class="foot"><span>Les Mini-Jeux · Dans ma ville · {label}</span><span class="stars">{stars}&nbsp;Page {n} / {of}</span></div>'
def page(inner): return f'<section class="page">{inner}</section>'
def doc(title, pages): return f'<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>{title}</title><style>{CSS}</style></head><body>{"".join(pages)}</body></html>'
def wordbank(keys):
    return '<div class="wb">' + ''.join(f'<div><span>{the(P(k))}</span><span>{P(k)["en"]}</span></div>' for k in keys) + '</div>'
ALL = [p for p in PL]

# ---------------------------------------------------------------- Fiche 1
def fiche1():
    L = 'Fiche 1 · les endroits, il y a'
    letter = ('<b>Salut !</b><br>J’habite à Belleville, une petite ville en Normandie. Dans ma ville, il y a un château, une gare et un marché. '
              'Il y a aussi des magasins et une boulangerie super ! Par contre, il n’y a pas de piscine et il n’y a pas de cinéma. C’est nul ! '
              'Le samedi, je vais au marché avec ma mère. Et toi, qu’est-ce qu’il y a dans ta ville ?<div class="sig">Lucas</div>')
    t1 = ['château', 'piscine', 'gare', 'cinéma', 'marché', 'magasins', 'boulangerie']
    tick = '<table class="tick"><tr><th>Dans la ville de Lucas…</th>' + ''.join(f'<th style="text-align:center">{spr(P(k)["pic"]).replace("class=\"sp\"", "class=\"sp\" style=\"width:9mm;height:9mm;margin:auto\"")}</th>' for k in t1) + '</tr><tr><td>✓ il y a · ✗ il n’y a pas</td>' + ''.join('<td></td>' for _ in t1) + '</tr></table>'
    why = [('nager', 'piscine'), ('acheter du pain', 'boulangerie'), ('voir un match de foot', 'stade'), ('acheter des timbres', 'poste'), ('prendre un train', 'gare'), ('acheter des médicaments', 'pharmacie')]
    m = ['gare', 'cinéma', 'piscine', 'supermarché', 'banque', 'poste', 'collège', 'château', 'stade', 'musée']
    pics = ''.join(f'<div class="pc"><span class="n">{i + 1}</span>{spr(P(k)["pic"])}<div class="ln"></div></div>' for i, k in enumerate(m))
    p1 = top('Dans ma ville', 'Fiche 1 · les endroits · il y a / il n’y a pas de', ['chateau', 'gare', 'boulangerie']) + WHO + f'''
<div class="letter">{letter}</div>
<div class="box"><h2><span class="n">1</span> La lettre de Lucas <small>Read the letter</small></h2>
<p class="inst">Is it in Lucas’s town? Write ✓ (il y a) or ✗ (il n’y a pas) under each picture. Then answer in English.</p>{tick}
<ol style="margin-top:2mm"><li>What does Lucas think about having no pool and no cinema? <span class="g" style="min-width:45mm"></span></li>
<li>Where does Lucas go on Saturdays, and who with? <span class="g" style="min-width:58mm"></span></li></ol></div>
<div class="box"><h2><span class="n">2</span> En ville <small>Write the place, with le, la or l’</small></h2>
<div class="pics">{pics}</div></div>
<div class="box"><h2><span class="n">3</span> On y va pour… <small>Where do you go?</small></h2>
<ol class="tr">{''.join(f'<li>On y va pour {w}.</li>' for w, _ in why)}</ol></div>
''' + foot(1, 4, L)

    g = ['boulangerie', 'parc', 'église', 'pharmacie', 'restaurant', 'magasins', 'librairie', 'stade', 'épicerie', 'patinoire']
    rows = ''.join(f'<tr><td>{P(k)["fr"]}</td><td style="color:#555">{P(k)["en"].replace("the ", "")}</td><td></td><td></td></tr>' for k in g)
    cards = [('piscine', 1), ('cinéma', 0), ('parc', 1), ('église', 0), ('magasins', 1), ('patinoire', 0)]
    sg = ''.join(f'<div class="sign"><div class="pic">{spr(P(k)["pic"])}<span class="mk {"y" if ok else "x"}" style="position:absolute;right:-2mm;top:-2mm">{"✓" if ok else "✗"}</span></div><div><div class="en">{P(k)["en"]}</div><div class="ln"></div></div></div>' for k, ok in cards)
    p2 = f'''
<div class="box" style="margin-top:4mm"><h2><span class="n">4</span> Le, la, l’ ou les ? Un, une ou des ? <small>Fill in the table</small></h2>
<table><tr><th>noun</th><th>English</th><th style="width:30mm">the (le, la, l’, les)</th><th style="width:30mm">a (un, une, des)</th></tr>{rows}</table></div>
<div class="box"><h2><span class="n">5</span> Dans ma ville… <small>il y a / il n’y a pas de</small></h2>
<p class="inst">✓ = there is one: <b>Dans ma ville, il y a …</b> · ✗ = there isn’t: <b>Dans ma ville, il n’y a pas de …</b></p>
<div class="cols3">{sg}</div></div>
<div class="box"><h2><span class="n">★</span> Le défi : ma ville <small>Challenge: reply to Lucas</small></h2>
<p class="inst" style="margin:0">Write four sentences about your town (or your dream town). Tick each box when you have used it.</p>
<div class="check"><span>2 things there are (il y a …)</span><span>1 thing there isn’t (il n’y a pas de …)</span><span>1 sentence with mais or par contre</span><span>Bonus: where you go on Saturdays (je vais …)</span></div>
<div class="lines s"><div></div><div></div><div></div><div></div></div></div>
''' + foot(2, 4, L)

    p3 = top('La boîte à outils', 'Fiche 1 · help page: use it whenever you get stuck', ['poste', 'banque', 'musee']) + f'''
<div class="box"><h2><span class="n">?</span> Le, la, l’, les and un, une, des</h2>
<table class="mini"><tr><th></th><th>masculine</th><th>feminine</th><th>before a vowel</th><th>plural</th></tr>
<tr><td>the</td><td><b>le</b> cinéma</td><td><b>la</b> piscine</td><td><b>l’</b>église</td><td><b>les</b> magasins</td></tr>
<tr><td>a, some</td><td><b>un</b> cinéma</td><td><b>une</b> piscine</td><td><b>une</b> église</td><td><b>des</b> magasins</td></tr></table>
<div class="tip">l’ hides the gender, so learn église and épicerie with <b>une</b>: une église, une épicerie.</div></div>
<div class="box"><h2><span class="n">?</span> Il y a / il n’y a pas de</h2>
<div class="step"><b>1</b><span><b>Dans ma ville, il y a</b> + un / une / des: Dans ma ville, il y a <span class="hm">un</span> château.</span>
<b>2</b><span><b>Il n’y a pas de</b>: after the negative, un, une and des all become <span class="hm">de</span>: il n’y a pas <span class="hm">de</span> piscine.</span>
<b>3</b><span>Before a vowel, de becomes <span class="hm">d’</span>: il n’y a pas <span class="hm">d’</span>église.</span>
<b>4</b><span>Join ideas with <b>et</b> (and), <b>mais</b> (but) or <b>par contre</b> (on the other hand): Il y a un stade, <b>mais</b> il n’y a pas de piscine.</span></div>
<div class="eg">Qu’est-ce qu’il y a dans ta ville ? = What is there in your town?<br>On y va pour nager. = You go there to swim.</div></div>
<div class="box"><h2><span class="n">?</span> Word bank: places in town</h2>{wordbank(sorted(ALL, key=lambda k: k.replace('é', 'e')))}</div>
''' + foot(3, 4, L)

    a2 = ''.join(f'<li>{the(P(k))}</li>' for k in m)
    a3 = ''.join(f'<li>{the(P(k))} · {a_(P(k))}</li>' for k in g)
    a4 = ''.join(f'<li>Dans ma ville, {"il y a " + a_(P(k)) if ok else "il n’y a pas " + de(P(k))}.</li>' for k, ok in cards)
    a5 = ''.join(f'<li>{the(P(k))}</li>' for _, k in why)
    p4 = top('Corrigé', 'Fiche 1 · answers', ['star', 'chateau', 'star']) + f'''
<div class="ans"><div class="cols">
<div class="box"><h2>1 La lettre de Lucas</h2><p style="margin:0 0 1mm">✓ château · ✗ piscine · ✓ gare · ✗ cinéma · ✓ marché · ✓ magasins · ✓ boulangerie</p>
<ol><li>He thinks it’s rubbish (C’est nul !).</li><li>To the market, with his mum.</li></ol></div>
<div class="box"><h2>2 En ville</h2><ol>{a2}</ol></div>
<div class="box"><h2>3 On y va pour…</h2><ol>{a5}</ol></div>
<div class="box"><h2>4 Le, la, l’ ou les ?</h2><ol>{a3}</ol></div>
<div class="box"><h2>5 Dans ma ville…</h2><ol>{a4}</ol></div>
<div class="box"><h2>★ Le défi</h2><p style="margin:0">Answers will vary. Check: un / une / des after il y a; de or d’ after il n’y a pas; mais or par contre to join two ideas. For example: Dans ma ville, il y a un parc et une gare, mais il n’y a pas de patinoire. Le samedi, je vais au parc.</p></div>
</div></div>''' + foot(4, 4, L)
    return doc('Dans ma ville · Fiche 1', [page(p1), page(p2), page(p3), page(p4)])

# ---------------------------------------------------------------- Fiche 2
def fiche2():
    L = 'Fiche 2 · où vas-tu ? on peut… tu veux sortir ?'
    t = ['cinéma', 'piscine', 'église', 'magasins', 'parc', 'gare', 'épicerie', 'boulangerie']
    rows = ''.join(f'<tr><td>{spr(P(k)["pic"]).replace("class=\"sp\"", "class=\"sp\" style=\"width:7mm;height:7mm;display:inline-block;vertical-align:middle;margin-right:2mm\"")}{the(P(k))}</td><td>Je vais <span class="g" style="min-width:22mm"></span> {P(k)["fr"]}.</td></tr>' for k in t)
    PR = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
    al = '<table><tr><th>aller = to go</th>' + ''.join(f'<th style="text-align:center">{p}</th>' for p in PR) + '</tr><tr><td></td>' + ''.join(f'<td style="text-align:center">{"vais" if i == 0 else ""}</td>' for i in range(6)) + '</tr></table>'
    who = [('Nous', 'parc', 'nous'), ('Ma sœur', 'patinoire', 'elle'), ('Tu', 'cinéma', 'tu'), ('Mes amis', 'café', 'ils'), ('Vous', 'musée', 'vous'), ('Je', 'église', 'je')]
    ALLER = {'je': 'vais', 'tu': 'vas', 'elle': 'va', 'nous': 'allons', 'vous': 'allez', 'ils': 'vont'}
    wpics = ''.join(f'<div class="sign"><div class="pic">{spr(P(k)["pic"])}</div><div><div class="en"><b>{w}</b> → {P(k)["en"]}</div><div class="ln"></div></div></div>' for w, k, _ in who)
    p1 = top('Dans ma ville', 'Fiche 2 · où vas-tu ? · on peut … · tu veux sortir ?', ['cinema', 'piscine', 'cafe']) + WHO + f'''
<div class="box"><h2><span class="n">1</span> Au, à la, à l’ ou aux ? <small>“to the”</small></h2>
<p class="inst">à + le = <b>au</b> · à + la = <b>à la</b> · à + l’ = <b>à l’</b> · à + les = <b>aux</b>. Fill each gap.</p>
<table>{rows}</table></div>
<div class="box"><h2><span class="n">2</span> Le verbe aller <small>Fill in the table</small></h2>{al}</div>
<div class="box"><h2><span class="n">3</span> Où vont-ils ? <small>Where are they going?</small></h2><p class="inst" style="margin-bottom:1mm">Write a sentence with aller and au / à la / à l’ / aux.</p>
<div class="cols3">{wpics}</div></div>
''' + foot(1, 4, L)

    can = [('piscine', 'nager'), ('cinéma', 'regarder un film'), ('parc', 'jouer au foot'), ('patinoire', 'faire du patin à glace'), ('café', 'boire un chocolat chaud'), ('centre commercial', 'faire du shopping')]
    bank = ''.join(f'<span>{w}</span>' for w in sorted(w for _, w in can))
    dlg = [('Chloé', 'Salut Hugo ! Tu <u>&nbsp;&nbsp;1&nbsp;&nbsp;</u> aller au cinéma samedi ?'), ('Hugo', 'Samedi ? <u>&nbsp;&nbsp;2&nbsp;&nbsp;</u>, je ne peux pas. Je <u>&nbsp;&nbsp;3&nbsp;&nbsp;</u> faire mes devoirs.'),
           ('Chloé', 'Et dimanche après-midi ? On peut aller à la patinoire.'), ('Hugo', 'Oui, je veux <u>&nbsp;&nbsp;4&nbsp;&nbsp;</u> ! Rendez-vous à quelle heure ?'),
           ('Chloé', '<u>&nbsp;&nbsp;5&nbsp;&nbsp;</u> à deux heures <u>&nbsp;&nbsp;6&nbsp;&nbsp;</u> la patinoire.'), ('Hugo', 'D’accord. Bonne idée !')]
    dl = ''.join(f'<div><b>{w}</b><span>{s}</span></div>' for w, s in dlg)
    p2 = f'''
<div class="box" style="margin-top:4mm"><h2><span class="n">4</span> Qu’est-ce qu’on peut faire ? <small>What can you do?</small></h2>
<div class="bank">{bank}</div>
<ol class="tr">{''.join(f'<li>{to(P(k))[0].upper() + to(P(k))[1:]}, on peut …</li>' for k, _ in can)}</ol></div>
<div class="box"><h2><span class="n">5</span> Tu veux sortir ? <small>Fill the gaps in the dialogue</small></h2>
<div class="bank"><span>bien</span><span>devant</span><span>Désolé</span><span>dois</span><span>Rendez-vous</span><span>veux</span></div>
<div class="dia">{dl}</div>
<p class="inst" style="margin:1mm 0 0">Where and when do Chloé and Hugo meet? <span class="g" style="min-width:80mm"></span></p></div>
<div class="box"><h2><span class="n">6</span> Traduis <small>Translate into French</small></h2>
<ol class="tr"><li>I am going to the market.</li><li>Do you (tu) want to go to the park?</li><li>At the station, you can catch a train.</li><li>We are going to the shops on Saturday.</li></ol></div>
<div class="box"><h2><span class="n">★</span> Le défi : l’invitation <small>Challenge: text a friend</small></h2>
<p class="inst">Write a text inviting a friend out, then write their reply. Say where, when, and where and what time you meet.</p>
<div class="sms"><div>Salut ! Tu veux aller <span class="g" style="min-width:40mm"></span> <span class="g" style="min-width:25mm"></span> ?</div>
<div class="me"><span class="g" style="min-width:70mm"></span></div><div>Rendez-vous à <span class="g" style="min-width:20mm"></span> heures devant <span class="g" style="min-width:30mm"></span>.</div><div class="me"><span class="g" style="min-width:50mm"></span></div></div></div>
''' + foot(2, 4, L)

    p3 = top('La boîte à outils', 'Fiche 2 · help page: use it whenever you get stuck', ['bus', 'parc', 'patinoire']) + f'''
<div class="box"><h2><span class="n">?</span> à + le, la, l’, les</h2>
<table class="mini"><tr><th>the place</th><th>to the / at the</th><th>example</th></tr>
<tr><td>le cinéma</td><td><b>au</b> (à + le)</td><td>Je vais <b>au</b> cinéma.</td></tr>
<tr><td>la piscine</td><td><b>à la</b></td><td>Je vais <b>à la</b> piscine.</td></tr>
<tr><td>l’église</td><td><b>à l’</b></td><td>Je vais <b>à l’</b>église.</td></tr>
<tr><td>les magasins</td><td><b>aux</b> (à + les)</td><td>Je vais <b>aux</b> magasins.</td></tr></table>
<div class="tip">There is no “à le” and no “à les”: they always join up to make <b>au</b> and <b>aux</b>.</div></div>
<div class="cols"><div class="box"><h2><span class="n">?</span> aller = to go</h2>
<table class="mini"><tr><td>je</td><td><b>vais</b></td></tr><tr><td>tu</td><td><b>vas</b></td></tr><tr><td>il / elle / on</td><td><b>va</b></td></tr><tr><td>nous</td><td><b>allons</b></td></tr><tr><td>vous</td><td><b>allez</b></td></tr><tr><td>ils / elles</td><td><b>vont</b></td></tr></table></div>
<div class="box"><h2><span class="n">?</span> Tu veux sortir ?</h2><div style="font-size:11.5px;line-height:1.5">
Tu veux aller au cinéma ? = Do you want to go to the cinema?<br><b>Yes:</b> Oui, je veux bien · D’accord · Pourquoi pas ? · Merci. Bonne idée !<br>
<b>No:</b> Non, merci · Désolé(e), je ne peux pas · Je ne veux pas · Tu rigoles !<br>Rendez-vous à quelle heure ? = What time shall we meet?<br>Rendez-vous à deux heures devant le cinéma.<br>
<b>When:</b> samedi · ce soir · cet après-midi · ce weekend</div></div></div>
<div class="box"><h2><span class="n">?</span> On peut + infinitive</h2>
<div class="eg">À la piscine, on <span class="hm">peut</span> <span class="hi">nager</span>. = At the pool, you can swim.<br>Au parc, on <span class="hm">peut</span> <span class="hi">jouer</span> au foot. = At the park, you can play football.</div>
<div class="wb" style="margin-top:2mm">{''.join(f'<div><span>{to(P(k))}: {P(k)["go"]}</span><span>{P(k)["goEn"]}</span></div>' for k in ['gare', 'cinéma', 'piscine', 'supermarché', 'banque', 'poste', 'boulangerie', 'marché', 'parc', 'patinoire', 'café', 'magasins'])}</div></div>
''' + foot(3, 4, L)

    a1 = ''.join(f'<li>{to(P(k)).replace(P(k)["fr"], "").strip()}</li>' for k in t)
    a3 = ''.join(f'<li>{w} {ALLER[p]} {to(P(k))}.</li>' for w, k, p in who)
    a4 = ''.join(f'<li>{w}</li>' for _, w in can)
    p4 = top('Corrigé', 'Fiche 2 · answers', ['star', 'bus', 'star']) + f'''
<div class="ans"><div class="cols">
<div class="box"><h2>1 Au, à la, à l’ ou aux ?</h2><ol>{a1}</ol></div>
<div class="box"><h2>2 Le verbe aller</h2><p style="margin:0">vais, vas, va, allons, allez, vont</p></div>
<div class="box"><h2>3 Où vont-ils ?</h2><ol>{a3}</ol></div>
<div class="box"><h2>4 Qu’est-ce qu’on peut faire ?</h2><ol>{a4}</ol></div>
<div class="box"><h2>5 Tu veux sortir ?</h2><ol><li>veux</li><li>Désolé</li><li>dois</li><li>bien</li><li>Rendez-vous</li><li>devant</li></ol><p style="margin:1mm 0 0">At the ice rink (outside it), on Sunday afternoon at two o’clock.</p></div>
<div class="box"><h2>6 Traduis</h2><ol><li>Je vais au marché.</li><li>Tu veux aller au parc ?</li><li>À la gare, on peut prendre un train.</li><li>Nous allons (On va) aux magasins samedi.</li></ol></div>
</div>
<div class="box" style="margin-top:3mm"><h2>★ Le défi</h2><p style="margin:0">Answers will vary. Check: au / à la / à l’ / aux after aller; a reply that says yes or no politely; Rendez-vous à … heures devant le / la / l’ / les … For example: Salut ! Tu veux aller à la piscine samedi ? · Oui, je veux bien ! · Rendez-vous à trois heures devant la piscine. · D’accord !</p></div>
</div>''' + foot(4, 4, L)
    return doc('Dans ma ville · Fiche 2', [page(p1), page(p2), page(p3), page(p4)])

for name, html in (('Fiche-ville-lecon-1', fiche1()), ('Fiche-ville-lecon-2', fiche2())):
    tmp = f'/tmp/{name}.html'; open(tmp, 'w').write(html)
    subprocess.run(['google-chrome', '--headless', '--disable-gpu', '--no-pdf-header-footer', f'--print-to-pdf={root}/{name}.pdf', f'file://{tmp}'], check=True, capture_output=True)
    print('built', name)
