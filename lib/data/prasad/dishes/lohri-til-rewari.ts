import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'lohri-til-rewari',
  name: 'Til Rewari & Gur Gajak',
  alsoCalled: 'Lohri bonfire offerings · तिल रेवड़ी',
  category: 'Sweet',
  summary: 'Sesame–sugar rewari and gur gajak, thrown into the Lohri fire with popcorn and peanuts.',
  meaning:
    'On Lohri, til (sesame), gur (jaggery), rewari, gajak, popcorn and peanuts are offered to the bonfire and then shared. Sesame and jaggery are warming foods, and the fire is thanked for the harvest and for the lengthening days that follow the winter solstice.',
  variants: [
    {
      id: 'punjab',
      region: 'Punjab, Haryana & Delhi',
      culture: 'Punjabi households — Lohri',
      title: 'Til Rewari and Gur Gajak',
      intro:
        'Rewari are small sugar-coated sesame discs, while gajak is a chewy-crunchy slab of sesame and jaggery. Both depend on the same skill: cooking sugar syrup to the right stage and shaping it before it sets.',
      story:
        'Lohri is celebrated on the evening of 13 January, the night before Makar Sankranti, and is the most joyful winter festival of Punjab. A bonfire is lit in the courtyard or the lane, families and neighbours gather around it, and the fire is offered til, gur, rewari, gajak, popcorn, peanuts and puffed rice, with the words “Aadar aaye, dalidar jaaye” — may honour come and poverty leave. People circle the fire, sing folk songs and, for a newly married couple or a newborn, the first Lohri is celebrated with special gifts.\n\nThe foods of Lohri are the foods of the season. Sesame and jaggery produce heat in the body and are eaten in cold weather in much of India. Rewari and gajak are sold in every market in the weeks before Lohri, but homemade ones are loved for their freshness and for the fact that the family has made them together.\n\nRewari and gajak look similar, but are different in technique. Rewari is a sugar candy: the syrup is cooked to the hard-ball stage, mixed with sesame and shaped into small, round, flat discs, which stay crisp and white. Gajak is jaggery cooked to a harder stage, mixed with a lot more sesame and peanuts and rolled into a thin slab, which is cut into diamonds or squares. In both, the real art is working quickly while the syrup is still hot, because it sets within a minute.',
      serves: '20 pieces',
      prep: '10 min',
      cook: '20 min',
      equipment: [
        'Heavy-bottomed pan — a thick base cooks sugar and jaggery evenly and stops them scorching',
        'Greased steel plate or marble slab — for shaping; a cold, greased surface sets the sweet quickly',
        'Rolling pin, greased — to roll the gajak thin; the grease stops the hot jaggery sticking',
        'Bowl of cold water — to test the syrup stage and to cool your fingertips when shaping',
        'Sharp, greased knife — to cut the gajak while it is warm and pliable',
        'Large dry pan — to roast sesame and peanuts before use',
      ],
      ingredients: [
        {
          group: 'Til rewari',
          items: [
            '1/2 cup sugar — plain white sugar gives clear, white rewari',
            '2 tbsp water — only enough to dissolve the sugar into a syrup',
            '1/2 cup white sesame, roasted — roast in a dry pan until it turns pale gold and pops; raw sesame tastes flat',
            '1 tsp ghee — makes the mixture glossy and easier to handle',
            '1/4 tsp cardamom — adds fragrance to the sesame and sugar',
          ],
        },
        {
          group: 'Gur gajak',
          items: [
            '1 cup jaggery, chopped — hard block jaggery (not soft) gives gajak that sets crisp',
            '1.5 cups sesame seeds, roasted — a mix of white and black sesame is traditional and tastes richer',
            '1 tbsp ghee — greases the pan and keeps the gajak from sticking to the teeth',
            '2 tbsp crushed peanuts — roasted and coarsely crushed; adds crunch and balances the sweetness',
          ],
        },
        {
          group: 'Bonfire offering',
          items: [
            '2 cups popcorn — plain, unsalted, fresh-popped so it stays crisp',
            '1/2 cup roasted peanuts — skin-on, in the shell if you like, as is traditional',
            '1/2 cup makhana — dry-roasted until crisp; these are fox nuts, a common Punjabi winter snack',
            '2 tbsp jaggery cubes — small cubes for thrown offerings and for sharing',
          ],
        },
      ],
      mise: [
        'Roast the sesame in a dry pan on low heat for 3–4 minutes until it pops lightly and smells nutty, then cool on a plate. Roast the peanuts separately and crush coarsely.',
        'Grease a steel plate or work surface, a rolling pin, a knife and a small bowl with ghee, and keep them within reach of the stove.',
        'Chop the jaggery block into small, even pieces so that it melts at the same speed.',
        'Fill a bowl with cold water for testing the syrup and cooling your hands.',
        'Pop the corn and roast the makhana, and mix the bonfire offering in a large bowl before the sweets are made.',
      ],
      method: [
        {
          title: 'Dissolve the sugar for rewari',
          text:
            'Put the sugar and water in the heavy pan over low heat. Stir gently until every crystal dissolves, about 2–3 minutes, then stop stirring. Wipe any sugar from the sides of the pan with a wet brush so that it does not recrystallise.',
          why: 'Stray crystals on the walls fall back into the syrup and make it grainy and cloudy, so the rewari would not set smooth.',
          cue: 'The syrup is clear with no visible grains, and small bubbles appear around the edges.',
        },
        {
          title: 'Cook the rewari syrup',
          text:
            'Raise the heat to medium and boil without stirring for 4–5 minutes, until the syrup turns pale golden and thick. Test a few drops in cold water: they should form a hard, firm ball that does not flatten easily when pressed.',
          why: 'The hard-ball stage makes a sweet that is crisp and holds the sesame together; a softer syrup gives sticky rewari that never firms up.',
          cue: 'The drop in cold water forms a firm ball, and the syrup in the pan is pale gold, with big, slow bubbles.',
        },
        {
          title: 'Mix and shape the rewari',
          text:
            'Lower the heat to the minimum. Add the roasted sesame, ghee and cardamom and stir quickly for 15–20 seconds. Remove from the heat and drop small spoonfuls onto the greased plate, flattening each one with the back of a greased spoon into a disc about 3 cm wide.',
          why: 'The mixture sets within a minute of leaving the heat. Working fast, with a greased spoon, keeps the discs thin and round.',
          cue: 'The sesame is fully coated and glossy, each disc holds its shape, and they begin to harden at the edges within seconds.',
        },
        {
          title: 'Melt the jaggery for gajak',
          text:
            'In a clean heavy pan, melt the chopped jaggery with the ghee and 2 tablespoons of water over low heat, stirring constantly, for 4–5 minutes. Strain through a sieve if the jaggery contains grit. Return the clear syrup to the pan.',
          why: 'Block jaggery often carries sand and fibre. Straining gives a clean gajak that is not gritty to bite.',
          cue: 'The syrup is smooth, dark and glossy, with no solid pieces left in the pan.',
        },
        {
          title: 'Cook to hard-crack',
          text:
            'Boil on medium heat without stirring for 4–6 minutes. Drop a little of the syrup into cold water; it should turn into a hard, brittle thread that snaps cleanly rather than bending. Take the pan off the heat the moment this stage arrives.',
          why: 'Hard-crack syrup sets into a crisp, glassy sweet. A soft syrup gives chewy, sticky gajak that clings to the teeth.',
          cue: 'The thread in cold water snaps with a sharp sound, and the syrup in the pan is deep amber and moves slowly.',
        },
        {
          title: 'Add sesame and peanuts',
          text:
            'Immediately add the roasted sesame and crushed peanuts and mix with a greased spoon for 15–20 seconds, just until every seed is coated. Do not continue stirring, or the mixture will begin to set in the pan.',
          why: 'Sesame must be added hot and mixed fast. Once the jaggery cools it hardens, and any seeds added later will not bind.',
          cue: 'The mixture is a thick, glossy mass that pulls away from the sides of the pan.',
        },
        {
          title: 'Roll and cut the gajak',
          text:
            'Pour the mixture at once onto the greased plate. Using the greased rolling pin, roll it out quickly to a thickness of about 5 mm. While still warm, cut it into diamonds or squares with a greased knife, pressing firmly through to the plate.',
          why: 'Gajak is only soft enough to cut for about a minute. Once it cools it shatters when cut.',
          cue: 'The slab is even, with a smooth glossy top, and the knife slices through it cleanly without dragging.',
        },
        {
          title: 'Cool, then offer at the bonfire',
          text:
            'Let the rewari and gajak cool for 20–30 minutes until they are completely firm and can be lifted off the plate. Break the gajak along the cut lines. Mix a share with the popcorn, peanuts, makhana and jaggery cubes for the bonfire plate.',
          why: 'Cooling completely lets the sugar set into its crisp structure; moving it too early bends and sticks the pieces.',
          cue: 'Rewari discs lift off cleanly and snap; gajak pieces break along the lines with a clean, crisp sound.',
        },
      ],
      offering: 'Thrown into the Lohri bonfire as an offering and then eaten by all who gathered around it.',
      ritual: [
        'On the evening of 13 January, stack dry wood and cow-dung cakes in the courtyard or lane, and light the bonfire at sunset after cleaning the area.',
        'Gather the family and neighbours around the fire. Bring a plate with rewari, gajak, popcorn, peanuts, makhana and jaggery cubes, and, in some homes, sugarcane pieces and radish.',
        'Walk around the fire (parikrama) three times, and at each round throw a handful of the mixed offering into the fire with the words “Aadar aaye, dalidar jaaye”, praying for prosperity.',
        'Offer sesame and sweets with a short prayer of thanks to Agni, the fire, and to the sun for the harvest and for the lengthening of the days.',
        'Share the remaining rewari, gajak, popcorn and peanuts with everyone present, starting with the elders and the children, and sing and dance around the fire.',
      ],
      serving:
        'Serve rewari and gajak in a bowl with peanuts, popcorn and makhana, next to the bonfire. In many homes a hot cup of tea, or the Punjabi winter dish of sarson da saag and makki di roti, is served with the sweets.',
      storage:
        'Store rewari and gajak in an airtight tin, with sheets of butter paper between layers, for up to 3 weeks. Keep away from moisture, which makes the sugar sticky; in humid weather add a small packet of dry rice to the tin.',
      troubleshooting: [
        {
          problem: 'The rewari is soft and sticky.',
          fix: 'The syrup was undercooked. Cook to a firm, hard ball in cold water, and avoid making rewari on rainy or humid days.',
        },
        {
          problem: 'The gajak is too hard to cut or break.',
          fix: 'It cooled before cutting. Work faster and cut within the first minute; if it has set, warm the plate gently in a low oven for 2 minutes.',
        },
        {
          problem: 'The syrup turned grainy and cloudy.',
          fix: 'Sugar crystals were disturbed. Wipe the sides of the pan with a wet brush and avoid stirring once boiling begins.',
        },
        {
          problem: 'The gajak sticks to the teeth.',
          fix: 'The jaggery was not cooked to the hard-crack stage. Test in cold water; the thread must snap.',
        },
        {
          problem: 'The sesame is not sticking to the syrup.',
          fix: 'The seeds were cold or the syrup had started to set. Warm the sesame in the pan first and mix quickly.',
        },
      ],
      variations: [
        'Use black sesame for a stronger flavour and a richer colour in gajak, which is the traditional winter version in parts of Haryana.',
        'Add 2 tablespoons of desiccated coconut or chopped almonds to the gajak mixture for more crunch.',
        'In some homes, a pinch of dry ginger is added to the jaggery syrup for extra warmth.',
        'A softer sweet called til ladoo is made by shaping the same gajak mixture into balls while still warm instead of rolling it.',
        'The recipes are vegan except for the ghee, which can be replaced with a neutral oil.',
      ],
      tips: [
        'Work fast with hot syrup. Grease your hands, cutter and surface.',
        'Test the syrup in cold water; the colour alone is not a reliable guide.',
        'Do not make rewari or gajak on a humid day; sugar absorbs moisture and stays sticky.',
        'Keep a bowl of cold water close by for burns and for cooling your fingertips.',
      ],
    },
  ],
}

export default recipe
