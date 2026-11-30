# Branded "photograph awaited" cards (SVG) for temples that have no usable free photo yet.
import os, html
OUT = 'public/temples-illustrative'
T = [
 ('adhar-devi-temple-mount-abu', 'Adhar Devi Temple', 'Mount Abu, Rajasthan'),
 ('kapaleshwar-temple-nashik', 'Kapaleshwar Temple', 'Panchavati, Nashik'),
 ('karneshwar-dham', 'Karneshwar Dham', 'Karon, Jharkhand'),
 ('sri-mulavasam', 'Sri Mulavasam', 'Kerala'),
 ('shitaladevi-temple-mahim-mumbai', 'Shitaladevi Temple', 'Mahim, Mumbai'),
 ('morya-gosavi-mangalmurti-chinchwad', 'Morya Gosavi Mangalmurti Temple', 'Chinchwad, Pune'),
]
GOLD = '#E8C47A'

def card(name, place):
    size = 62 if len(name) <= 22 else 50 if len(name) <= 28 else 44
    # a single fine-line arch with a lamp flame: quiet, deliberate, not a cartoon
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="{html.escape(name)}: photograph awaited">
<defs>
<radialGradient id="bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#8E2020"/><stop offset=".55" stop-color="#5C1010"/><stop offset="1" stop-color="#330808"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD98A" stop-opacity=".35"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="900" fill="url(#bg)"/>
<circle cx="600" cy="330" r="260" fill="url(#glow)"/>
<rect x="36" y="36" width="1128" height="828" fill="none" stroke="{GOLD}" stroke-opacity=".35" stroke-width="1.5"/>
<g fill="none" stroke="{GOLD}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
<path d="M470 470 V330 C470 250 530 205 600 150 C670 205 730 250 730 330 V470"/>
<path d="M505 470 V338 C505 280 548 246 600 205 C652 246 695 280 695 338 V470" stroke-opacity=".55"/>
<path d="M440 470 H760 M420 492 H780"/>
<path d="M600 150 V118"/>
</g>
<path d="M600 300 C582 328 578 348 600 372 C622 348 618 328 600 300Z" fill="{GOLD}"/>
<path d="M572 392 H628 L618 412 H582Z" fill="{GOLD}"/>
<text x="600" y="610" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="{size}" fill="#FFF6E5">{html.escape(name)}</text>
<text x="600" y="664" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="30" fill="{GOLD}">{html.escape(place)}</text>
<path d="M540 716 H660" stroke="{GOLD}" stroke-opacity=".6" stroke-width="1.5"/>
<text x="600" y="768" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="22" letter-spacing="4" fill="#FFF6E5" fill-opacity=".75">PHOTOGRAPH AWAITED</text>
</svg>'''

os.makedirs(OUT, exist_ok=True)
for slug, name, place in T:
    open(f'{OUT}/{slug}.svg', 'w').write(card(name, place))
print(len(T), 'written')
