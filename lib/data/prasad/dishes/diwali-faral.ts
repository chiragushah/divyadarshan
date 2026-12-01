import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'diwali-faral',
  name: 'Diwali Faral',
  alsoCalled: 'Faraal · Chivda, Ladoo & Chakli · दिवाळी फराळ',
  category: 'Sweet',
  summary: 'Maharashtra’s Diwali plate: chivda, besan ladoo and chakli (with karanji).',
  meaning:
    'The Maharashtrian Diwali morning begins with an oil bath (abhyanga snan). Then comes faral, the family snack plate. It has sweet and salty items, some fried and some roasted. A small portion is offered to the deity first. The rest is shared with family, neighbours and the first guests of the day. Faral is made over several days before Diwali. Often the women of the house make it together. Karanji is also part of the faral. See the Gujiya page for the Maharashtra version.',
  variants: [
    {
      id: 'maharashtra',
      region: 'Maharashtra',
      culture: 'Marathi households — Narak Chaturdashi, Lakshmi Puja',
      title: 'Chivda, Besan Ladoo and Bhajani Chakli',
      intro:
        'These are three main items of the faral that you can make in one day. They are crisp poha chivda, besan ladoo rich with ghee, and spiral chakli made with bhajani flour (a flour of many grains). Each one is a separate recipe below. They are given in the order that suits one kitchen. Make the ladoo first so that it can rest. Make the chivda next. Make the chakli last, because frying needs your full attention.',
      story:
        'Faral simply means “a light meal that is permitted on a fasting or festival morning”. In Maharashtra the word now means the Diwali snack plate. The tradition belongs to Narak Chaturdashi, the day before Lakshmi Puja. On this day the household wakes before sunrise and lights lamps. Everyone rubs the body with sweet-smelling oil and ubtan, and takes a bath. The faral is served only after this bath and a small puja. It is given with hot tea to the family and to anyone who visits.\n\nA proper plate has both sweet and salty items. On one side are besan ladoo, rava ladoo, karanji and anarsa. On the other side are chivda, chakli, shankarpali, sev and shev. Each family has its own special item, and its own recipes passed down from the grandmothers. Take the bhajani flour for chakli. Each home roasts the grains for it in different amounts. So people know a family’s chakli by its taste.\n\nMaking faral is shared work. One person roasts, another kneads, and another presses the chakli. Children are allowed to pack the tins. People believe it is auspicious (lucky) to give a plate of faral to neighbours. In this way the sweetness and the festival spread through the whole lane. The recipes below give the three best-known items. They also give the details of method that decide if they turn out well.',
      serves: '10–12 people',
      prep: '1 hr',
      cook: '1.5 hrs',
      equipment: [
        'Wide heavy kadai — roasting and frying both need even heat, and room to stir without spilling',
        'Chakli press (sorya) with a star-shaped plate — the star plate makes the well-known spiral with ridges',
        'Greased plate or butter paper — to press the chakli on before you slide them into the oil',
        'Slotted spoon and kitchen tissue — to lift the fried chakli and drain the extra oil',
        'Large mixing bowl and a flat steel plate — to cool the chivda and the roasted besan',
        'Airtight steel tins — faral is stored in tins. Plastic can hold smells and make the chivda soft',
      ],
      ingredients: [
        {
          group: 'Poha chivda',
          items: [
            '4 cups thin (patla) poha — choose the very thin, see-through kind. Thick poha turns hard and not crisp',
            '1/3 cup peanuts — raw, with the skin on. They fry to a deep golden colour in oil',
            '1/4 cup roasted chana dal (daliya) — it is already roasted, so it needs only a short time in the oil',
            '2 tbsp dried coconut slices — thin chips, not powder. They turn brown quickly, so add them late',
            '1/4 cup oil — groundnut oil or any oil without a strong taste. Enough to coat the chivda without making it oily',
            '1 tsp mustard seeds — they pop in hot oil and flavour the tempering',
            '10 curry leaves — dry them with a cloth first, so that they turn crisp without spluttering',
            '2 green chillies, slit — gives a gentle heat. Take out the seeds for a milder chivda',
            '1/2 tsp turmeric — gives the poha an even golden colour',
            '1 tsp sugar, salt, a pinch of hing — sugar balances the salt and the heat. Hing helps the stomach digest the fried snack',
          ],
        },
        {
          group: 'Besan ladoo',
          items: [
            '2 cups coarse besan (ladoo besan) — the coarse grind gives a grainy ladoo that melts in the mouth. Fine besan makes a paste',
            '3/4 cup ghee — pure and melted. It gives the ladoo its flavour and holds it together',
            '3/4 cup powdered sugar — sift it so that there are no lumps. Icing sugar without starch is best',
            '1/2 tsp cardamom — freshly crushed seeds smell the best',
            '2 tbsp chopped almonds/cashews — optional. Toast them lightly in a little ghee for crunch',
          ],
        },
        {
          group: 'Bhajani chakli',
          items: [
            '2 cups bhajani flour (roasted multi-grain: jowar, rice, chana dal, urad, wheat) — the roasted flour gives chakli its nutty flavour. It is sold ready-made in Maharashtra',
            '1.5 tbsp white sesame — gives crunch and flavour. Wash and dry it first if it is dusty',
            '1 tsp cumin — whole seeds, crushed lightly between the palms to bring out their smell',
            '1 tsp red chilli powder, 1/2 tsp turmeric, hing — the usual spices. Use more or less chilli to your taste',
            '3 tbsp hot oil — the hot oil in the dough (called mohan) makes the chakli crisp and crumbly, not chewy',
            'Salt, water to knead — use warm water, so that the flour comes together into a soft, stretchy dough',
            'Oil for frying — enough to be about 3 cm deep in the kadai. Groundnut oil is traditional',
          ],
        },
      ],
      mise: [
        'Sift the besan through a coarse sieve (one with big holes) and the powdered sugar through a fine one. Then no lumps go into the ladoo.',
        'Dry the poha in the sun or in a warm pan. If it is even a little soft, the chivda will be chewy and not crisp.',
        'Slit the chillies, dry the curry leaves and slice the coconut. Measure all the chivda ingredients into small bowls before you heat the oil.',
        'Grease the barrel of the chakli press and the star plate. Also grease a plate or two, or some butter paper. Keep a tray lined with tissue beside the stove.',
        'Place the kadai for frying on a steady burner with 3 cm oil. But do not heat it until the dough is ready.',
      ],
      method: [
        {
          title: 'Roast the besan for the ladoo',
          text:
            'Warm the ghee in a heavy kadai on the lowest heat. Add the coarse besan and stir all the time with a flat spoon for 15–20 minutes. The besan will first form a damp paste. Then it will become loose, golden-brown and nice-smelling, and it will flow freely. Do not raise the heat to hurry it.',
          why: 'Raw besan has a bitter taste, like raw beans. Slow roasting cooks out that raw taste and makes the flour nutty and sweet. High heat browns the outside while the inside stays raw.',
          cue: 'The mixture becomes loose and smells strongly of roasted gram. It turns a deep golden colour, and the ghee starts to separate at the edges.',
        },
        {
          title: 'Cool and shape the ladoo',
          text:
            'Take the kadai off the heat and let the besan cool for 10 minutes. Stir it now and then. Add the sifted sugar, cardamom and nuts, and mix well with your hand. Press a small handful together. If it holds, shape it into ladoos the size of a lime. Press firmly while the mixture is still warm.',
          why: 'Sugar added to very hot besan melts and makes the ladoo heavy and sticky. In warm besan the sugar stays grainy and joins with the ghee.',
          cue: 'A pinch pressed in your fist keeps its shape. If it crumbles, add 1 tablespoon of warm ghee and try again.',
        },
        {
          title: 'Crisp the poha',
          text:
            'Roast the poha in a wide dry kadai on low heat, in small batches, for 8–10 minutes. Stir all the time with a spoon. When a batch turns crisp and breaks easily, take it out on a large plate. Do not let it change colour.',
          why: 'Poha takes in moisture from the air. Roasting dries it fully. Then it stays crunchy in the finished chivda for weeks.',
          cue: 'A piece snaps cleanly when you press it between your fingers. The poha feels light and makes a rustling sound as you stir.',
        },
        {
          title: 'Temper and fry the add-ins',
          text:
            'Heat the oil in the same kadai on medium. Add the mustard seeds and let them pop. Then add the curry leaves and green chillies. Add the peanuts and fry for 2 minutes. Then add the chana dal and the coconut slices and fry for 30 seconds. Lower the heat before the coconut turns brown.',
          why: 'Peanuts need the longest time and coconut the shortest, so they go in that order. Burnt coconut turns bitter and spoils the whole batch.',
          cue: 'The peanuts turn pale golden and crackle. The curry leaves become see-through and crisp. The coconut just starts to change colour.',
        },
        {
          title: 'Season and fold in the poha',
          text:
            'Turn the heat down to the lowest. Add the turmeric, sugar, salt and hing and stir for 5 seconds only. At once add the roasted poha and mix gently for 2–3 minutes, until every flake is coloured and coated. Take the chivda off the heat and spread it on a large plate to cool.',
          why: 'Turmeric and hing burn within seconds in hot oil. Mixing the poha in quickly spreads the spices evenly and does not break the delicate flakes.',
          cue: 'The chivda is evenly yellow with no white patches. The flakes are still whole and crisp.',
        },
        {
          title: 'Make the bhajani chakli dough',
          text:
            'In a large bowl, mix the bhajani flour with the sesame, cumin, chilli powder, turmeric, hing and salt. Heat 3 tablespoons of oil until very hot and pour it over the flour. Mix with a spoon. Then knead with warm water for about 5 minutes, into a smooth, soft dough. Cover the dough with a damp cloth for 10 minutes.',
          why: 'The hot oil coats the flour and makes the chakli crumbly and crisp. Resting lets the roasted flour take in water fully. Then the dough becomes stretchy and does not crack when pressed.',
          cue: 'The dough is soft like a ripe lime. It holds together and does not stick to your palm. A small ball pressed flat does not crack at the edges.',
        },
        {
          title: 'Press the chakli',
          text:
            'Grease the barrel of the press and fill it with some of the dough. Press out any air pockets. Fit the star plate. On a greased plate or butter paper, press out a spiral of 3–4 coils. Start from the centre and turn outward with a steady hand. Pinch the end to seal it.',
          why: 'Air pockets in the barrel break the ribbon of dough as you press, and the chakli come out uneven. A sealed end stops the coil from opening in the hot oil.',
          cue: 'The ribbon of dough is unbroken and has ridges. The coils touch each other lightly, and the spiral holds together when you lift it.',
        },
        {
          title: 'Fry the chakli',
          text:
            'Heat the frying oil to medium. To test it, drop in a pinch of dough. It should rise slowly in a few seconds. Slide in 3–4 chakli and fry for 4–5 minutes, turning once, until the bubbles around them become few. Lift them out with a slotted spoon and drain on tissue. Cool them fully before storing.',
          why: 'If the oil is too hot, the surface browns while the centre stays raw and soft. If the oil is too cool, the chakli turn oily. When the bubbles become few, the moisture has left the dough.',
          cue: 'The chakli is golden and stiff. It makes a clear snapping sound when broken, and has no soft raw centre.',
        },
        {
          title: 'Cool, offer and store',
          text:
            'Spread everything on separate plates and cool for at least an hour, until no warmth is left. Take a small portion of each item to the puja and offer it to the deity. Then pack the rest in dry airtight tins. Put a sheet of kitchen paper at the bottom of the chivda and chakli tins.',
          why: 'If you pack faral warm, steam is trapped inside. The steam makes chivda and chakli soft within a day.',
          cue: 'The chakli is cool and hard. The chivda has no warmth left, and the ladoo has set firm.',
        },
      ],
      offering: 'It is offered at Lakshmi Puja. It is shared on the morning of Narak Chaturdashi with a cup of tea.',
      ritual: [
        'Wake before sunrise on Narak Chaturdashi. Light a row of lamps at the doorstep and in the prayer room, and draw a rangoli at the entrance.',
        'Perform the abhyanga snan. Massage the body with warm oil and rub in ubtan (gram flour, turmeric and herbs). Then bathe, and put on new or clean clothes.',
        'Take a small portion of each faral item: a ladoo, a spoon of chivda and a chakli. Arrange them on a plate or banana leaf in front of the family deity, with lamps and incense.',
        'Offer it with a short prayer, and sprinkle a few drops of water around the plate. After the aarti, give the first portion to the eldest member of the household.',
        'Serve the faral to the family with hot tea. Send plates to neighbours and relatives. Keep a share ready for guests who visit through the Diwali days.',
      ],
      serving:
        'Serve a mixed plate with one ladoo, a heap of chivda and two or three chakli, along with hot masala tea. At lunchtime you can top the chivda with chopped onion, coriander and lemon. But the offering portion is kept plain.',
      storage:
        'Store chivda and chakli in airtight steel tins for 3–4 weeks, away from damp. Besan ladoo keeps well for 2–3 weeks at room temperature. If chivda or chakli turns soft in humid weather, warm it in a low oven for 5–8 minutes and cool it again.',
      troubleshooting: [
        {
          problem: 'The chakli breaks while pressing or does not hold its spiral.',
          fix: 'The dough is too stiff or too dry. Knead in warm water or oil, a teaspoon at a time, until it is soft. Rest it again for 10 minutes.',
        },
        {
          problem: 'The chakli takes in too much oil and turns soggy.',
          fix: 'The oil was not hot enough, or the dough was too wet. Test the heat of the oil with a pinch of dough. Add a spoon of flour to a wet dough.',
        },
        {
          problem: 'The chakli opens up or bursts in the oil.',
          fix: 'The ends were not sealed, or the dough had air pockets. Pinch the ends firmly, and press out all the air when you fill the barrel.',
        },
        {
          problem: 'The besan ladoo tastes raw or crumbles when shaped.',
          fix: 'The besan was not roasted enough, or it was too dry. Next time roast it longer on a gentle flame. Mix in 1–2 tablespoons of warm ghee to hold it together.',
        },
        {
          problem: 'The chivda is chewy and not crisp.',
          fix: 'The poha was not fully dried, or the chivda was packed warm. Roast it again on a dry pan for 5 minutes. Cool it fully and store it in a dry tin.',
        },
      ],
      variations: [
        'Add 2 tablespoons of roasted cashews and a few raisins to the chivda. This gives the sweet-salty taste of the “Pune chivda”.',
        'You can add rava ladoo to the plate. Roast rava in ghee and mix it with sugar syrup, coconut and cardamom. Shape it while warm.',
        'For a milder chakli, use only 1/2 teaspoon of chilli powder. Leave out the hing in households that avoid it.',
        'Jain and sattvic households make the chivda without hing, and the chakli without garlic or onion. This recipe already has no garlic or onion.',
        'Karanji is the stuffed half-moon sweet of the Diwali plate. It is made separately. See the Gujiya page for the Maharashtra karanji.',
      ],
      tips: [
        'Roast the besan slowly. Besan roasted in a hurry tastes raw.',
        'Chakli dough must be soft but not sticky. If it is too stiff, the chakli breaks.',
        'Keep the oil at a steady medium heat. Fry in small batches for an even colour.',
        'Cool everything fully before storing. Trapped steam is the main enemy of crisp faral.',
      ],
    },
  ],
}

export default recipe
