import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'sundal',
  name: 'Sundal',
  alsoCalled: 'Guggillu · Sundal · சுண்டல் · గుగ్గిళ్ళు',
  category: 'Savoury',
  summary: 'Boiled pulses with a light tempering. It is the evening prasad of Navaratri Golu in Tamil Nadu, and it is called Guggillu in Andhra.',
  meaning:
    'Sundal is the simplest prasad of South India, and it is for everyone. It is made from a pulse, such as chickpeas, black-eyed peas, green gram or peanuts. The pulse is soaked and boiled until just soft. Then it is tossed with a tempering of mustard, curry leaf and coconut. During Navaratri, women invite neighbours to see the golu (the steps of dolls). They send them home with a small leaf-cup of sundal, a different one every evening. The Andhra version is called guggillu. It is made on the same days, and also for Ganesh Chaturthi, Vinayaka Chavithi and Dasara. Its seasoning is slightly different. The dish is cheap, rich in protein and fully sattvic (pure food). So it is made for every deity.',
  variants: [
    {
      id: 'tamil-nadu',
      region: 'Tamil Nadu',
      culture: 'Tamil households — Navaratri Golu, Vinayaka Chaturthi, Vaikunta Ekadashi',
      title: 'Kondakadalai Sundal (and the nine-day Golu menu)',
      intro:
        'Brown chickpeas (kondakadalai) are soaked overnight and boiled until soft. Then they are tossed with a tempering of mustard, urad dal, dry red chilli, curry leaf, hing and fresh coconut. This is the best-known sundal. The nine different pulses of Navaratri are all made in the same way.',
      story:
        'Navaratri in Tamil Nadu is the season of golu. Golu is the display of dolls set on an odd number of steps in the living room. Every evening women visit one another’s homes and sing. They are given thamboolam, which is betel leaves, fruit, a small gift and a leaf cup of sundal. The dish is now tied closely to this festival. The question "what is today’s sundal?" is part of the nine-night custom.\n\nBy tradition a different pulse is made each day, so that all nine are offered in turn. Sharing the cups becomes a gentle way of sharing protein and good food during a fasting season. Chickpeas are the most common and the usual choice. But the nine days also include white chickpeas, black chickpeas, green gram, black-eyed peas, peanuts, rajma and lentils. The seasoning stays the same every day: mustard, urad dal, red chilli, curry leaf, hing and coconut. This is why a household can easily make the dish in large amounts.\n\nSundal is also made on Vinayaka Chaturthi, Vaikunta Ekadashi and Thai Pongal evenings. Many temples give it as a free prasad. It is different from Andhra’s guggillu in three ways. It has less chilli, it usually has fresh coconut, and it uses more curry leaf.',
      serves: '6–8 small leaf cups (about 1 cup dry pulses)',
      prep: '10 min (plus 8–10 hours soaking)',
      cook: '30 min',
      equipment: [
        'Pressure cooker (2–3 litre) — the usual way to cook pulses until they are soft but still whole',
        'Small kadai or tadka pan — for the tempering. In a wide pan you can toss the pulses without breaking them',
        'Colander (a bowl with holes) — to drain the pulses well, so that the sundal is dry and not watery',
        'Banana leaf cups or small bowls — to serve in the traditional way',
      ],
      ingredients: [
        {
          group: 'For the sundal',
          items: [
            '1 cup (200 g) brown or white chickpeas (kondakadalai) — soak overnight. Older chickpeas need a longer soak',
            '1 tsp salt, plus more to taste — added to the water in the pressure cooker',
            '2 tbsp coconut oil or sesame (gingelly) oil — coconut oil gives the most traditional smell. Sesame oil is the temple choice',
            '1 tsp mustard seeds — they must pop fully',
            '1 tsp urad dal — gives a nutty crunch to the tempering',
            '2 dry red chillies, broken — for gentle heat and a nice smell',
            '10–12 curry leaves — fresh, torn',
            '1/4 tsp asafoetida (hing) — optional but usual. Leave it out if you do not use it in offerings',
            '2 green chillies, slit (optional) — for a little fresh heat',
            '1/4 cup fresh grated coconut — added at the end. Its sweetness balances the spice',
            '1 tsp lemon juice (optional) — some households add it at the end for a fresh taste',
          ],
        },
      ],
      mise: [
        'Wash the chickpeas. Soak them in plenty of water for 8–10 hours or overnight, until they are about double in size.',
        'Drain the soaked chickpeas and rinse them. Then put them in the pressure cooker with 2½ cups of fresh water and the salt.',
        'Grate the coconut and tear the curry leaves. Break the dry chillies and slit the green chillies.',
        'Keep all the tempering ingredients next to the stove, in the order in which you will add them.',
      ],
      method: [
        {
          title: 'Pressure cook the soaked chickpeas',
          text: 'Put the soaked, drained chickpeas in the pressure cooker with 2½ cups of water and 1 teaspoon of salt. Cook for 4–5 whistles on medium-high heat. Then reduce the heat for 5 minutes and switch off. Let the pressure come down on its own, and then open the lid.',
          why: 'Soaking and pressure cooking makes the chickpeas soft all the way through, but they keep their shape. Salt in the water gives taste to the inside, not only to the surface.',
          cue: 'A chickpea crushes easily between your thumb and finger. But it is still whole and not mushy.',
        },
        {
          title: 'Drain and dry',
          text: 'Pour the cooked chickpeas into a colander and drain them completely. Save the cooking water for soup or dal if you like. Spread the chickpeas on a plate, or leave them in the colander for a few minutes. This lets the water on the surface dry off.',
          why: 'Sundal should be a dry, tossed dish. Extra water weakens the tempering and makes the coconut wet and soft.',
          cue: 'The chickpeas look dull, not wet. They do not drip when you lift them with a spoon.',
        },
        {
          title: 'Heat the oil and add mustard',
          text: 'Heat the oil in a wide kadai over medium heat until it is hot and shining. Add the mustard seeds and let them pop fully. This takes about 15–20 seconds. Keep a lid nearby, because the seeds may jump out of the pan.',
          why: 'Mustard seeds give out their flavour only after they have popped. Seeds that have not popped taste raw and bitter.',
          cue: 'The seeds crackle and turn grey, and the popping slows down.',
        },
        {
          title: 'Add dal, chillies and curry leaves',
          text: 'Add the urad dal and fry for 15–20 seconds until it turns light golden. Add the dry red chillies, green chillies, curry leaves and hing. Stir for 10–15 seconds more. Take care, because the curry leaves make the hot oil spatter.',
          why: 'Urad dal needs a few seconds to turn brown and crisp. Add each thing at the right moment, so that nothing burns. Curry leaves turn crisp quickly and give their smell to the oil.',
          cue: 'The urad dal turns pale gold. The curry leaves go crisp and see-through. The oil smells strongly of curry leaf.',
        },
        {
          title: 'Add the chickpeas and toss',
          text: 'Add the drained chickpeas to the kadai. Toss gently on medium heat for 2–3 minutes. The chickpeas should be coated with the tempering and hot all the way through. Taste and add salt if needed.',
          why: 'A short toss on the heat takes the flavour into the chickpeas. It also dries their surface a little. Too much stirring breaks them.',
          cue: 'The chickpeas are hot and shiny. Bits of mustard and curry leaf stick to them.',
        },
        {
          title: 'Finish with coconut',
          text: 'Turn off the heat. Stir in the grated coconut and the lemon juice (if you are using it). Toss once and cover for 2 minutes before serving. This warms the coconut through without cooking it.',
          why: 'Coconut added after the heat is off keeps its fresh sweetness and its white colour. Cooked coconut turns oily and loses its smell.',
          cue: 'You can see white shreds of coconut among the chickpeas. The sundal smells sweet and savoury.',
        },
        {
          title: 'Rest and portion for offering',
          text: 'Cover the sundal and let it rest for 5 minutes, so that the flavours settle. Before you serve anyone, keep the first portion aside for the deity in a clean bowl or banana leaf cup. Spoon the rest into leaf cups for guests. Serve warm.',
          why: 'Resting lets the coconut and tempering mix well with the chickpeas. Keeping the offering aside first follows the rule that the deity is served before the household.',
          cue: 'The sundal is warm, not steaming hot. You can fill the cups without the coconut falling out.',
        },
      ],
      offering:
        'It is offered to the Goddess each evening of Navaratri, and to Ganesha on Vinayaka Chaturthi. One portion is kept for the deity. The rest is shared as prasad with guests and neighbours.',
      ritual: [
        'Cook the sundal in the afternoon after a bath, in a clean kitchen. Use fresh oil and do not taste it.',
        'Place a small portion in a clean bowl or on a banana leaf in front of the golu or the deity. Keep a tulsi leaf or a flower with it, and sprinkle water around it.',
        'Light the lamp and show incense. Recite the evening prayer or lalita sahasranamam, and offer the sundal as naivedyam.',
        'When guests arrive, give them the thamboolam of betel leaves, areca nut, fruit and a leaf cup of sundal.',
        'Share the rest with the family. The first cup goes to the youngest girl or to the visiting guest.',
      ],
      serving:
        'Serve it warm in banana leaf cups or small steel bowls. It is a snack for the evening, with a cup of filter coffee. People eat sundal with the hand, without a spoon or fork. For Golu, serve one different pulse each evening to guests as thamboolam.',
      storage:
        'It is best eaten on the same day. You can keep it in the fridge for 1 day in an airtight container. Heat it again in a pan with a few drops of oil, and then add fresh coconut. Do not offer reheated sundal to the deity.',
      troubleshooting: [
        {
          problem: 'The chickpeas are hard after cooking',
          fix: 'They were old or not soaked enough. Soak for at least 8 hours, and cook for 2 whistles more with the same water. With very old chickpeas, it can help to add the salt after cooking, not before.',
        },
        {
          problem: 'The sundal is mushy',
          fix: 'It was cooked too long. Reduce the whistles to 3–4. Let the pressure come down on its own and do not open the lid early. Toss gently.',
        },
        {
          problem: 'It is watery',
          fix: 'The chickpeas were not drained. Drain them well, and toss the sundal on medium heat for 2 minutes to dry it.',
        },
        {
          problem: 'It tastes bland',
          fix: 'Add only a little salt to the cooking water, and correct the salt at the end. Add more curry leaf and coconut, and a few drops of lemon.',
        },
      ],
      variations: [
        'Nine-day Golu plan, with the same tempering every day: Day 1 white chickpeas — soak 8 hours, pressure cook 4 whistles. Day 2 black-eyed peas (karamani) — soak 4 hours, 3 whistles. Day 3 green gram (pachai payaru) — soak 6 hours, 2 whistles, keep whole. Day 4 peanuts (verkadalai) — boil in shell or shelled for 15 minutes with salt, no soak needed. Day 5 black chickpeas (kala chana) — soak overnight, 5 whistles. Day 6 rajma — soak overnight, 6 whistles, a little more salt. Day 7 whole masoor or kollu (horse gram) — soak 6 hours, 4 whistles, finish with pepper in place of green chilli. Day 8 green peas (pattani) — soak overnight, 3 whistles. Day 9 sweet sundal — boil the chana dal or moong 3 whistles, drain, and toss with jaggery syrup, coconut and cardamom, as a sweet end to the nine days.',
        'Add a pinch of sambar powder or a teaspoon of freshly ground pepper for a different taste.',
        'In summer, use raw mango pieces (maangai) for a sweet and sour taste. Add the raw mango bits along with the coconut.',
        'Temple style: use sesame oil, and leave out the green chilli and hing. Use only salt, mustard and curry leaf.',
        'Some families make sweet sundal (made with a little jaggery) for Pongal.',
        'For Jain households or homes that do not use hing, leave out the asafoetida and add a pinch of crushed pepper.',
      ],
      tips: [
        'Soak the pulses overnight. They cook faster and turn evenly soft.',
        'Add salt in two steps. Add a little to the cooking water, and add more with the tempering.',
        'Add the coconut after the heat is off for the freshest taste.',
        'Cook a small batch every day. Sundal tastes best when it is fresh and warm.',
      ],
      differs: 'Light tempering with fresh coconut. A new pulse each Navaratri evening.',
      seeAlso: [
        { dish: 'sundal', variant: 'andhra-guggillu', label: 'Guggillu — the Andhra version' },
      ],
    },
    {
      id: 'andhra-guggillu',
      region: 'Andhra Pradesh & Telangana',
      culture: 'Telugu households — Dasara, Vinayaka Chavithi, Sankranti',
      title: 'Guggillu',
      intro:
        'Boiled Bengal gram (senagalu) is tossed with a stronger tempering of mustard, cumin, green chillies, ginger and curry leaves. A little grated coconut or dry coconut is added. Guggillu is spicier than Tamil sundal and has more ginger.',
      story:
        'In Andhra and Telangana, guggillu is made for almost every festival. During Dasara or Navaratri it is the evening prasad of each day. It is offered to the Goddess and given to the children and neighbours who visit. It is also the usual dish for Vinayaka Chavithi, when Ganesha is offered a spread of 21 items. Temples make it for Hanuman Jayanti and Sri Rama Navami.\n\nThe base is like Tamil sundal: a boiled pulse and a quick tempering. But Telugu cooking uses more green chilli, ginger and cumin. Many households also add a little finely chopped raw mango in summer, or a squeeze of lemon. They use groundnut (peanut) oil or ghee, not coconut oil. Grated fresh coconut is common, but it matters less than in Tamil Nadu.\n\nBy tradition, temple and festival food in Andhra is made without onion and garlic. So the heat and smell of guggillu come from green chilli, ginger, cumin and curry leaf. This is why a lot of ginger is used. It is also a favourite street snack at Hyderabad’s evening gatherings during Dasara.',
      serves: '6–8 small cups (about 1 cup dry pulses)',
      prep: '10 min (plus 8–10 hours soaking)',
      cook: '30 min',
      equipment: [
        'Pressure cooker (2–3 litre) — for chickpeas that are soft but whole',
        'Heavy kadai — wide enough to toss the pulses without breaking them',
        'Colander (a bowl with holes) — to drain the cooked pulses completely',
        'Small mortar — to crush the ginger and green chillies into a fresh paste (optional)',
      ],
      ingredients: [
        {
          group: 'For the guggillu',
          items: [
            '1 cup (200 g) Bengal gram (senagalu), brown chickpeas — soak overnight. The small brown kind is traditional in Andhra',
            '1 tsp salt, plus more to taste — added to the cooking water',
            '2 tbsp groundnut oil or ghee — the usual Telugu choice. Use ghee for temple offerings',
            '1 tsp mustard seeds — to pop in the oil',
            '1 tsp cumin seeds — the taste of cumin is stronger here than in Tamil sundal',
            '1 tsp urad dal and 1 tsp chana dal — for crunch in the tempering',
            '2 dry red chillies, broken — for a nice smell and mild heat',
            '2–3 green chillies, chopped — more fresh heat than the Tamil version',
            '1 tbsp finely chopped ginger — the special taste of guggillu',
            '10–12 curry leaves — fresh',
            'A pinch of hing — optional. Leave it out if you do not use it in offerings',
            '3 tbsp fresh grated coconut or dry coconut shavings — adds sweetness and a little bite',
            '1 tsp lemon juice — makes the taste fresh and sharp at the end',
          ],
        },
      ],
      mise: [
        'Wash the Bengal gram. Soak it in plenty of water for 8–10 hours, until it swells to double its size.',
        'Drain it and rinse it. Cook it in a pressure cooker with 2½ cups of fresh water and the salt.',
        'Chop the green chillies and ginger finely and tear the curry leaves. Break the dry chillies.',
        'Grate the coconut and measure the lemon juice. Keep everything ready near the stove.',
      ],
      method: [
        {
          title: 'Cook the soaked gram',
          text: 'Pressure cook the soaked Bengal gram with 2½ cups of water and 1 teaspoon of salt for 4–5 whistles. Reduce the heat and cook for 5 minutes more. Then switch off and let the pressure come down on its own.',
          why: 'Soaking and then pressure cooking gives soft pulses that still keep their shape. Salt in the cooking water gives taste from the inside.',
          cue: 'A grain mashes easily between the fingers and has a soft centre. But it is still whole.',
        },
        {
          title: 'Drain thoroughly',
          text: 'Drain the cooked gram in a colander. Let it stand for 5 minutes, so that the steam escapes and the surface dries. Keep the cooking water for rasam or dal if you wish, because it has a lot of flavour.',
          why: 'Guggillu is a dry dish. Extra water turns the tempering into a watery mess and makes the coconut wet and soft.',
          cue: 'The grains look dull, not shiny. No water drips from the colander.',
        },
        {
          title: 'Pop the mustard and cumin',
          text: 'Heat the oil or ghee in a wide kadai over medium heat until it is hot and shining. Add the mustard seeds and let them pop fully. Then add the cumin. Let it sizzle for about 10 seconds, until it smells nice and is a shade darker.',
          why: 'Mustard and cumin each need hot fat to give out their oils. The mustard must pop before the rest goes in.',
          cue: 'The mustard crackles and goes grey. The cumin turns slightly darker and smells roasted.',
        },
        {
          title: 'Add the dals and chillies',
          text: 'Add the urad dal and chana dal and fry for 20 seconds until light golden. Add the dry red chillies, green chillies, ginger, curry leaves and hing. Stir for 30 seconds, until the ginger smells cooked.',
          why: 'The dals give the crunch in the tempering. They must turn brown without burning. Ginger needs a short fry to lose its raw, sharp taste.',
          cue: 'The dals are pale gold and the curry leaves are crisp. The ginger smells warm, not sharp.',
        },
        {
          title: 'Toss in the gram',
          text: 'Add the drained Bengal gram. Toss gently on medium heat for 3–4 minutes. The tempering should coat every grain, and the water on the surface should dry. Fold the gram over and do not stir it. Taste it and correct the salt.',
          why: 'A short toss on the heat takes the flavour into the pulses. Hard stirring breaks the gram, so fold it and do not stir.',
          cue: 'The gram is hot and shiny, with small bits of ginger and curry leaf all over it.',
        },
        {
          title: 'Finish with coconut and lemon',
          text: 'Switch off the heat. Add the coconut and the lemon juice. Toss once gently, so that the shreds spread evenly through the gram. Cover for 2 minutes. This warms the coconut through without cooking it. Taste for salt before serving.',
          why: 'Coconut and lemon stay fresh when you add them after the heat is off. Lemon cooked in the pan turns bitter and makes the colour dull.',
          cue: 'You can see white shreds of coconut. A fresh smell of lemon rises over the spices.',
        },
        {
          title: 'Rest and portion for offering',
          text: 'Cover the guggillu and let it rest for 5 minutes, so that the flavours settle. Keep the first portion aside for the deity in a clean bowl or on a banana leaf. Then spoon the rest into leaf cups for children and neighbours. Serve warm.',
          why: 'Resting lets the ginger, chilli and coconut mix well with the gram. Offering first follows the custom that the deity is served before the household.',
          cue: 'The guggillu is warm, not steaming. It stays together in a spoon and the coconut does not fall away.',
        },
      ],
      offering:
        'It is offered to the Goddess on each evening of Dasara, and to Ganesha on Vinayaka Chavithi. It is also offered at Rama Navami and Hanuman Jayanti. Then it is given to children and neighbours.',
      ritual: [
        'Cook the guggillu after a bath, in a clean kitchen with fresh oil or ghee. Do not taste it before the offering.',
        'Place a portion on a banana leaf or in a small clean bowl before the deity. Keep a flower with it and sprinkle a little water around it.',
        'Light the lamp and incense and say the naivedyam prayer. Ring a small bell while the offering stands for a few minutes.',
        'Give the first portion to children and visiting neighbours in leaf cups. This is the custom during Dasara evenings.',
        'The rest is shared with the family as prasad.',
      ],
      serving:
        'Serve it warm in leaf cups or small bowls as an evening prasad snack. On Vinayaka Chavithi, it is one of the 21 offerings, along with kudumulu and undrallu. A drop of lemon at serving time makes the taste fresh and sharp.',
      storage:
        'It is best eaten on the day it is made. You can keep it in the fridge for 1 day in an airtight container. Heat it again in a pan with a few drops of oil, and then add fresh coconut and lemon. Offer only fresh guggillu to the deity.',
      troubleshooting: [
        {
          problem: 'The gram stays hard',
          fix: 'The pulses are old or the soak was short. Soak for a full 8–10 hours and give 2 more whistles. Do not add more salt before they are soft.',
        },
        {
          problem: 'It tastes too raw or sharp',
          fix: 'The ginger and chilli were not fried long enough. Fry them for 30 seconds in the tempering before you add the gram. Toss for a few minutes after that.',
        },
        {
          problem: 'It is soggy',
          fix: 'Drain completely and toss on medium heat for a few minutes to dry. Do not add the lemon until the end.',
        },
        {
          problem: 'It turned out too spicy',
          fix: 'Add more grated coconut and a pinch of sugar or jaggery to balance the heat. Use less green chilli next time.',
        },
      ],
      variations: [
        'Add finely chopped raw mango in summer. This gives a sour, fresh version that children like.',
        'Use boiled peanuts, black-eyed peas (alasandalu) or green gram (pesalu) in place of the Bengal gram.',
        'Temple style: use ghee, and leave out the hing and green chilli. Let ginger, cumin and pepper give the taste.',
        'Some households add a pinch of sambar or pepper powder and a teaspoon of grated jaggery.',
        'For fasting days, choose a prasad made with fruit or sabudana instead. Guggillu contains pulses.',
      ],
      tips: [
        'Chop the ginger finely. It is the special flavour of this version.',
        'Toss gently so that the gram does not break.',
        'Add coconut and lemon at the very end for freshness.',
        'Cook it fresh. Guggillu is best within a few hours.',
      ],
      differs: 'Strong taste of ginger, with more chilli and cumin. Groundnut oil or ghee. Sometimes raw mango.',
      seeAlso: [
        { dish: 'sundal', variant: 'tamil-nadu', label: 'Kondakadalai Sundal — the Tamil version' },
      ],
    },
  ],
}

export default recipe
