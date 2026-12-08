import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'ven-pongal',
  name: 'Ven Pongal',
  alsoCalled: 'Khara Pongal · Huggi · வெண் பொங்கல்',
  category: 'Rice & Grain',
  summary: 'Ghee rice and dal cooked soft with pepper. South Indian temples serve it every morning.',
  meaning:
    'Ven (white) pongal is the salty twin of sweet pongal. It is one of the most eaten temple prasadams of the South. Rice and split moong dal are cooked together until soft and creamy. Then a tempering in ghee goes on top, with black pepper, cumin, ginger, curry leaves and cashews. It is the morning offering at countless Tamil Perumal and Murugan shrines. It is the popular prasadam at Vaikuntha Ekadashi. At home it is a breakfast, served with sambar and coconut chutney. Tamil temples keep it plain and peppery, with plenty of ghee. Karnataka’s khara pongal, or huggi, adds a little coconut and green chilli. It is also cooked a little drier. The dish is mild and sattvic (pure and simple). It is easy to digest and uses no onion or garlic.',
  variants: [
    {
      id: 'tamil-nadu-temple',
      region: 'Tamil Nadu',
      culture: 'Tamil temples and households',
      title: 'Temple Ven Pongal',
      intro:
        'Rice and moong dal are cooked until fully soft. Ghee, pepper, cumin, ginger, curry leaves and cashews go in at the end. It is served hot with sambar and coconut chutney. It should be creamy and soft enough to eat with a spoon, almost like a thick porridge.',
      story:
        'When people hear "Tamil temple prasadam", most think of puliyodarai first. Ven pongal comes next. Early in the morning, the first abhishekam (holy bath of the deity) is done. Then the temple kitchen offers hot ven pongal to the deity in large amounts. After that it is served to devotees in donnai (leaf cups) or on banana leaves. At many Perumal temples it is cooked in huge bronze vessels. Cooks stir it with wooden paddles and finish it with ladles of fresh ghee.\n\nThe name is simple. Pongal means "to boil over" or "to overflow". Ven means white. This name separates it from sakkarai (sweet) pongal. In fact, good ven pongal is pale yellow from the ghee and split moong dal. The spices are kept simple on purpose. They are whole black peppercorns, cumin seeds, fresh ginger and curry leaves, with cashews fried in ghee. The strict temple version has no chillies. All the heat comes from pepper.\n\nPeople eat it on Vaikuntha Ekadashi and on Pongal festival morning, next to sakkarai pongal. It is eaten on Margazhi mornings and at almost every festival. Karnataka’s khara pongal has coconut, but this one has none. This one is also softer and creamier. The khichdi of the North is similar. But ven pongal has much more ghee and much milder spices.',
      serves: '4 servings',
      prep: '10 min',
      cook: '30 min',
      equipment: [
        'Pressure cooker (3-litre) — cooks the rice and dal quickly until soft enough to mash. A heavy pot also works but takes more time',
        'Small tadka pan or ladle — for the ghee tempering. Keep it small, so the ghee is deep enough to fry the pepper and cumin',
        'Wooden masher or the back of a ladle — to mash the cooked rice and dal lightly until creamy',
        'Heavy pot (optional) — if you cook without a pressure cooker, a pot with a thick base stops sticking',
      ],
      ingredients: [
        {
          items: [
            '1/2 cup (100 g) raw rice — short-grain raw rice such as sona masuri or ponni. It breaks down and becomes creamy in the right way',
            '1/4 cup (50 g) split yellow moong dal — dry roast it for 2 minutes first. It then smells nutty and cooks better',
            '3–4 cups (720–960 ml) water — about 1:4 to 1:5 grain to water in total, for the soft, porridge-like temple texture',
            '3 tbsp ghee — use pure cow ghee. It gives the main taste, and oil cannot take its place',
            '1 tsp black peppercorns, coarsely crushed — crush just before you use them. Ready-ground pepper has little taste',
            '1 tsp cumin seeds — they must sizzle and turn light brown in the ghee',
            '1 inch fresh ginger, finely chopped — makes it taste fresh. Chop it small so it is not chewy',
            '10 curry leaves — fresh and with no water on them. They turn crisp in the ghee',
            '8 cashews, broken in halves — fried golden for a sweet crunch',
            'A pinch of hing (asafoetida) — optional. Many temple and Brahmin kitchens leave it out, so leave it out if that is your custom',
            'Salt to taste — about 1 tsp. Add it before pressure cooking so the salt spreads evenly',
          ],
        },
      ],
      mise: [
        'Wash the rice and dal together in 2–3 changes of water, until the water is nearly clear. Drain well.',
        'Crush the peppercorns coarsely in a mortar and chop the ginger fine. Keep the curry leaves and cashews ready in a small bowl.',
        'Dry roast the moong dal in a pan for 2 minutes on low heat, until it just starts to smell nice. Then cool it and wash it with the rice.',
        'Warm the water a little, so the cooker comes to pressure sooner. Keep an extra cup of hot water on the side to adjust the thickness.',
      ],
      method: [
        {
          title: 'Roast the dal',
          text: 'Put the moong dal in a dry pan over low heat. Stir all the time for about 2 minutes, until it smells nutty and turns the lightest shade of gold. Do not let it turn brown. Move it to a plate and let it cool a little.',
          why: 'Roasting dries the dal and adds a gentle, toasted taste. This makes the pongal taste richer. Dal that is not roasted can taste a little raw and beany. Brown dal tastes bitter.',
          cue: 'The dal smells like roasted nuts and is a very light golden colour. It does not turn dark.',
        },
        {
          title: 'Wash and combine',
          text: 'Put the rice and the roasted dal in a bowl. Wash them together in 2–3 changes of water, rubbing gently, until the water is nearly clear. Drain them. Put them in the pressure cooker with 3 1/2 cups of water and the salt.',
          why: 'Washing removes the starch on the outside, so the grains do not turn sticky like glue. Salt added before cooking spreads evenly through the grains. This is hard to fix later.',
          cue: 'The washing water changes from milky to a little cloudy, and then to nearly clear.',
        },
        {
          title: 'Pressure-cook until very soft',
          text: 'Close the lid and cook on medium-high heat for 4 whistles. Then turn the heat to the lowest for 5 minutes, and switch off. Let the pressure go down on its own. This takes 10–15 minutes. Open the lid carefully.',
          why: 'Pongal must be much softer than normal rice. When the pressure goes down on its own, the grains keep taking in steam and become creamy. If you release the pressure quickly, a few grains may stay firm.',
          cue: 'Press a grain between your fingers. It squashes fully, and the mixture looks like a thick porridge.',
        },
        {
          title: 'Mash lightly',
          text: 'Use the back of a ladle or a wooden masher. Press and stir the hot rice and dal for about a minute. Stop when they come together into a creamy mass, with some grains still showing. If it feels too thick, add 1/2 cup of hot water.',
          why: 'Mashing lets out the starch. This gives pongal its well-known creamy texture that holds together. Too much mashing makes it heavy and sticky like glue.',
          cue: 'The pongal falls slowly from the ladle in a thick, soft ribbon. It holds a small peak.',
        },
        {
          title: 'Fry the cashews in ghee',
          text: 'Heat 3 tablespoons of ghee in a small tadka pan on medium heat for 30 seconds. Add the cashews. Fry them for about a minute, stirring, until they turn light golden brown. Lift them out onto a plate and leave the ghee in the pan.',
          why: 'Once cashews turn gold, they burn within seconds. Frying them first lets them cook gently in the ghee. Take them out so they stay crunchy and do not soak up the porridge.',
          cue: 'The cashews turn golden at the edges and smell sweet and buttery. The ghee bubbles lightly.',
        },
        {
          title: 'Temper with pepper, cumin and ginger',
          text: 'Lower the heat to medium-low. Add the crushed pepper and cumin to the same ghee. Fry for 20–30 seconds, until the cumin sizzles and turns a little brown. Add the ginger, curry leaves and hing (if using). Fry for 20 seconds more.',
          why: 'Pepper and cumin must open up in hot ghee to let out their oils. If the ghee is too hot, they burn and taste bitter. If it is not hot enough, they stay raw and the pongal tastes flat.',
          cue: 'The cumin turns a shade darker and the ghee smells of pepper. The curry leaves are crisp and see-through.',
        },
        {
          title: 'Pour the tempering over the pongal',
          text: 'Pour the hot ghee and all the spices over the mashed pongal in the pot. Then add the fried cashews. Stir well for about a minute, so everything is mixed evenly. Cover and let it rest for 5 minutes.',
          why: 'The hot ghee coats the grains, so they stay moist and shiny. It also carries the smell of pepper through the whole pot. Stirring evenly stops some parts from tasting plain.',
          cue: 'The pongal looks shiny and golden, and you can see the bits of pepper. The pot smells strongly of ghee and pepper.',
        },
        {
          title: 'Adjust consistency and salt',
          text: 'Taste it and add salt if needed. If the pongal has become thick, stir in 1/4 cup of hot water to loosen it. Serve it at once, because pongal gets thicker as it cools. Add another spoon of ghee on top if you like.',
          why: 'Pongal gets stiff quickly as it cools. So serve it a little looser than you want. This makes sure it stays creamy on the plate. The extra ghee is a temple custom, but it is not a must.',
          cue: 'A spoonful holds its shape for a moment and then settles. It is soft, shiny and pale yellow.',
        },
      ],
      offering: 'It is served as the first naivedyam (food offering) at the morning pooja and on Vaikuntha Ekadashi.',
      ritual: [
        'Cook the pongal early in the morning after a bath, in a clean kitchen. Do this before you eat anything yourself.',
        'Put a portion on a clean bronze, brass or steel plate. Add a little more ghee on top to make it shine. Place a tulsi leaf on it if you offer it to Vishnu.',
        'Place the plate before the deity with a small cup of water. Sprinkle water around it in a circle. Say the naivedyam mantra, or simply say "Perumal thiruvadigalukku samarpanam".',
        'Show a lamp and incense, ring the bell, and stand quietly for a minute. On Vaikuntha Ekadashi, many temples offer pongal after the Paramapada Vasal opening.',
        'Give it to family and neighbours on banana leaves or in leaf cups. Serve the elders first, and take the last portion yourself.',
      ],
      serving:
        'Serve it hot on a banana leaf with a ladle of sambar and coconut chutney. Put a spoon of ghee on top. A crisp medu vadai on the side is the classic pairing. On winter mornings, a cup of filter coffee finishes the meal. At festivals, serve small portions, because the dish is rich.',
      storage:
        'Eat it the same day for the best texture. Pongal gets thick and firm in the fridge. To heat it again, add 2–3 tablespoons of hot water per cup. Warm it on low heat with a fresh spoon of ghee, and keep stirring. Do not keep it in the fridge for more than a day.',
      troubleshooting: [
        {
          problem: 'The pongal is too thick and dry',
          fix: 'Rice and dal take in more water as they sit. Stir in hot water, a quarter cup at a time, and add a little ghee. Next time, use the full 4 cups of water (about 1:5 grain to water).',
        },
        {
          problem: 'It is sticky and gluey',
          fix: 'It was mashed too much, or the rice had too much starch. Wash the grains well and mash for only a minute. To loosen it, add a little hot water and stir gently.',
        },
        {
          problem: 'The pepper is harsh or bitter',
          fix: 'The ghee was too hot and burned the pepper. Or the pepper was crushed too fine. Do the tempering on medium-low heat and crush the pepper coarsely. Stir in a spoon of fresh ghee to soften the sharp taste.',
        },
        {
          problem: 'It tastes bland',
          fix: 'Usually there is too little salt or ghee. Add a pinch of salt and another teaspoon of ghee. Also make sure the pepper and ginger were fried, and not just stirred in raw.',
        },
      ],
      variations: [
        'Add a pinch of turmeric to the cooker for a golden colour. Some homes do this, but strict temple versions do not.',
        'Some households use 1:1 rice to dal. This gives a creamier pongal with more protein.',
        'For a richer festival version, use milk in place of 1/4 of the water. The pongal becomes softer and whiter.',
        'Vegan: use coconut oil in place of ghee. But the taste changes a lot.',
        'For fasting: this is not suitable for Ekadashi fasts that avoid grains. Make a samak (barnyard millet) pongal with rock salt instead.',
      ],
      tips: [
        'Pongal gets thick quickly, so keep a cup of hot water on the side.',
        'Crush the pepper coarsely just before frying. It will smell best this way.',
        'Use fresh ghee. It makes the dish, and fine oil cannot replace it.',
        'Let the pressure go down on its own for the softest, creamiest pongal.',
      ],
    },
    {
      id: 'karnataka-huggi',
      region: 'Karnataka',
      culture: 'Kannada households — Sankranti, Sri Rama Navami',
      title: 'Khara Pongal / Huggi',
      intro:
        'The Karnataka version adds a little grated coconut and a green chilli. It is cooked a little drier than the Tamil temple pongal. It is served with gojju or coconut chutney. The texture is looser, and you can see each grain more clearly.',
      story:
        'In Karnataka the same rice-and-dal dish is called khara pongal. Khara means spicy or salty. The name separates it from sihi (sweet) pongal. In older speech it is called huggi. It is a regular breakfast in Kannada homes. It is also a very popular festival offering at Sankranti and Rama Navami. Temple kitchens cook it in large vessels. They give it out with a sweet such as sihi pongal or kesari bath.\n\nThe Tamil cook uses only pepper for heat. The Kannada cook also uses coconut and a green chilli. A spoon of freshly grated coconut is stirred in at the end. A green chilli goes into the tempering. This makes the dish a little fresher, and it smells nicer. It is cooked firmer, so you can see each grain. It is usually served with a ladle of gojju (a sweet, sour and spicy relish) or coconut chutney.\n\nThe dish is also linked to the famous "chow chow bath". This is the Bengaluru breakfast of khara bath and kesari bath together. It is a regular dish in the Udupi tradition too. Many Vaishnava homes keep it strictly free of onion on festival days.',
      serves: '4 servings',
      prep: '10 min',
      cook: '30 min',
      equipment: [
        'Pressure cooker (3-litre) — the quickest way to get well-cooked, soft grains. A heavy pot also works',
        'Small tadka pan — for the ghee tempering. Keep it small, so the ghee is deep enough to fry the spices',
        'Wooden ladle — to mix the tempering through and mash lightly',
        'Grater — for fresh coconut. Frozen grated coconut also works if you thaw it first',
      ],
      ingredients: [
        {
          items: [
            '1/2 cup (100 g) raw rice — any short or medium grain rice such as sona masuri. It cooks soft, but the grains stay separate',
            '1/4 cup (50 g) yellow moong dal — dry roast for 2 minutes for a nutty taste',
            '3 cups (720 ml) water — 1:4, a little less water than the Tamil version, so the grains stay separate',
            '3 tbsp ghee — pure ghee for taste. For daily cooking, you can use some oil in its place',
            '1 tsp black pepper, coarsely crushed — freshly crushed pepper gives a warmer smell',
            '1 tsp cumin seeds — they should sizzle and turn light brown',
            '1 green chilli, slit — a typical Kannada addition. Take out the seeds for a mild taste',
            '1 inch ginger, finely chopped — for fresh, clean heat',
            '2 tbsp freshly grated coconut — add it at the end for sweetness and moisture',
            '10 curry leaves, 8 cashews — the curry leaves turn crisp in the ghee. The cashews fry golden',
            'Salt to taste — about 1 tsp, added before cooking',
          ],
        },
      ],
      mise: [
        'Roast the moong dal for 2 minutes until it smells nice. Then wash it with the rice until the water is nearly clear.',
        'Grate the coconut, slit the chilli, chop the ginger fine and crush the pepper coarsely.',
        'Measure out the water. Keep a cup of hot water aside to adjust the texture.',
        'Make a chutney or gojju to serve with it. The pongal tastes best with something sour.',
      ],
      method: [
        {
          title: 'Roast and wash the dal',
          text: 'Dry roast the moong dal in a pan over low heat for 2 minutes. Stir all the time, until it smells nutty but has not changed colour. Then wash it together with the rice until the water is nearly clear. Drain well.',
          why: 'Roasting gives the dish its typical toasted smell. It also helps the dal cook soft. Washing removes extra starch, so the rice grains stay separate and do not turn sticky.',
          cue: 'The dal smells like roasted nuts. The washing water turns from milky to almost clear.',
        },
        {
          title: 'Cook the rice and dal',
          text: 'Put the washed rice and dal in a pressure cooker with 3 cups of water and the salt. Cook for 3 whistles on medium-high heat. Then switch off. Let the pressure go down on its own for about 10 minutes before you open it.',
          why: 'Khara pongal should be softer than plain rice. But it should have more texture than Tamil ven pongal. So a little less water and one less whistle give the right result.',
          cue: 'The grains are fully soft but you can still see them. The mixture is thick but flows slowly when you stir it.',
        },
        {
          title: 'Mash gently',
          text: 'Press the cooked rice and dal with the back of a ladle just a few times, for about 30 seconds. This brings it together, but most grains stay whole. If it looks too thick, add 1/4 cup hot water.',
          why: 'Light mashing makes it creamy enough to hold together. But it keeps the grainy texture. This texture is what makes huggi different from the smoother Tamil version.',
          cue: 'The mixture holds together and you can eat it with a spoon. You can see whole grains, and the top is soft and a little sticky.',
        },
        {
          title: 'Fry the cashews',
          text: 'Heat the ghee in a small pan over medium heat for 30 seconds. Add the cashews. Fry for about a minute, stirring all the time, until golden brown. Lift them out with a spoon that has holes, and keep them aside.',
          why: 'Frying the cashews on their own stops them from burning in the hot spices. It also keeps them crunchy.',
          cue: 'The cashews are light golden brown. They smell buttery and sweet.',
        },
        {
          title: 'Temper the spices',
          text: 'Use the same ghee, on medium-low heat. Add the cumin and crushed pepper and let them sizzle for 20 seconds. Add the green chilli, ginger and curry leaves. Fry for 30 seconds, until the chilli gets small blisters and the leaves turn crisp.',
          why: 'Cumin and pepper must open up in hot ghee to let out their smell. The green chilli, ginger and curry leaves add fresh flavours on top. These make the Kannada version special.',
          cue: 'The ghee smells of pepper and nuts. The cumin turns a little darker and the leaves are crisp.',
        },
        {
          title: 'Combine with the pongal',
          text: 'Pour the sizzling tempering and the fried cashews over the pongal. Stir well for a minute so everything mixes evenly. Scrape the bottom of the pot as you stir. Add the grated coconut and stir again gently.',
          why: 'The hot ghee coats the grains and fills them with taste. Coconut added at the end stays fresh. It also keeps the pongal moist.',
          cue: 'The pongal looks shiny, with spots of pepper, cashew and coconut. It smells rich with ghee and ginger.',
        },
        {
          title: 'Rest and adjust',
          text: 'Cover the pot and let the pongal rest for 5 minutes, so the tastes settle. Taste it and add salt if needed. If it has become thick, stir in a few tablespoons of hot water. Serve hot.',
          why: 'While it rests, the grains take in the ghee, which smells nice, and the moisture from the coconut. Pongal gets stiff as it cools. So keep it a little loose in the pot.',
          cue: 'The pongal is soft and shiny, and a little runny when you stir it. On the plate it settles to a soft thickness you can eat with a spoon.',
        },
      ],
      offering: 'It is offered at Sankranti and at temple festivals.',
      ritual: [
        'Cook the pongal in the morning after a bath, in a clean kitchen. Do not taste it before it is offered.',
        'Place a portion before the deity on a banana leaf or a clean bronze or steel plate. Add a small spoon of ghee and a cup of water.',
        'Say the naivedyam prayer, or simply offer it with folded hands. Sprinkle water around the plate in a circle.',
        'Light a lamp and incense and ring the bell. Then close your eyes for a minute while the offering is made.',
        'Share the prasadam with family and neighbours. Serve it on banana leaves with chutney, and give the first portion to the eldest.',
      ],
      serving:
        'Serve it hot on a banana leaf with coconut chutney or gojju. Put a spoon of ghee on top. In Bengaluru it usually comes with a portion of sweet kesari bath on the same plate. A crisp vada or a cup of filter coffee makes it a full festive breakfast.',
      storage:
        'It is best eaten within a few hours. Keep leftovers in the fridge for up to a day. To heat it again, add a little hot water and a teaspoon of ghee, and stir until soft. Add fresh coconut after heating, not before.',
      troubleshooting: [
        {
          problem: 'The pongal is mushy and has lost its grain',
          fix: 'There was too much water, or it was mashed too much. Use 1:4 and press only for a short time. Stir in a spoonful of cooked rice to bring back some texture.',
        },
        {
          problem: 'It tastes plain even after salting',
          fix: 'The tempering was not hot enough. Or the ginger and chilli were not fried well. Make a second small tempering of ghee, cumin and pepper and pour it on top.',
        },
        {
          problem: 'The coconut tastes stale',
          fix: 'The coconut was old or not stored well. Always use freshly grated coconut, or thawed frozen coconut. Add it at the end.',
        },
        {
          problem: 'Too much heat',
          fix: 'Take the seeds out of the green chilli, or use only half. On the plate, stir in a teaspoon of ghee and a spoon of plain curd to cool the dish.',
        },
      ],
      variations: [
        'For a vegetable pongal, add a handful of grated carrot or green peas to the cooker. Many homes make it this way.',
        'Some Udupi kitchens add a pinch of hing and a few cashews. They leave out the coconut fully, for a drier, simpler version.',
        'For a sattvic temple-style version, leave out the green chilli and hing. Use only pepper and ginger.',
        'Vegan: use coconut oil in place of ghee.',
        'Jain-friendly: leave out ginger and hing as your tradition requires.',
      ],
      tips: [
        'Cook it a little drier than the Tamil version. The grains should be soft but separate.',
        'Add fresh coconut after the tempering, not before. This keeps it moist and sweet.',
        'Make a good chutney or gojju. The pongal is mild and depends on what you serve with it.',
        'Use freshly crushed pepper. It makes a huge difference.',
      ],
      differs: 'A little drier, with coconut and green chilli. Served with gojju or chutney.',
    },
  ],
}

export default recipe
