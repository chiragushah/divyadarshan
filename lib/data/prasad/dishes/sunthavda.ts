import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'sunthavda',
  name: 'Sunthavda',
  alsoCalled: 'Sunthwada · Dry-ginger ladoo · सुंठवडा',
  category: 'Sweet',
  summary: 'A warming prasad of dry ginger and coconut, made for Ram Navami and Datta Jayanti in Maharashtra.',
  meaning:
    'Sunthavda is made from dry ginger (sunth), jaggery or sugar, dried coconut and dry fruits. In Maharashtra it is given out after the noon aarti on Ram Navami and on Dattatreya Jayanti. The ginger warms the body and helps digestion. Each family has its own recipe.',
  variants: [
    {
      id: 'maharashtra',
      region: 'Maharashtra',
      culture: 'Marathi Brahmin households; Datta temples',
      title: 'Sunthavda',
      intro:
        'This is a loose, crumbly mix of dry-ginger powder, dry coconut, poppy seeds, jaggery and ghee. It smells nice. People eat it by the spoonful or shape it into small balls. It is dry, rich, spicy and sweet. A small amount is enough.',
      story:
        'In Maharashtra, people link sunthavda to two noon festivals. One is Ram Navami. On that day the birth of Rama is celebrated at midday with a kirtan and a cradle ceremony. The other is Dattatreya Jayanti, in the month of Margashirsha, when devotees gather at Datta temples. Right after the noon aarti, the cradle is rocked and the devotees sing. Then a small spoonful of sunthavda is placed in each open palm.\n\nGinger is chosen for both ritual and practical reasons. Ayurveda says dry ginger (sunth) is a spice that warms the body and helps digestion. The festival days fall in seasons when this is good for the body. These are the heat of Chaitra in spring and the cold of Margashirsha in winter. The prasad is also very easy to make in large amounts. The ingredients are dry kitchen items that keep for a long time. Nothing is cooked in syrup. The whole work takes only about twenty minutes. This suits a temple kitchen that must make enough for hundreds of devotees.\n\nEvery family has its own amounts of ginger, coconut and nuts. Some use sugar and some use jaggery. Some add edible gum (gond), which people believe gives strength. Some add khaskhas (poppy seeds) to make it richer. In other families, the mix is pressed into balls the size of marbles. The recipe below is a balanced home recipe. You can taste the ginger, but it is not too sharp.',
      serves: '12–15 small servings',
      prep: '10 min',
      cook: '10 min',
      equipment: [
        'Heavy-bottomed kadai or pan — a thick base lets the ghee warm gently and stops the ginger from burning',
        'Flat wooden or steel spoon — to stir all the time so that the powder roasts evenly',
        'Grater or fine knife — to grate the jaggery and to cut the dry coconut into thin shavings',
        'Dry pan — to toast the coconut and poppy seeds separately before they go into the mix',
        'Wide plate — to cool the mixture and to mix in the jaggery',
      ],
      ingredients: [
        {
          items: [
            '1/4 cup dry ginger powder (sunth) — use freshly ground or freshly packed powder. Old powder is weak and has very little smell',
            '1 cup dry coconut (kopra), grated and lightly toasted — the grated dry coconut gives volume and sweetness. Toast it only until pale gold',
            '1/2 cup jaggery (or sugar), grated — grated fine so that it melts into the warm mixture and holds it together',
            '2 tbsp ghee — pure ghee carries the flavour of the ginger and makes the mix a little moist',
            '2 tbsp poppy seeds, roasted — white khaskhas, roasted dry until they smell nice. They add a rich, nutty taste',
            '2 tbsp chopped almonds and cashews — chopped into rough pieces for a pleasant crunch',
            '1/2 tsp cardamom powder — freshly ground. It softens the heat of the ginger',
            '1 tbsp edible gum (gond), fried (optional) — fry a small amount in ghee until it puffs up and turns white. It adds a crisp, light bite',
          ],
        },
      ],
      mise: [
        'Grate the jaggery fine on the side of the grater with big holes. If it is soft, chop it into tiny pieces. Keep it on a plate.',
        'Roast the grated coconut in a dry pan on low heat for 2 minutes, until it is pale gold and smells nice. Then cool it on a plate.',
        'Roast the poppy seeds in a dry pan for 30–40 seconds, until they crackle slightly. Then tip them out so that they do not turn dark.',
        'Chop the almonds and cashews into rough pieces. If you are using gond, crush it into small crystals. Keep a spoon of ghee to fry it.',
      ],
      method: [
        {
          title: 'Fry the gond (if using)',
          text:
            'Heat about 1 tablespoon of the ghee in the kadai on low heat. Add the crushed gond and stir. Within 20–30 seconds the crystals puff up into white, crisp, light pieces. Lift them out with a slotted spoon onto a plate. Do not leave them in the ghee after they puff up.',
          why: 'Gond is hard when raw. Frying makes it swell and turn crunchy. But it burns quickly and turns bitter if you leave it too long.',
          cue: 'Each crystal swells to several times its size. It turns white and you cannot see through it. It crumbles easily when pressed.',
        },
        {
          title: 'Roast the dry ginger',
          text:
            'Heat the rest of the ghee on the lowest flame. Add the dry ginger powder and stir all the time for 1–2 minutes. The powder should turn a little darker and have a strong, nice smell. Do not let it turn brown, or the finished sunthavda will taste bitter.',
          why: 'Raw ginger powder tastes sharp and dusty. A short roast in ghee makes it milder and brings out its warm smell. But it burns in seconds.',
          cue: 'The powder turns one shade darker. It smells sweet and spicy, not raw. The ghee shines around it.',
        },
        {
          title: 'Add the coconut and nuts',
          text:
            'Add the toasted coconut, chopped nuts and poppy seeds to the ginger. Mix everything on low heat for 2 minutes, so that the ghee coats each piece. Put the fried gond back in the pan at the end and mix once.',
          why: 'Warming these in the ghee, which now smells of ginger, spreads the flavour through the mix. It also makes the nuts crisp without browning them too much.',
          cue: 'The mixture looks evenly coated and a little moist. It has a toasted smell, and the nuts are pale gold.',
        },
        {
          title: 'Cool slightly',
          text:
            'Switch off the heat and tip the mixture onto a wide plate. Spread it and let it cool for 2–3 minutes. Stir it once. It should be warm to the touch, but not so hot that it melts the jaggery fully.',
          why: 'If the jaggery meets very hot ghee, it melts into a sticky syrup. Then the sunthavda turns into a paste. A warm mix, not a hot one, softens the jaggery just enough to bind.',
          cue: 'The plate feels pleasantly warm on the back of your hand. No more steam is rising.',
        },
        {
          title: 'Mix in the jaggery and cardamom',
          text:
            'Sprinkle the grated jaggery and cardamom over the warm mixture. Rub it in with your fingertips for 1–2 minutes. Press as you rub, so that the jaggery softens and sticks to the coconut and ginger. Keep working until no dry crumbs of jaggery are left.',
          why: 'When you mix by hand, the warmth of your hands softens the jaggery. It binds the ingredients without making them wet.',
          cue: 'The mixture holds together in a lump when you squeeze it. It crumbles easily when you press it again.',
        },
        {
          title: 'Taste and adjust',
          text:
            'Taste a pinch. If the ginger is too strong, add 1–2 tablespoons of toasted coconut or a little more jaggery. If the sunthavda is too dry, rub in 1 teaspoon of warm ghee. Mix again so that the taste is even.',
          why: 'Dry ginger can be much stronger in one brand than in another. Setting the balance at the end gives a prasad that children and the elderly can also enjoy.',
          cue: 'The first taste is sweet and nutty. After that comes a gentle warmth from the ginger that stays for some time.',
        },
        {
          title: 'Serve as crumble or roll into marbles',
          text:
            'For temple-style prasad, keep the sunthavda as a loose, crumbly mix and serve it by the spoonful. For use at home, take about a teaspoon at a time. Press it between your palms and roll it into balls the size of marbles. Place them on a plate and let them become firm for 15 minutes.',
          why: 'The loose mix is quick to give out to a crowd. The small balls are neater for plates and tiffins, and they stay firm for days.',
          cue: 'A ball keeps its shape and does not crack when you press it lightly. It feels firm but not hard.',
        },
      ],
      offering: 'It is given out after the noon aarti on Ram Navami (the hour of Rama’s birth) and on Dattatreya Jayanti.',
      ritual: [
        'On Ram Navami, prepare the sunthavda in the morning. Keep it covered near the altar with panakam, kosambari and fruit, ready for the noon puja.',
        'At noon, place a small cradle (palna) with an image of Rama or Krishna. Offer flowers, tulsi and the sunthavda on a clean plate or leaf.',
        'Sing the birth song (Ram janma) or recite the Ram Raksha Stotra. Wave the lamp as the cradle is rocked at the moment of birth.',
        'After the aarti, place a spoonful of sunthavda in the cupped right palm of each devotee. Start with the elders and the children.',
        'On Dattatreya Jayanti, the same sunthavda is offered at the Datta shrine after the evening or noon kirtan. A pinch of the prasad is added to the offering at home.',
      ],
      serving:
        'Serve a small spoonful (about a tablespoon) per person. Give it in the palm, on a leaf or in a paper cup, with a sip of panakam or buttermilk. It is strong and rich, so a spoonful is enough for each person.',
      storage:
        'Store in an airtight jar at room temperature for up to 2 weeks, away from damp. The rolled balls keep for about 10 days. Do not keep it in the fridge. There the ghee hardens and the ginger loses its smell.',
      troubleshooting: [
        {
          problem: 'The sunthavda tastes bitter or burnt.',
          fix: 'The ginger or coconut got too hot. Roast the ginger on the lowest flame for no more than two minutes and keep stirring. Start again with a fresh batch.',
        },
        {
          problem: 'It is too hot (spicy) to eat.',
          fix: 'Add more toasted coconut and jaggery to make the ginger milder. Next time use less ginger, around 3 tablespoons.',
        },
        {
          problem: 'The mixture is wet and sticky, not crumbly.',
          fix: 'The jaggery melted in hot ghee. Let the mixture cool for a few minutes before you add the jaggery. Mix in a spoon of extra toasted coconut.',
        },
        {
          problem: 'The mix will not roll into balls.',
          fix: 'It is too dry. Rub in 1 teaspoon of warm ghee and press firmly. Roll again with slightly damp palms.',
        },
      ],
      variations: [
        'Use sugar instead of jaggery for a sunthavda of lighter colour. Powdered sugar is common in temple prasad on Ram Navami.',
        'Some families add a pinch of nutmeg or a few fennel seeds for a milder, sweeter smell.',
        'One version uses finely chopped dried dates in place of jaggery. It is softer and naturally sweet.',
        'The recipe naturally has no onion or garlic. It suits fasting households, if the family’s fasting rules accept the ingredients.',
        'Sunth powder is also used in winter in panjiri-style foods and in foods for mothers after childbirth. The amount of sunth there is usually higher.',
      ],
      tips: [
        'Use only a little ginger. It is strong, and a small amount is enough.',
        'Roast ginger only on the lowest flame and keep the spoon moving.',
        'Let the mixture cool before you add the jaggery. If not, it becomes a sticky paste.',
        'Taste before serving. Balance the heat with more coconut or jaggery.',
      ],
    },
  ],
}

export default recipe
