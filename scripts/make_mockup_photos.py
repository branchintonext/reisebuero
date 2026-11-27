#!/usr/bin/env python3
"""Erzeugt thematische Mock-up-Fotos (SVG) fuer jedes Reise-Erlebnis + Hero."""
import os

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')
os.makedirs(OUT, exist_ok=True)

W, H = 800, 450


def svg(body, defs=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">' \
           f'<defs>{defs}</defs>{body}</svg>'


def sky(id_, c1, c2):
    return (f'<linearGradient id="{id_}" x1="0" y1="0" x2="0" y2="1">'
            f'<stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/>'
            f'</linearGradient>')


def sun(cx, cy, r, color='#f7d154'):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{color}" opacity="0.9"/>'


def ridge(points, fill, opacity=1.0):
    d = 'M0 ' + ' L'.join(points) + f' L{W} {H} L0 {H} Z'
    return f'<path d="{d}" fill="{fill}" opacity="{opacity}"/>'


def wave(y, fill, amp=16):
    d = f'M0 {y} Q100 {y-amp} 200 {y} T400 {y} T600 {y} T800 {y} V{H} H0 Z'
    return f'<path d="{d}" fill="{fill}"/>'


# -------- Szenen-Bausteine --------

def scene_volcano():
    d = sky('g', '#8fa6b8', '#dfe8ee')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += ridge('0,300 150,220 300,290 450,200 620,280 800,230', '#5a6b6e', 0.5)
    b += ridge('0,340 200,300 350,340 500,290 700,330 800,300', '#2b2b2b')
    b += ridge('0,400 250,370 500,400 650,360 800,395', '#4a7a52', 0.9)
    b += sun(660, 110, 40, '#f2e6c9')
    hiker = ('<g fill="#e05d3d"><circle cx="180" cy="330" r="7"/>'
             '<rect x="174" y="336" width="12" height="24" rx="4"/></g>'
             '<path d="M186 338 L204 348 M186 342 L168 354" stroke="#e05d3d" stroke-width="3" stroke-linecap="round"/>')
    return svg(b + hiker, d)


def scene_pilgrim():
    d = sky('g', '#b8c9a8', '#e9ecd9')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(150, 90, 36, '#f5e6b8')
    b += ridge('0,320 200,270 420,330 600,280 800,320', '#7fa96b')
    b += ridge('0,380 300,350 550,385 800,355', '#5c8a4f')
    # Pfad
    b += '<path d="M330 450 C 360 400 380 380 420 350 C 460 322 470 300 500 285" fill="none" stroke="#d9c9a0" stroke-width="26" stroke-linecap="round" opacity="0.9"/>'
    # Dorf
    b += ('<g fill="#e8dcc0"><rect x="120" y="290" width="52" height="40"/>'
          '<rect x="185" y="298" width="40" height="32"/>'
          '<rect x="145" y="258" width="18" height="34" fill="#c9b28a"/>'
          '<path d="M110 290 L146 268 L182 290 Z" fill="#a34d3f"/></g>')
    walker = ('<g fill="#41546b"><circle cx="470" cy="300" r="7"/>'
              '<rect x="464" y="307" width="12" height="26" rx="4"/></g>'
              '<path d="M470 309 L486 320" stroke="#41546b" stroke-width="3" stroke-linecap="round"/>')
    return svg(b + walker, d)


def scene_desert():
    d = sky('g', '#f0a35e', '#f7d9a8')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(400, 160, 55, '#ffdba8')
    # Duenen
    b += ridge('0,300 200,250 400,300 600,245 800,295', '#c96f4a')
    b += ridge('0,350 250,310 500,355 750,315', '#a3552f')
    b += ridge('0,400 300,370 600,405 800,375', '#8a4226')
    # Zelte
    b += ('<path d="M330 340 L370 340 L350 310 Z" fill="#8a2f1d"/>'
          '<path d="M370 340 L410 340 L390 310 Z" fill="#6f2417"/>'
          '<circle cx="350" cy="366" r="5" fill="#ffb35c"/>'
          '<circle cx="430" cy="372" r="4" fill="#ffb35c"/>')
    b += '<path d="M620 200 L800 130" stroke="#c9b28a" stroke-width="4" opacity="0.3"/>'
    return svg(b, d)


def scene_city():
    d = sky('g', '#1a1035', '#5c2a66')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    import random
    random.seed(42)
    x = 20
    while x < 760:
        w = random.randint(30, 70)
        h = random.randint(120, 300)
        b += f'<rect x="{x}" y="{H-90-h}" width="{w}" height="{h}" fill="#241a45"/>'
        # Fenster
        for yy in range(H - 80 - h + 14, H - 100, 18):
            for xx in range(x + 6, x + w - 8, 14):
                if random.random() < 0.42:
                    b += f'<rect x="{xx}" y="{yy}" width="7" height="9" fill="#ffd977"/>'
        x += w + random.randint(6, 16)
    b += f'<rect y="{H-90}" width="{W}" height="90" fill="#0d0a1e"/>'
    b += wave(H - 70, '#1c1442', 6)
    neons = ''.join(f'<circle cx="{cx}" cy="{cy}" r="3" fill="#5ef2c9" opacity="0.85"/>'
                    for cx, cy in [(120, 120), (300, 90), (520, 140), (680, 100), (420, 60)])
    return svg(b + neons, d)


def scene_sailing():
    d = sky('g', '#ffb35c', '#ffd9a8')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(650, 130, 48, '#fff0c9')
    b += wave(250, '#2f8ba8', 10)
    b += wave(330, '#1f6f8c', 12)
    b += wave(400, '#175a75', 14)
    # Boot
    b += ('<g transform="translate(330,190)">'
          '<path d="M0 60 L120 60 L100 78 L14 78 Z" fill="#f2ede2"/>'
          '<path d="M52 4 L52 60 M52 6 L104 58 L52 58 Z" stroke="#3a3a3a" stroke-width="3" fill="#f2ede2"/>'
          '<path d="M52 6 L10 58 L52 58 Z" fill="#e8e0cd" stroke="#3a3a3a" stroke-width="2"/></g>')
    # Kiefer-Kueste
    b += ridge('0,330 90,240 160,320', '#2f5d46')
    b += '<path d="M60 240 L52 262 M72 236 L84 258 M90 244 L82 266" stroke="#2f5d46" stroke-width="6" stroke-linecap="round"/>'
    return svg(b, d)


def scene_alps():
    d = sky('g', '#a8c4e8', '#e9f0f7')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(120, 90, 34, '#f7e6a8')
    b += ridge('0,300 180,150 330,290 480,170 640,300 800,200', '#7f96b8', 0.85)
    b += ridge('0,330 180,180 330,320 480,200 640,330 800,230', '#5d7aa0')
    b += ('<path d="M180,150 L160,185 L200,185 Z M480,170 L460,205 L500,205 Z M800,200 L780,235 L820,235 Z" fill="#f4f8fb"/>')
    b += ridge('0,380 300,360 600,385 800,365', '#6f9b5f')
    b += ridge('0,410 400,395 800,408', '#5c8a4f')
    b += ('<g transform="translate(300,330)" fill="#e8dcc0">'
          '<rect x="0" y="20" width="56" height="40"/>'
          '<path d="M-6 22 L28 0 L62 22 Z" fill="#a34d3f"/></g>')
    hikers = ('<g fill="#e05d3d"><circle cx="380" cy="368" r="6"/>'
              '<rect x="375" y="374" width="11" height="20" rx="4"/>'
              '<circle cx="402" cy="366" r="6"/>'
              '<rect x="397" y="372" width="11" height="22" rx="4"/></g>')
    return svg(b + hikers, d)


def scene_lagoon():
    d = sky('g', '#7fd4e8', '#d4f2f7')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(140, 80, 36, '#fff3c9')
    b += wave(210, '#3fb8c9', 8)
    b += wave(280, '#2ba3b8', 10)
    b += wave(350, '#1f8ca3', 12)
    b += wave(420, '#17788f', 14)
    # Wasserbungalow
    b += ('<g transform="translate(420,150)" fill="#e8d2a8">'
          '<rect x="0" y="30" width="150" height="42" rx="6"/>'
          '<path d="M-8 32 L75 -12 L158 32 Z" fill="#c9a45f"/>'
          '<rect x="40" y="72" width="8" height="70" fill="#8a6a3f"/>'
          '<rect x="105" y="72" width="8" height="70" fill="#8a6a3f"/>'
          '<rect x="60" y="0" width="34" height="30" rx="4" fill="#bfe8f2"/></g>')
    b += '<path d="M60 330 Q90 300 120 330 T180 330" stroke="#f2ede2" stroke-width="5" fill="none" opacity="0.6"/>'
    return svg(b, d)


def scene_safari():
    d = sky('g', '#f7c96e', '#fbe8bd')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(660, 90, 44, '#ffe9b0')
    b += ridge('0,280 200,240 400,275 600,235 800,270', '#d9a45f')
    b += ridge('0,360 300,330 600,365 800,340', '#c98f45')
    # Akazien
    for tx in (120, 640):
        b += (f'<g transform="translate({tx},250)"><rect x="-4" y="0" width="8" height="55" fill="#6f4a26"/>'
              f'<path d="M-40 5 L0 -35 L40 5 Z" fill="#7a6a3a"/>'
              f'<path d="M-28 0 L0 -25 L28 0 Z" fill="#8a7a45"/></g>')
    # Elefanten-Silhouetten
    b += ('<g fill="#5a4a3a"><ellipse cx="380" cy="330" rx="52" ry="30"/>'
          '<circle cx="440" cy="312" r="20"/>'
          '<path d="M452 312 C 462 322 460 350 452 356" stroke="#5a4a3a" stroke-width="9" fill="none" stroke-linecap="round"/>'
          '<rect x="345" y="348" width="12" height="26" rx="4"/><rect x="400" y="348" width="12" height="26" rx="4"/>'
          '<ellipse cx="300" cy="352" rx="40" ry="22"/><circle cx="345" cy="340" r="15"/></g>')
    # Jeep
    b += ('<g transform="translate(600,330)" fill="#3a3a3a">'
          '<rect x="0" y="20" width="90" height="28" rx="6"/>'
          '<rect x="16" y="0" width="40" height="24" rx="4"/>'
          '<circle cx="22" cy="52" r="11" fill="#1f1f1f"/><circle cx="70" cy="52" r="11" fill="#1f1f1f"/></g>')
    return svg(b, d)


def scene_husky():
    d = sky('g', '#1e2a52', '#5d7ab8')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += ('<g fill="#eef4fb" opacity="0.9"><circle cx="150" cy="90" r="2"/><circle cx="300" cy="60" r="2"/>'
          '<circle cx="520" cy="100" r="2"/><circle cx="650" cy="50" r="2"/><circle cx="420" cy="80" r="1.5"/>'
          '<circle cx="220" cy="130" r="1.5"/><circle cx="700" cy="150" r="1.5"/></g>')
    # Polarlicht
    b += '<path d="M100 0 C 250 150 350 60 500 170 C 600 240 700 120 800 180 L800 0 Z" fill="#3ddba8" opacity="0.18"/>'
    b += '<path d="M200 0 C 300 100 420 50 520 130 L520 0 Z" fill="#3ddba8" opacity="0.12"/>'
    # Wald
    for tx in range(20, 800, 70):
        h = 120 + (tx * 7) % 80
        b += (f'<g transform="translate({tx},{300-h})"><path d="M0 0 L30 {h} L-30 {h} Z" fill="#16233f"/>'
              f'<rect x="-4" y="{h-8}" width="8" height="12" fill="#16233f"/></g>')
    b += f'<rect y="290" width="{W}" height="{H-290}" fill="#dfe8f2"/>'
    b += '<path d="M0 290 L800 290" stroke="#f4f8fb" stroke-width="4"/>'
    # Schlitten + Hunde
    b += ('<g transform="translate(280,330)" fill="#2b2b2b">'
          '<rect x="0" y="10" width="100" height="26" rx="8" fill="#a34d3f"/>'
          '<rect x="10" y="-16" width="30" height="28" rx="6"/></g>')
    for dx in range(-140, -30, 28):
        b += (f'<g transform="translate({280+dx},340)" fill="#2b2b2b">'
              f'<ellipse cx="12" cy="8" rx="12" ry="7"/>'
              f'<path d="M6 2 L0 -8 M18 2 L24 -8" stroke="#2b2b2b" stroke-width="3" stroke-linecap="round"/></g>')
    return svg(b, d)


def scene_roadtrip():
    d = sky('g', '#8fc9e8', '#e9f2f7')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(690, 90, 40, '#fff0c9')
    b += wave(250, '#2f7ba8', 20)
    b += wave(320, '#1f6288', 24)
    b += wave(400, '#154f6e', 28)
    # Klippen
    b += ridge('0,270 120,200 240,265', '#c9a45f')
    b += ridge('800,265 690,205 560,268', '#c9a45f')
    # Strasse
    b += f'<rect y="330" width="{W}" height="{H-330}" fill="#8a8378"/>'
    b += f'<rect y="330" width="{W}" height="8" fill="#6f6a61"/>'
    for x in range(0, W, 60):
        b += f'<rect x="{x}" y="382" width="34" height="7" fill="#f2ede2"/>'
    # Auto
    b += ('<g transform="translate(330,300)"><rect x="0" y="18" width="130" height="34" rx="12" fill="#b3542e"/>'
          '<path d="M28 22 C 36 -2 94 -2 102 22 Z" fill="#8a3c1f"/>'
          '<rect x="40" y="4" width="60" height="3" rx="1" fill="#f2ede2" transform="translate(0,10)"/>'
          '<circle cx="30" cy="56" r="15" fill="#1f1f1f"/><circle cx="100" cy="56" r="15" fill="#1f1f1f"/></g>')
    # Surfbrett
    b += '<rect x="470" y="272" width="86" height="12" rx="6" fill="#f2ede2" transform="rotate(-6 470 272)"/>'
    return svg(b, d)


def scene_train():
    d = sky('g', '#a8c9b8', '#e9f2e0')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(140, 80, 36, '#f2e6b8')
    # Tee-Huegel
    for i, (base, col) in enumerate([(320, '#4f8a4a'), (350, '#5d9b55'), (380, '#6fae63')]):
        arcs = ' '.join(f'M{0+j*100} {base} Q{0+j*100+50} {base-70} {0+j*100+100} {base}' for j in range(-1, 9))
        b += f'<path d="{arcs}" fill="none" stroke="{col}" stroke-width="26" stroke-linecap="round" opacity="0.95"/>'
    # Nebel
    b += '<rect x="0" y="120" width="800" height="40" fill="#f4f8fb" opacity="0.35"/>'
    # Zug
    b += ('<g transform="translate(250,150)">'
          '<rect x="0" y="0" width="190" height="46" rx="10" fill="#2f5d8a"/>'
          '<rect x="12" y="10" width="26" height="18" rx="3" fill="#bfe0f2"/>'
          '<rect x="46" y="10" width="26" height="18" rx="3" fill="#bfe0f2"/>'
          '<rect x="80" y="10" width="26" height="18" rx="3" fill="#bfe0f2"/>'
          '<rect x="114" y="10" width="26" height="18" rx="3" fill="#bfe0f2"/>'
          '<rect x="148" y="10" width="26" height="18" rx="3" fill="#bfe0f2"/></g>')
    # Schienen-Silhouette
    b += '<path d="M0 430 L800 430" stroke="#3a3a3a" stroke-width="6" opacity="0.25"/>'
    return svg(b, d)


def scene_souk():
    d = sky('g', '#c9782f', '#f2c98a')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    # Lichtschacht
    b += '<path d="M300 0 L380 0 L520 450 L260 450 Z" fill="#ffe9b0" opacity="0.35"/>'
    # Marktdach
    b += f'<rect y="0" width="{W}" height="26" fill="#8a3c1f"/>'
    for x in range(0, W, 50):
        b += f'<rect x="{x+8}" y="0" width="20" height="14" fill="#c96f4a"/>'
    # Stände mit Gewuerzen (Pyramiden)
    colors = ['#e05d3d', '#f7c94a', '#7fa93f', '#b3542e', '#d9923f', '#8a5fc9', '#f2f2e0', '#c94a6f']
    for i, c in enumerate(colors):
        x = 60 + i * 92
        y = 330 if i % 2 == 0 else 300
        b += (f'<path d="M{x} {y} L{x+45} {y-60} L{x+90} {y} Z" fill="{c}"/>'
              f'<rect x="{x-6}" y="{y}" width="102" height="18" rx="4" fill="#7a4a2a"/>')
    # Laternen
    for x in (180, 520, 660):
        b += (f'<g transform="translate({x},120)"><path d="M-12 0 L12 0 L8 40 L-8 40 Z" fill="#e8b04a"/>'
              f'<path d="M-8 40 L8 40 L0 52 Z" fill="#c98a3f"/><path d="M0 -10 L0 0" stroke="#8a5c1f" stroke-width="3"/></g>')
    # Silhouetten
    b += ('<g fill="#3a2a1f"><ellipse cx="380" cy="392" rx="10" ry="16"/><circle cx="380" cy="368" r="8"/></g>')
    b += ('<g fill="#3a2a1f"><ellipse cx="430" cy="392" rx="10" ry="16"/><circle cx="430" cy="368" r="8"/></g>')
    return svg(b, d)


def scene_hero():
    d = sky('g', '#f0b070', '#f7e0c0')
    b = f'<rect width="{W}" height="{H}" fill="url(#g)"/>'
    b += sun(560, 120, 60, '#ffe9b0')
    b += ridge('0,340 160,300 320,330 480,290 640,320 800,295', '#a8734a', 0.6)
    b += ridge('0,380 200,350 400,375 600,345 800,370', '#7a4a2f', 0.7)
    b += wave(400, '#2f6f8a', 20)
    b += wave(440, '#1f5a75', 24)
    # Felsküste vorne
    b += ('<path d="M0 450 L0 360 C 80 330 140 360 200 390 C 260 415 300 430 320 450 Z" fill="#5a4a3a"/>')
    # Reisende mit Regenschirm
    b += ('<g transform="translate(120,300)"><circle cx="0" cy="30" r="11" fill="#3a3a3a"/>'
          '<path d="M-8 42 L8 42 L6 96 L-6 96 Z" fill="#3a3a3a"/>'
          '<path d="M-40 22 L40 22 L34 8 L-34 8 Z" fill="#c9553f"/>'
          '<path d="M0 22 L0 40" stroke="#3a3a3a" stroke-width="3"/></g>')
    # Vögel
    for x, y in [(300, 120), (340, 100), (380, 130), (650, 180), (700, 160)]:
        b += f'<path d="M{x} {y} Q{x+10} {y-8} {x+20} {y} Q{x+30} {y-8} {x+40} {y}" stroke="#4a3a2a" stroke-width="2.5" fill="none"/>'
    return svg(b, d)


scenes = {
    'vulkan-trekking-island': scene_volcano,
    'wolfs-wanderweg-spanien': scene_pilgrim,
    'wuesten-camp-jordanien': scene_desert,
    'city-hopping-japan': scene_city,
    'segeln-kroatien': scene_sailing,
    'berghuette-alpen': scene_alps,
    'strandidyl-malediven': scene_lagoon,
    'safari-tansania': scene_safari,
    'norwegen-skigrenze': scene_husky,
    'roadtrip-portugal': scene_roadtrip,
    'tee-und-tempel-sri-lanka': scene_train,
    'marokko-medina': scene_souk,
    'hero': scene_hero,
}

for name, fn in scenes.items():
    path = os.path.join(OUT, f'{name}.svg')
    with open(path, 'w') as f:
        f.write(fn())
    print('ok', path)
