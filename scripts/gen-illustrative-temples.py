# Generates stylised, clearly non-photographic temple illustrations (SVG) for temples with no free photo.
import math, hashlib, os
OUT = 'public/temples-illustrative'
T = [  # slug, style
 ('adhar-devi-temple-mount-abu','hill'), ('bhadrakali-temple-ahmedabad','nagara'), ('charbhuja-temple-garhbor','nagara'),
 ('drupada-nagar-temples','nagara'), ('kapaleshwar-temple-nashik','nagara'), ('karneshwar-dham','nagara'),
 ('malanada-duryodhana-temple','kerala'), ('narasimha-swamy-temple-mattapally','dravida'), ('narsobawadi-datta-mandir','river'),
 ('navadwip-dhama-temples','bengal'), ('ramdeora-temple-rajasthan','nagara'), ('sanwaliya-seth-temple','nagara'),
 ('shrinathji-temple-nathdwara','haveli'), ('sri-mulavasam','kerala'), ('shitaladevi-temple-mahim-mumbai','nagara'),
 ('morya-gosavi-mangalmurti-chinchwad','river'),
]
PAL = [('#FBE3B5','#F6B26B','#E2703A'), ('#FDEBD0','#F5C08A','#D9603B'), ('#F9E4C8','#F2A65A','#C8553D'), ('#FFF1D6','#F7C873','#E0803A')]
INK, INK2 = '#5C1010', '#7A1E1E'

def shikhara(cx, base, w, h, tiers=7):
    # curvilinear North Indian tower built from stacked, narrowing bands
    p = []
    for i in range(tiers):
        t0, t1 = i / tiers, (i + 1) / tiers
        w0, w1 = w * (1 - t0 ** 1.6 * 0.82), w * (1 - t1 ** 1.6 * 0.82)
        y0, y1 = base - h * t0, base - h * t1
        p.append(f'<path d="M{cx-w0/2:.1f} {y0:.1f} L{cx+w0/2:.1f} {y0:.1f} L{cx+w1/2:.1f} {y1+3:.1f} L{cx-w1/2:.1f} {y1+3:.1f}Z"/>')
    top = base - h
    p.append(f'<ellipse cx="{cx}" cy="{top-6:.1f}" rx="{w*0.13:.1f}" ry="9"/>')            # amalaka
    p.append(f'<path d="M{cx-5} {top-14:.1f} Q{cx} {top-44:.1f} {cx+5} {top-14:.1f}Z"/>')   # kalasha
    p.append(f'<path d="M{cx} {top-40:.1f} v-46" stroke="{INK}" stroke-width="3"/><path d="M{cx} {top-86:.1f} l42 12 l-42 12Z" fill="#E2703A"/>')
    return ''.join(p)

def mandapa(x, base, w, h, cols=4):
    s = f'<rect x="{x}" y="{base-h}" width="{w}" height="{h}"/>'
    s += f'<path d="M{x-14} {base-h} L{x+w+14} {base-h} L{x+w-10} {base-h-34} L{x+10} {base-h-34}Z"/>'
    gap = w / (cols + 1)
    for i in range(cols):
        cx = x + gap * (i + 0.5) + gap * 0.25
        s += f'<path d="M{cx:.1f} {base} v-{h*0.62:.1f} q{gap*0.25:.1f} -{h*0.3:.1f} {gap*0.5:.1f} 0 v{h*0.62:.1f}Z" fill="#FBE3B5" opacity=".85"/>'
    return s

def steps(cx, base, w, n=4):
    return ''.join(f'<rect x="{cx-(w/2+i*26)}" y="{base+i*13}" width="{w+i*52}" height="13"/>' for i in range(n))

def temple(style):
    b = 640
    if style in ('nagara', 'hill', 'river'):
        return (shikhara(700, b - 120, 250, 330) + shikhara(520, b - 110, 120, 150, 5) + shikhara(880, b - 110, 120, 150, 5)
                + f'<rect x="560" y="{b-130}" width="280" height="130"/>' + mandapa(330, b, 260, 130) + steps(600, b, 620))
    if style == 'dravida':
        s = ''
        for i in range(7):  # stepped pyramidal gopuram
            w = 330 - i * 38; y = b - 120 - i * 52
            s += f'<rect x="{600-w/2}" y="{y-46}" width="{w}" height="46"/><rect x="{600-w/2-8}" y="{y-52}" width="{w+16}" height="8"/>'
            for k in range(max(2, 7 - i)):
                s += f'<rect x="{600-w/2+ (k+0.5)*w/max(2,7-i) - 7:.1f}" y="{y-36}" width="14" height="24" fill="#FBE3B5" opacity=".7"/>'
        s += f'<path d="M535 {b-490} Q600 {b-560} 665 {b-490}Z"/><rect x="430" y="{b-120}" width="340" height="120"/>'
        s += f'<path d="M565 {b} v-70 q35 -40 70 0 v70Z" fill="#FBE3B5" opacity=".85"/>' + mandapa(770, b, 230, 100, 3) + steps(600, b, 700)
        return s
    if style == 'kerala':
        s = f'<path d="M330 {b-150} Q600 {b-330} 870 {b-150}Z"/><path d="M430 {b-250} Q600 {b-400} 770 {b-250}Z"/>'
        s += f'<path d="M588 {b-318} l12 -50 l12 50Z"/><rect x="390" y="{b-150}" width="420" height="150"/>'
        for i in range(5): s += f'<rect x="{420+i*84}" y="{b-125}" width="40" height="125" fill="#FBE3B5" opacity=".8"/>'
        s += ''.join(f'<rect x="{560-i*0}" y="{b-470+i*18}" width="80" height="6"/>' for i in range(0)) + steps(600, b, 560)
        s += f'<rect x="250" y="{b-260}" width="10" height="260"/>' + ''.join(f'<ellipse cx="255" cy="{b-250+i*30}" rx="{26-i*2}" ry="5"/>' for i in range(7))
        return s
    if style == 'bengal':
        s = f'<path d="M380 {b-170} Q600 {b-290} 820 {b-170} L820 {b-150} Q600 {b-270} 380 {b-150}Z"/><rect x="400" y="{b-160}" width="400" height="160"/>'
        for i in range(3): s += f'<path d="M{440+i*120} {b} v-90 q40 -50 80 0 v90Z" fill="#FBE3B5" opacity=".85"/>'
        for cx, hh in ((600, 190), (460, 110), (740, 110)):
            s += f'<rect x="{cx-45}" y="{b-250-hh*0.4:.0f}" width="90" height="{hh*0.5:.0f}"/><path d="M{cx-58} {b-250-hh*0.4:.0f} Q{cx} {b-250-hh:.0f} {cx+58} {b-250-hh*0.4:.0f}Z"/><rect x="{cx-2}" y="{b-250-hh-30:.0f}" width="4" height="40"/>'
        return s + steps(600, b, 560)
    # haveli: palace-style shrine with a tiled roof, kalashas and a flagstaff
    s = f'<rect x="330" y="{b-230}" width="540" height="230"/><path d="M310 {b-230} L890 {b-230} L850 {b-285} L350 {b-285}Z"/>'
    for i in range(6): s += f'<path d="M{365+i*82} {b-120} v-60 q22 -34 44 0 v60Z" fill="#FBE3B5" opacity=".85"/>'
    s += f'<path d="M560 {b} v-95 q40 -50 80 0 v95Z" fill="#FBE3B5" opacity=".9"/>'
    for cx in (420, 510, 600, 690, 780): s += f'<path d="M{cx-7} {b-285} Q{cx} {b-325} {cx+7} {b-285}Z"/>'
    s += f'<rect x="597" y="{b-430}" width="6" height="120"/>' + ''.join(f'<path d="M603 {b-425+i*14} l{52-i*6} 6 l-{52-i*6} 6Z" fill="#E2703A"/>' for i in range(7))
    return s + steps(600, b, 640)

def scene(slug, style):
    h = int(hashlib.md5(slug.encode()).hexdigest(), 16)
    sky1, sky2, sun = PAL[h % 4]
    sx = 250 + (h >> 4) % 700; sy = 250 + (h >> 12) % 120
    hills = ''
    for k, (col, amp, yb) in enumerate((('#E9B98A', 60, 560), ('#D99A6C', 80, 610))):
        pts = ' '.join(f'{x},{yb - amp*(0.5+0.5*math.sin((x/1200*math.pi*(2+k)) + (h>>(8*k))%7)):.0f}' for x in range(0, 1201, 60))
        hills += f'<polygon points="0,900 {pts} 1200,900" fill="{col}" opacity="{0.75 if style!="hill" else 0.95}"/>'
    if style == 'hill':
        hills += '<path d="M0 900 L0 640 Q300 420 600 600 Q900 430 1200 620 L1200 900Z" fill="#B9764E"/>'
    ground = '<rect x="0" y="690" width="1200" height="210" fill="#C98B5C"/>'
    if style == 'river':
        ground = '<rect x="0" y="690" width="1200" height="210" fill="#E8C9A0"/>' + ''.join(
            f'<path d="M{80+i*150+(h>>i)%60} {740+ (i%3)*45} h{120+(h>>(i+3))%120}" stroke="#FFF6E5" stroke-width="5" stroke-linecap="round" opacity=".8"/>' for i in range(8))
    birds = ''.join(f'<path d="M{sx+120+i*46} {sy-60-i*14} q10 -10 20 0 q10 -10 20 0" fill="none" stroke="{INK2}" stroke-width="3" stroke-linecap="round"/>' for i in range(3))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="Illustrative image of a temple">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky1}"/><stop offset="1" stop-color="{sky2}"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#FFF6E5" stop-opacity=".95"/><stop offset="1" stop-color="#FFF6E5" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="900" fill="url(#s)"/>
<circle cx="{sx}" cy="{sy}" r="230" fill="url(#g)"/><circle cx="{sx}" cy="{sy}" r="74" fill="{sun}" opacity=".9"/>
{birds}{hills}{ground}
<g fill="{INK}">{temple(style)}</g>
<rect x="0" y="690" width="1200" height="6" fill="{INK}" opacity=".25"/>
<rect x="28" y="826" width="286" height="48" rx="24" fill="#000" opacity=".5"/><text x="171" y="858" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#fff">Illustrative image</text>
</svg>'''

os.makedirs(OUT, exist_ok=True)
for slug, style in T:
    open(f'{OUT}/{slug}.svg', 'w').write(scene(slug, style))
print(len(T), 'written')
