# Builds modaux/Fiche-modaux-lecon-1.pdf and Fiche-modaux-lecon-2.pdf
# Usage: python3 src/build_fiches.py [path to node_modules/@fontsource]
# Needs node (to read the pixel sprites from data.js) and google-chrome (to print the PDF).
import base64, json, os, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
fonts = sys.argv[1] if len(sys.argv) > 1 else '/tmp/node_modules/@fontsource'
b64 = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
LEX = {str(w): b64(f'{fonts}/lexend/files/lexend-latin-{w}-normal.woff2') for w in (400, 700, 800)}

dump = subprocess.run(['node', '-e', "global.window={};require(process.argv[1]);const M=window.MODAUX;"
                       "console.log(JSON.stringify({SP:M.SP,PAL:M.PAL,V:M.VERBS,A:M.ACTS}))",
                       os.path.join(root, 'data.js')], capture_output=True, text=True, check=True).stdout
D = json.loads(dump); SP, PAL, VERBS, ACTS = D['SP'], D['PAL'], D['V'], D['A']

def spr(k):
    cells = ''.join(f'<rect x="{x}" y="{y}" width="1.02" height="1.02" fill="{PAL[c]}"/>'
                    for y, row in enumerate(SP[k].split('|')) for x, c in enumerate(row) if c != '.')
    return f'<svg class="sp" viewBox="0 0 8 8" shape-rendering="crispEdges">{cells}</svg>'

P = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
PEN = ['I', 'you', 'he / she / one', 'we', 'you (plural / polite)', 'they']

CSS = """
@font-face{font-family:Lexend;font-weight:400;src:url(data:font/woff2;base64,%(400)s) format("woff2")}
@font-face{font-family:Lexend;font-weight:700;src:url(data:font/woff2;base64,%(700)s) format("woff2")}
@font-face{font-family:Lexend;font-weight:800;src:url(data:font/woff2;base64,%(800)s) format("woff2")}
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:12.4px/1.4 Lexend,sans-serif;color:#222;background:#fff}
.page{width:210mm;height:297mm;padding:0 12mm 7mm;position:relative;overflow:hidden;page-break-after:always;display:flex;flex-direction:column;gap:3.2mm}
.page:last-child{page-break-after:auto}
.page>*{flex-shrink:0}
svg.sp{display:block}
.top{margin:0 -12mm;background:repeating-linear-gradient(90deg,#d33a2c 0 11mm,#f4efe4 11mm 22mm);border-bottom:1.2mm solid #1b1b1b;padding:5mm 12mm 4mm;display:flex;gap:5mm;align-items:center}
.top .ttl{background:#1b1b1b;color:#fff;padding:2.6mm 4.5mm;border:.6mm solid #000;flex:1}
.top h1{margin:0;font-size:21px;font-weight:800;line-height:1.15}
.top .tag{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#ffd84a;font-weight:700;margin-top:1mm}
.top .ic{display:flex;gap:2mm}.top .ic span{background:#c6c6c6;border:.5mm solid #000;padding:1.3mm;box-shadow:inset .6mm .6mm 0 #fff,inset -.6mm -.6mm 0 #555}
.top .ic svg{width:11mm;height:11mm}
.who{display:flex;gap:6mm;font-size:12.5px}.who span{flex:1;border-bottom:.4mm dashed #888;padding-bottom:1mm}
.box{border:.6mm solid #1b1b1b;box-shadow:inset .8mm .8mm 0 #fff,inset -.8mm -.8mm 0 #8b8b8b;background:#e4e4e4;padding:2.8mm 4mm 3mm}
h2{font-size:13.5px;font-weight:800;margin:0 0 1.6mm;display:flex;align-items:center;gap:2.5mm;line-height:1.25}
h2 .n{background:#4f8a3f;color:#fff;border:.5mm solid #000;min-width:7mm;text-align:center;padding:.3mm 1.5mm}
h2 small{font-weight:400;color:#555;font-size:11px}
.inst{margin:0 0 2mm;line-height:1.3}
.story{background:#fffbe8;border:.6mm solid #1b1b1b;box-shadow:inset 0 0 0 .6mm #f1e3b6;padding:3mm 4.5mm;font-size:13.2px;line-height:1.6}
.story h3{margin:0 0 1mm;font-size:13px;color:#7a2418}
table{border-collapse:collapse;width:100%}
td,th{border:.4mm solid #1b1b1b;padding:1mm 2mm;text-align:left;background:#fff;height:7.4mm}
th{background:#727272;color:#fff;font-weight:700}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:4mm}
.cols3{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm}
.g{display:inline-block;min-width:22mm;border-bottom:.4mm solid #1b1b1b;height:1.05em}
.inf{color:#7a2418;font-size:.92em}
ol{margin:0;padding-left:5.5mm}ol li{margin:0 0 1.5mm;padding-left:1mm}
.lines div{border-bottom:.35mm solid #9a9a9a;height:7.4mm}
.lines.s div{height:6.3mm}
.choice b{font-weight:700;border:.35mm solid #777;background:#fff;padding:0 1.6mm;border-radius:1mm}
.sign{background:#fff;border:.5mm solid #1b1b1b;padding:2mm;display:grid;grid-template-columns:13mm 1fr;gap:2.5mm;align-items:center}
.sign .pic{position:relative;width:13mm;height:13mm;background:#cfe3ff;border:.4mm solid #000}
.sign .pic svg{width:100%%;height:100%%}
.sign .mk{position:absolute;right:-2mm;top:-2mm;width:6mm;height:6mm;border:.4mm solid #000;border-radius:50%%;display:grid;place-items:center;color:#fff;font-weight:800;font-size:11px}
.mk.y{background:#3d8a3d}.mk.x{background:#c0392b}
.sign .ln{border-bottom:.35mm solid #9a9a9a;height:6.2mm}
.sign .en{font-size:10.5px;color:#555}
.tip{background:#fff7d6;border:.4mm dashed #8a6a00;padding:1.6mm 3mm;line-height:1.35;margin-top:2mm;font-size:11.8px}
.hl{background:#ffd84a;padding:0 1mm}
.hm{background:#ffd84a;padding:0 .6mm;border-radius:.6mm}
.hi{text-decoration:underline;text-decoration-color:#d33a2c;text-decoration-thickness:.5mm;text-underline-offset:.8mm}
.dia div{display:grid;grid-template-columns:18mm 1fr;gap:2mm;margin-bottom:1.3mm;line-height:1.5}
.dia b{color:#7a2418}
.foot{margin-top:auto;display:flex;justify-content:space-between;font-size:10px;color:#666;border-top:.3mm solid #bbb;padding-top:1.5mm}
.stars{display:flex;gap:1.5mm;align-items:center}.stars svg{width:5mm;height:5mm}
.check{display:grid;grid-template-columns:1fr 1fr;gap:1mm 5mm;font-size:11.5px;margin-top:2mm}
.check span::before{content:"";display:inline-block;width:3.4mm;height:3.4mm;border:.35mm solid #000;background:#fff;margin-right:2mm;vertical-align:-.6mm}
.mini td,.mini th{height:auto;padding:.6mm 2mm}
.mini td:first-child{color:#555;width:42%%}
.mini td b{color:#7a2418}
.wb{display:grid;grid-template-columns:1fr 1fr;gap:0 6mm;font-size:11.5px;line-height:1.5}
.wb div{display:flex;justify-content:space-between;gap:2mm;border-bottom:.25mm dotted #9a9a9a}
.wb span:last-child{color:#555;text-align:right}
.step{display:grid;grid-template-columns:6.5mm 1fr;gap:1.6mm 2mm;align-items:start;line-height:1.35}
.step>b{background:#4f8a3f;color:#fff;border:.4mm solid #000;text-align:center;font-weight:800}
.eg{background:#fff;border:.4mm solid #1b1b1b;padding:1.6mm 3mm;line-height:1.55;margin-top:2mm}
.faces{display:grid;grid-template-columns:repeat(5,1fr);gap:2mm;text-align:center;font-size:11px}
.faces svg{width:9mm;height:9mm;margin:0 auto 1mm}
.likes{display:grid;grid-template-columns:1fr 1fr;gap:2.5mm 4mm}
.like{background:#fff;border:.5mm solid #1b1b1b;padding:1.8mm;display:grid;grid-template-columns:11mm 11mm 1fr;gap:2mm;align-items:center}
.like svg{width:11mm;height:11mm}.like .pic{background:#cfe3ff;border:.35mm solid #000}
.like .ln{border-bottom:.35mm solid #9a9a9a;height:7mm}
.ans{font-size:11.6px;line-height:1.42}
.ans h2{font-size:12.5px;margin-bottom:1mm}
.ans ol{padding-left:5mm}.ans li{margin:0}
.ans .box{padding:2.2mm 3.5mm}
.ans .k{color:#2f5a24;font-weight:700}
.survey td{height:9mm}
.tr{counter-reset:t;padding-left:0;list-style:none}.tr li{display:grid;grid-template-columns:5mm 74mm 1fr;padding-left:0;align-items:end;gap:3mm;margin-bottom:.4mm}.tr li::before{counter-increment:t;content:counter(t) "."}.tr li::after{content:"";border-bottom:.35mm solid #9a9a9a;height:6.4mm}
"""

def top(title, tag, icons):
    ic = ''.join(f'<span>{spr(k)}</span>' for k in icons)
    return f'<header class="top"><div class="ttl"><h1>{title}</h1><div class="tag">{tag}</div></div><div class="ic">{ic}</div></header>'

WHO = '<div class="who"><span>Nom :</span><span>Date :</span></div>'
def foot(n, of, label):
    stars = ''.join(spr('star') for _ in range(3))
    return f'<div class="foot"><span>Les Mini-Jeux · Au parc d\'attractions · {label}</span><span class="stars">{stars}&nbsp;Page {n} / {of}</span></div>'

def conj_table(verb, show_first=True):
    f = VERBS[verb]['f']
    rows = ''.join(f'<tr><td>{p}</td><td>{f[i] if (i == 0 and show_first) else ""}</td></tr>' for i, p in enumerate(P))
    return f'<table><tr><th>{verb}</th><th style="font-weight:400">{VERBS[verb]["en"]}</th></tr>{rows}</table>'

def conj_mini(verb, extra=''):
    f = VERBS[verb]['f']
    rows = ''.join(f'<tr><td>{p}</td><td><b>{f[i]}</b></td></tr>' for i, p in enumerate(P))
    return f'<table class="mini"><tr><th colspan="2">{verb} = {VERBS[verb]["en"]}{extra}</th></tr>{rows}</table>'

def grid(verbs, title):
    head = ''.join(f'<th>{v}</th>' for v in verbs)
    rows = ''.join('<tr><td>' + p + '</td>' + ''.join(f'<td><b>{VERBS[v]["f"][i]}</b></td>' for v in verbs) + '</tr>' for i, p in enumerate(P))
    en = ''.join(f'<td style="font-size:10.5px">{VERBS[v]["en"]}</td>' for v in verbs)
    return f'<table class="mini" style="table-layout:fixed"><tr><th>{title}</th>{head}</tr>{rows}<tr><td></td>{en}</tr></table>'

def wordbank():
    rows = sorted(ACTS, key=lambda a: a['fr'])
    return '<div class="wb">' + ''.join(f'<div><span>{a["fr"]}</span><span>{a["en"]}</span></div>' for a in rows) + '</div>'

CSS_OUT = CSS.replace('%%', '%')
for w in LEX: CSS_OUT = CSS_OUT.replace(f'%({w})s', LEX[w])

def page(inner, cls=''):
    return f'<section class="page {cls}">{inner}</section>'

def doc(title, pages):
    return f'<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>{title}</title><style>{CSS_OUT}</style></head><body>{"".join(pages)}</body></html>'

# ---------------------------------------------------------------- Fiche 1
def fiche1():
    L = 'Fiche 1 · pouvoir et vouloir'
    T = top("Au parc d'attractions", 'Fiche 1 · pouvoir et vouloir + infinitif', ['montagnes', 'roue', 'glace'])
    story = ("<h3>Une journée au parc</h3>Samedi matin, Léo et sa sœur Inès arrivent au parc d'attractions. "
             "« Je veux monter dans les montagnes russes ! » crie Léo. Mais Inès ne peut pas monter : elle est trop petite. "
             "« Tu peux faire la grande roue avec moi ? » demande-t-elle. Papa regarde le plan. "
             "« Nous pouvons visiter la maison hantée après le déjeuner. Vous voulez manger une glace ? » "
             "Les enfants veulent toujours manger une glace ! À la fin de la journée, Léo peut enfin gagner un nounours… pour Inès.")
    p1 = T + WHO + f'''
<div class="story">{story}</div>
<div class="box"><h2><span class="n">1</span> Détective de verbes <small>Verb detective</small></h2>
<p class="inst">In the story, <b>underline</b> every part of <b>pouvoir</b> or <b>vouloir</b> and <b>circle</b> the infinitive that comes after it. There are 7 pairs. Then answer in English.</p>
<ol><li>Why can't Inès ride the rollercoaster? <span class="g" style="min-width:70mm"></span></li>
<li>What can the family do after lunch? <span class="g" style="min-width:73mm"></span></li>
<li>What does Léo win, and who is it for? <span class="g" style="min-width:70mm"></span></li></ol></div>
<div class="box"><h2><span class="n">2</span> Les tableaux <small>Fill in the verb tables</small></h2>
<div class="cols">{conj_table("pouvoir")}{conj_table("vouloir")}</div>
<div class="tip">Look closely: <span class="hl">je</span> and <span class="hl">tu</span> share the same form, and both end in <b>-x</b>.</div></div>
<div class="box"><h2><span class="n">3</span> Entoure la bonne forme <small>Circle the right form</small></h2>
<ol class="choice">
<li>Je (<b>peux</b> / <b>peut</b>) prendre une photo.</li>
<li>Nous (<b>voulons</b> / <b>voulez</b>) voir le spectacle.</li>
<li>Elles (<b>pouvons</b> / <b>peuvent</b>) nager dans la piscine.</li>
<li>Tu (<b>veux</b> / <b>veut</b>) boire une limonade ?</li>
<li>Mon frère (<b>peux</b> / <b>peut</b>) conduire les autos tamponneuses.</li>
<li>Vous (<b>pouvez</b> / <b>peuvent</b>) payer les billets ?</li></ol></div>
''' + foot(1, 4, L)

    signs = [('photo', 1, 'take a photo'), ('piscine', 0, 'swim in the pool'), ('glace', 1, 'eat an ice cream'),
             ('crier', 0, 'scream really loudly'), ('spectacle', 1, 'see the show'), ('auto', 0, 'drive the bumper cars')]
    sg = ''.join(f'<div class="sign"><div class="pic">{spr(k)}<span class="mk {"y" if ok else "x"}">{"✓" if ok else "✗"}</span></div>'
                 f'<div><div class="en">{en}</div><div class="ln"></div></div></div>' for k, ok, en in signs)
    p2 = f'''
<div class="box" style="margin-top:4mm"><h2><span class="n">4</span> Le deuxième verbe <small>Fix the mistake</small></h2>
<p class="inst">After <b>pouvoir</b> or <b>vouloir</b>, the second verb stays in the <span class="hl">infinitive</span>. Each sentence has one mistake. Write it out correctly.</p>
<ol><li>Je veux mange une glace. <span class="g" style="min-width:95mm"></span></li>
<li>Nous pouvons faisons la queue. <span class="g" style="min-width:88mm"></span></li>
<li>Tu peux achètes une barbe à papa. <span class="g" style="min-width:84mm"></span></li>
<li>Ils veulent prennent une photo. <span class="g" style="min-width:89mm"></span></li></ol></div>
<div class="box"><h2><span class="n">5</span> Les panneaux du parc <small>The park signs</small></h2>
<p class="inst">✓ means you can, ✗ means you can't. Write the sign in French with <b>On peut …</b> or <b>On ne peut pas …</b></p>
<div class="cols3">{sg}</div></div>
<div class="box"><h2><span class="n">6</span> Au guichet <small>At the ticket booth</small></h2>
<p class="inst">Fill each gap with the right form of the verb in brackets.</p>
<div class="dia">
<div><b>Vendeur</b><span>Bonjour ! Vous <span class="g"></span> <span class="inf">(vouloir)</span> des billets ?</span></div>
<div><b>Papa</b><span>Oui. Nous <span class="g"></span> <span class="inf">(vouloir)</span> visiter la maison hantée.</span></div>
<div><b>Vendeur</b><span>Les enfants <span class="g"></span> <span class="inf">(pouvoir)</span> entrer à partir de huit ans.</span></div>
<div><b>Léo</b><span>Ma sœur a sept ans… Elle ne <span class="g"></span> <span class="inf">(pouvoir)</span> pas entrer ?</span></div>
<div><b>Vendeur</b><span>Non, désolé. Mais elle <span class="g"></span> <span class="inf">(pouvoir)</span> faire la grande roue !</span></div>
<div><b>Inès</b><span>Super ! Je <span class="g"></span> <span class="inf">(vouloir)</span> faire la grande roue deux fois !</span></div></div></div>
<div class="box"><h2><span class="n">7</span> Traduis <small>Translate into French</small></h2>
<ol class="tr"><li>I want to eat an ice cream.</li><li>We can see the show.</li><li>Do you (tu) want to take a photo?</li>
<li>They (boys) can't swim in the pool.</li><li>She doesn't want to queue.</li></ol></div>
<div class="box"><h2><span class="n">★</span> Le défi : ma journée au parc <small>Challenge</small></h2>
<p class="inst" style="margin:0">Write four sentences about your perfect day at the park. Tick each box when you have used it.</p>
<div class="check"><span>2 things I want to do (Je veux …)</span><span>1 thing we can do together (Nous pouvons …)</span><span>1 thing I don't want to do (Je ne veux pas …)</span><span>Bonus: a question (Tu veux … ?)</span></div>
<div class="lines s"><div></div><div></div><div></div><div></div></div></div>
''' + foot(2, 4, L)

    p3 = top('La boîte à outils', 'Fiche 1 · help page: use it whenever you get stuck', ['plan', 'billet', 'photo']) + f'''
<div class="box"><h2><span class="n">?</span> The two verbs</h2>
<div class="cols">{conj_mini("pouvoir")}{conj_mini("vouloir")}</div>
<div class="tip">Pronouns: je = I · tu = you (one friend) · il / elle = he / she · <b>on</b> = one, we, people (uses the il form) · nous = we · vous = you (more than one, or polite) · ils / elles = they</div></div>
<div class="box"><h2><span class="n">?</span> How to build the sentence</h2>
<div class="step"><b>1</b><span>Choose who: <b>je, tu, il, elle, on, nous, vous, ils, elles</b>.</span>
<b>2</b><span>Change <b>pouvoir</b> or <b>vouloir</b> to match (use the tables above).</span>
<b>3</b><span>Add the second verb and <b>do not change it</b>: it stays in the infinitive (-er, -ir, -re).</span>
<b>4</b><span>Add the rest of the phrase from the word bank.</span>
<b>5</b><span>Saying no? Put <b>ne … pas</b> around the first verb. <b>ne</b> becomes <b>n'</b> before a vowel.</span></div>
<div class="eg">Je <span class="hm">veux</span> <span class="hi">manger</span> une glace. = I want to eat an ice cream.<br>
Nous <span class="hm">pouvons</span> <span class="hi">voir</span> le spectacle. = We can see the show.<br>
Il <b>ne</b> <span class="hm">peut</span> <b>pas</b> <span class="hi">nager</span> dans la piscine. = He can't swim in the pool.<br>
<b>On</b> <span class="hm">peut</span> <span class="hi">prendre</span> une photo. = You can (people can) take a photo.</div>
<div class="tip"><span class="hl">Top tip</span> In English we say "I want <b>to</b> eat". In French there is no word for "to": the infinitive already means "to eat".</div></div>
<div class="box"><h2><span class="n">?</span> Word bank: things to do at the park</h2>{wordbank()}</div>
''' + foot(3, 4, L)

    p4 = top('Corrigé', 'Fiche 1 · answers', ['star', 'nounours', 'star']) + '''
<div class="ans"><div class="cols">
<div class="box"><h2>1 Détective de verbes</h2><p style="margin:0 0 1mm">veux <i>monter</i> · ne peut pas <i>monter</i> · peux <i>faire</i> · pouvons <i>visiter</i> · voulez <i>manger</i> · veulent <i>manger</i> · peut <i>gagner</i></p>
<ol><li>She is too small (too young).</li><li>Visit the haunted house.</li><li>A teddy bear, for Inès.</li></ol></div>
<div class="box"><h2>2 Les tableaux</h2><p style="margin:0"><b>pouvoir:</b> peux, peux, peut, pouvons, pouvez, peuvent<br><b>vouloir:</b> veux, veux, veut, voulons, voulez, veulent</p></div>
<div class="box"><h2>3 Entoure la bonne forme</h2><ol><li class="k">peux</li><li class="k">voulons</li><li class="k">peuvent</li><li class="k">veux</li><li class="k">peut</li><li class="k">pouvez</li></ol></div>
<div class="box"><h2>4 Le deuxième verbe</h2><ol><li>Je veux <b>manger</b> une glace.</li><li>Nous pouvons <b>faire</b> la queue.</li><li>Tu peux <b>acheter</b> une barbe à papa.</li><li>Ils veulent <b>prendre</b> une photo.</li></ol></div>
<div class="box"><h2>5 Les panneaux du parc</h2><ol><li>On peut prendre une photo.</li><li>On ne peut pas nager dans la piscine.</li><li>On peut manger une glace.</li><li>On ne peut pas crier très fort.</li><li>On peut voir le spectacle.</li><li>On ne peut pas conduire les autos tamponneuses.</li></ol></div>
<div class="box"><h2>6 Au guichet</h2><ol><li class="k">voulez</li><li class="k">voulons</li><li class="k">peuvent</li><li class="k">peut</li><li class="k">peut</li><li class="k">veux</li></ol></div>
</div>
<div class="box" style="margin-top:3mm"><h2>7 Traduis</h2><ol><li>Je veux manger une glace.</li><li>Nous pouvons voir le spectacle.</li><li>Tu veux prendre une photo ?</li><li>Ils ne peuvent pas nager dans la piscine.</li><li>Elle ne veut pas faire la queue.</li></ol></div>
<div class="box" style="margin-top:3mm"><h2>★ Le défi</h2><p style="margin:0">Answers will vary. Check that each sentence has a form of pouvoir or vouloir that matches the person, then an infinitive. For example: Je veux faire la grande roue. Je veux gagner un nounours. Nous pouvons boire une limonade. Je ne veux pas faire la queue. Tu veux visiter la maison hantée ?</p></div>
</div>''' + foot(4, 4, L)
    return doc("Fiche 1 · pouvoir et vouloir", [page(p1), page(p2), page(p3), page(p4)])

# ---------------------------------------------------------------- Fiche 2
def fiche2():
    L = 'Fiche 2 · devoir, savoir, aimer…'
    T = top("Au parc d'attractions", 'Fiche 2 · devoir, savoir, aimer… + infinitif', ['roue', 'fantome', 'barbe'])
    gap = lambda v: f'<span class="g"></span> <span class="inf">({v})</span>'
    story = ("<h3>Le grand jour d'Inès</h3>Aujourd'hui, Inès et Léo retournent au parc. D'abord, ils " + gap('devoir') + " faire la queue. "
             "Léo " + gap('détester') + " attendre ! Inès " + gap('savoir') + " lire le plan, alors elle trouve la piscine. "
             "« Tu " + gap('savoir') + " nager ? » demande Léo. « Oui ! Et j'" + gap('adorer') + " nager dans la piscine. » "
             "Après, les enfants " + gap('vouloir') + " voir le spectacle, mais Papa " + gap('préférer') + " boire une limonade. "
             "À six heures, la famille " + gap('devoir') + " rentrer à la maison.")
    p1 = T + WHO + f'''
<div class="box"><h2><span class="n">1</span> Les tableaux <small>Fill in the verb tables</small></h2>
<div class="cols">{conj_table("devoir")}{conj_table("savoir")}</div></div>
<div class="box"><h2><span class="n">2</span> L'histoire <small>Fill the gaps in the story</small></h2>
<p class="inst">Write the right form of the verb in brackets. Look at who is doing it first.</p>
<div class="story" style="line-height:1.95">{story}</div></div>
<div class="box"><h2><span class="n">3</span> Quel verbe ? <small>Which verb do you need?</small></h2>
<p class="inst">Write <b>pouvoir</b>, <b>vouloir</b>, <b>devoir</b> or <b>savoir</b> next to each sentence. Then write the French verb form.</p>
<table><tr><th>English</th><th style="width:30mm">Which verb?</th><th style="width:30mm">French form</th></tr>
<tr><td>I know how to swim.</td><td></td><td></td></tr>
<tr><td>We have to queue.</td><td></td><td></td></tr>
<tr><td>Can you (tu) read the map?</td><td></td><td></td></tr>
<tr><td>She wants to win a teddy bear.</td><td></td><td></td></tr>
<tr><td>You (vous) must pay for the tickets.</td><td></td><td></td></tr>
<tr><td>Do they (boys) know how to drive?</td><td></td><td></td></tr>
<tr><td>I can't swim. I never learnt! <span class="hl">tricky</span></td><td></td><td></td></tr></table>
<div class="tip"><b>pouvoir</b> = can, because you are able or allowed. <b>savoir</b> = can, because you have learnt how.</div></div>
''' + foot(1, 4, L)

    likes = [('montagnes', 'adore'), ('glace', 'aime'), ('queue', 'naime'), ('fantome', 'deteste'), ('spectacle', 'prefere'), ('photo', 'aime')]
    lk = ''.join(f'<div class="like"><span class="pic">{spr(a)}</span>{spr(f)}<div class="ln"></div></div>' for a, f in likes)
    faces = [('adore', "j'adore", 'I love'), ('aime', "j'aime", 'I like'), ('prefere', 'je préfère', 'I prefer'),
             ('naime', "je n'aime pas", "I don't like"), ('deteste', 'je déteste', 'I hate')]
    fc = ''.join(f'<div>{spr(k)}<b>{fr}</b><br>{en}</div>' for k, fr, en in faces)
    p2 = f'''
<div class="box" style="margin-top:6mm"><h2><span class="n">4</span> Mes goûts <small>Likes and dislikes</small></h2>
<div class="faces">{fc}</div>
<p class="inst" style="margin-top:2mm">Look at the picture and the face. Write a sentence starting with <b>Je</b> or <b>J'</b>. The second verb stays in the infinitive.</p>
<div class="likes">{lk}</div></div>
<div class="box"><h2><span class="n">5</span> Traduis <small>Translate into French</small></h2>
<ol class="tr"><li>We must wait for my friends.</li><li>Do you (tu) know how to read the map?</li><li>I prefer to drink a lemonade.</li>
<li>They (girls) love going on the big wheel.</li><li>He doesn't have to pay for the tickets.</li><li>You (vous) can see the show.</li></ol></div>
<div class="box"><h2><span class="n">6</span> Dis non ! <small>Make it negative</small></h2>
<ol><li>Je dois faire la queue. <span class="g" style="min-width:95mm"></span></li>
<li>Tu sais nager. <span class="g" style="min-width:110mm"></span></li>
<li>Nous aimons visiter la maison hantée. <span class="g" style="min-width:78mm"></span></li></ol></div>
<div class="box"><h2><span class="n">★</span> Le défi : le sondage <small>Challenge: the survey</small></h2>
<p class="inst">Ask someone at home three questions in French. Write their answer with <b>il</b> or <b>elle</b>. Example: <i>Tu sais nager ?</i> → <i>Oui, elle sait nager.</i></p>
<table class="survey"><tr><th>Ma question</th><th>Sa réponse</th></tr>
<tr><td>Tu sais … ?</td><td></td></tr><tr><td>Tu aimes … ?</td><td></td></tr><tr><td>Tu veux … ?</td><td></td></tr></table></div>
''' + foot(2, 4, L)

    p3 = top('La boîte à outils', 'Fiche 2 · help page: use it whenever you get stuck', ['plan', 'billet', 'limonade']) + f'''
<div class="box"><h2><span class="n">?</span> The verbs</h2>
{grid(["pouvoir","vouloir","devoir","savoir"], "")}</div>
<div class="box"><h2><span class="n">?</span> Likes and dislikes</h2>
{grid(["aimer","adorer","détester","préférer"], "")}
<div class="tip"><b>j'</b> before a vowel: <b>j'aime</b>, <b>j'adore</b>. In the negative: <b>je n'aime pas</b>. Watch the accents on <b>préférer</b>: je préf<b>è</b>re but nous préf<b>é</b>rons.</div></div>
<div class="box"><h2><span class="n">?</span> Remember</h2>
<div class="step"><b>1</b><span>The first verb changes to match the person. The second verb <b>stays in the infinitive</b>.</span>
<b>2</b><span><b>pouvoir</b> = can (able / allowed) · <b>savoir</b> = can (know how) · <b>devoir</b> = must, have to · <b>vouloir</b> = want.</span>
<b>3</b><span>Negative: <b>ne … pas</b> around the first verb: Il <b>ne</b> doit <b>pas</b> payer les billets.</span></div>
<div class="eg">Nous <span class="hm">devons</span> <span class="hi">faire</span> la queue. = We have to queue.<br>
Tu <span class="hm">sais</span> <span class="hi">lire</span> le plan ? = Do you know how to read the map?<br>
Je <span class="hm">préfère</span> <span class="hi">boire</span> une limonade. = I prefer to drink a lemonade.</div></div>
<div class="box"><h2><span class="n">?</span> Word bank</h2>{wordbank()}</div>
''' + foot(3, 4, L)

    p4 = top('Corrigé', 'Fiche 2 · answers', ['star', 'nounours', 'star']) + '''
<div class="ans"><div class="cols">
<div class="box"><h2>1 Les tableaux</h2><p style="margin:0"><b>devoir:</b> dois, dois, doit, devons, devez, doivent<br><b>savoir:</b> sais, sais, sait, savons, savez, savent</p></div>
<div class="box"><h2>2 L'histoire</h2><ol><li class="k">doivent</li><li class="k">déteste</li><li class="k">sait</li><li class="k">sais</li><li class="k">adore</li><li class="k">veulent</li><li class="k">préfère</li><li class="k">doit</li></ol></div>
<div class="box"><h2>3 Quel verbe ?</h2><ol><li>savoir · je sais</li><li>devoir · nous devons</li><li>pouvoir · tu peux</li><li>vouloir · elle veut</li><li>devoir · vous devez</li><li>savoir · ils savent</li><li>savoir · je ne sais pas (nager)</li></ol></div>
<div class="box"><h2>4 Mes goûts</h2><ol><li>J'adore monter dans les montagnes russes.</li><li>J'aime manger une glace.</li><li>Je n'aime pas faire la queue.</li><li>Je déteste visiter la maison hantée.</li><li>Je préfère voir le spectacle.</li><li>J'aime prendre une photo.</li></ol></div>
<div class="box"><h2>5 Traduis</h2><ol><li>Nous devons attendre mes amis.</li><li>Tu sais lire le plan ?</li><li>Je préfère boire une limonade.</li><li>Elles adorent faire la grande roue.</li><li>Il ne doit pas payer les billets.</li><li>Vous pouvez voir le spectacle.</li></ol></div>
<div class="box"><h2>6 Dis non !</h2><ol><li>Je ne dois pas faire la queue.</li><li>Tu ne sais pas nager.</li><li>Nous n'aimons pas visiter la maison hantée.</li></ol></div>
</div>
<div class="box" style="margin-top:3mm"><h2>★ Le défi</h2><p style="margin:0">Answers will vary. Check that the answer switches from <b>tu</b> to <b>il / elle</b>: tu sais → il sait · tu aimes → elle aime · tu veux → il veut. The second verb stays in the infinitive.</p></div>
</div>''' + foot(4, 4, L)
    return doc("Fiche 2 · devoir, savoir, aimer", [page(p1), page(p2), page(p3), page(p4)])

for name, html in (('Fiche-modaux-lecon-1', fiche1()), ('Fiche-modaux-lecon-2', fiche2())):
    tmp = f'/tmp/{name}.html'; open(tmp, 'w').write(html)
    subprocess.run(['google-chrome', '--headless', '--disable-gpu', '--no-pdf-header-footer',
                    f'--print-to-pdf={root}/{name}.pdf', f'file://{tmp}'], check=True, capture_output=True)
    print('built', name)
