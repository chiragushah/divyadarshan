import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'khaja',
  name: 'Khaja',
  alsoCalled: 'Puri Khaja · Pheni · ଖଜା',
  category: 'Sweet',
  summary: 'A pastry with many layers, soaked in syrup, from the Jagannath temple at Puri.',
  meaning:
    'Khaja is one of the oldest sweets of the Jagannath temple. It is a fried pastry with many layers, soaked in sugar syrup. It is part of the Mahaprasad that pilgrims carry home. The Puri recipe is made by temple cooks. Its layers make it different from Bihar’s khaja.',
  variants: [
    {
      id: 'odisha-puri',
      region: 'Odisha (Puri)',
      culture: 'Jagannath temple tradition; Rath Yatra',
      title: 'Puri Khaja',
      intro:
        'Flat sheets of dough are layered with a paste of ghee and flour. They are rolled up, sliced and fried until the layers puff. It is crisp, flaky and sweet.',
      story:
        'The Khaja Gali is on the Grand Road of Puri, in the lanes around the Jagannath temple. Its shops sell stacks of pale golden pastries in paper boxes. No pilgrim leaves without one. Khaja is one of the dry sweets of the temple’s Mahaprasad. It keeps for days. This is why devotees take this sweet home as a sign of the Lord’s blessing.\n\nThe pastry is made in the temple’s very large kitchen, the Rosa Ghara. The cooks are the Suaras, whose families have cooked there for generations. They roll a dough of fine flour and ghee into thin sheets. They spread the sheets with a paste of ghee and flour and stack them one on another. They roll the stack into a tight log and slice it. Each slice is pressed gently flat, so that you can see the layers from the side. In the ghee, the thin layers come apart and puff. They form a shell as crisp and flaky as a good croissant. Then the pastry is dipped for a short time in sugar syrup. The outside gets a light sugar coat and the inside stays airy.\n\nIt is a close relative of the khaja of Bihar and eastern Uttar Pradesh, and of similar sweets in Bengal. But Puri’s khaja is special for its fine layers and its place in the temple’s offerings. During the Rath Yatra, khaja is one of the sweets offered to Lord Jagannath, Balabhadra and Subhadra.',
      serves: '12 pieces',
      prep: '40 min + 30 min resting',
      cook: '30 min',
      equipment: [
        'Rolling pin and a clean, flat work surface — you will roll the dough very thin, so a smooth surface and a long pin help',
        'Wide, deep kadai — gives the khaja space to puff and float freely',
        'Sharp knife — a clean cut keeps the layers open to see and stops them from sticking together',
        'Pastry brush or spoon — to spread the ghee paste evenly',
        'Slotted spoon and a wire rack — to lift the fried khaja and drain it before and after the syrup',
      ],
      ingredients: [
        {
          group: 'Dough and layering',
          items: [
            '2 cups (250 g) maida — fine white flour gives thin, pale layers',
            '1/4 cup (60 g) ghee for the dough — when rubbed in, it makes the dough crumbly and flaky',
            '1/2 tsp salt — balances the sweetness',
            'About 1/2 cup (120 ml) water — added a little at a time to make a firm dough',
            '1/4 cup (60 g) ghee mixed with 2 tbsp maida — the layering paste. It keeps the sheets apart so that they puff',
            'Ghee for frying, about 3 cups (700 ml) — enough for the khaja to float. Ghee gives the true temple smell',
          ],
        },
        {
          group: 'Syrup',
          items: [
            '1.5 cups (300 g) sugar — melts into a clear syrup',
            '3/4 cup (180 ml) water — to melt the sugar',
            '1/2 tsp cardamom powder — freshly ground, for a nice smell',
          ],
        },
      ],
      mise: [
        'Mix the layering paste in a small bowl until it is smooth and easy to spread, like soft butter.',
        'Dust the work surface lightly with maida. Keep extra flour in a bowl.',
        'Make the syrup before you start frying. Keep it warm over very low heat.',
        'Place a wire rack over a tray for the fried khaja.',
      ],
      method: [
        {
          title: 'Knead the dough',
          text: 'Rub the ghee into the maida and salt with your fingertips until the mixture looks like breadcrumbs. Add water a spoonful at a time. Knead for 5–6 minutes into a firm, smooth dough that is stiffer than chapati dough. Cover it with a damp cloth and rest it for 30 minutes.',
          why: 'Rubbing in ghee stops the dough from getting stretchy, so the layers are soft and crisp. A stiff dough rolls thin without tearing.',
          cue: 'The dough is smooth and firm and does not stick to your hands. If you press a dent in it, the dent springs back slowly.',
        },
        {
          title: 'Divide and roll',
          text: 'Divide the rested dough into 4 equal balls. Roll the first ball on a lightly floured surface into a very thin round or rectangle. It should be about 25 cm wide and 1–2 mm thick. Dust it lightly with flour when needed to stop it from sticking.',
          why: 'Thin sheets give many fine layers. Thick sheets make a doughy khaja that will not puff.',
          cue: 'You can just see the work surface through the sheet. The sheet does not tear when you lift it.',
        },
        {
          title: 'Spread the paste',
          text: 'Place the first sheet on the surface. Spread 1 tablespoon of the ghee–maida paste thinly and evenly over it, right to the edges. Place the second sheet on top and press lightly. Spread another tablespoon of paste. Do the same with the third sheet. Cover with the fourth sheet, which stays plain.',
          why: 'The paste works like a wall between the sheets, so they come apart in the hot ghee. A thin, even layer of paste gives clean layers.',
          cue: 'The stack looks smooth, with no bare patches. You can just see the paste under the top sheet.',
        },
        {
          title: 'Roll into a log',
          text: 'Start from one long edge. Roll the stack up as tightly as you can into a log about 3 cm thick. Press gently as you go to push out any air. Press the end with a dab of water to seal it.',
          why: 'A tight roll keeps the layers touching, so they puff together. A loose roll opens into loose rings.',
          cue: 'The log is firm and even. You cannot see any gaps at the ends.',
        },
        {
          title: 'Slice and flatten',
          text: 'Trim the ends. Then cut the log into 12 slices with a sharp knife, each about 2.5 cm (1 inch) thick. Place each slice flat on the surface with the spiral facing up. Press down gently with your palm to flatten it to about 1 cm.',
          why: 'A sharp knife keeps the layers open at the cut side. Flattening gives a wider pastry that cooks evenly.',
          cue: 'Each piece shows a clear spiral of thin layers and holds its shape.',
        },
        {
          title: 'Fry on low heat',
          text: 'Heat the ghee in the kadai on medium-low heat for 5 minutes. Test it with a small piece of dough. The dough should sink and then rise slowly with a few bubbles. Slide in 4–5 pieces, with space between them. Fry for 8–10 minutes and turn them gently. Stop when the layers have puffed apart and the khaja is pale golden.',
          why: 'Low heat cooks the inner layers before the outside turns dark. Hot ghee would brown the outside and leave the inside raw.',
          cue: 'The layers lift apart and the khaja floats. The bubbles are slow and steady, and the colour is an even gold.',
        },
        {
          title: 'Drain',
          text: 'Lift the khaja with the slotted spoon and let the ghee drain for a few seconds. Place it on the wire rack. Let it cool for about 5 minutes while you fry the rest.',
          why: 'Draining removes the ghee on the outside. A khaja that has cooled a little takes up the syrup without turning soggy.',
          cue: 'The pastry is crisp to the touch and golden. It is no longer dripping.',
        },
        {
          title: 'Make the syrup',
          text: 'Melt the sugar in the water over medium heat. Then boil it for 6–8 minutes. To test it, press a drop between thumb and finger. It should form a single thread. Stir in the cardamom and keep the syrup warm on the lowest heat.',
          why: 'One-string syrup is sticky enough to coat the khaja without soaking in. Thinner syrup makes the khaja soft.',
          cue: 'A single, short thread forms between thumb and first finger and holds for a moment.',
        },
        {
          title: 'Dip and set',
          text: 'Slip each khaja into the warm syrup for about 30 seconds and turn it once. Lift it out with the slotted spoon and let the extra syrup drip off. Place it on the rack. Leave it to dry for at least 30 minutes, until the sugar coat sets.',
          why: 'A short dip coats the layers. As it sets, a thin sugar crust forms, and this keeps the khaja crisp.',
          cue: 'The khaja has a shiny, slightly crunchy shell. You can still see the layers.',
        },
      ],
      offering: 'It is offered to Lord Jagannath as part of the Mahaprasad. Pilgrims carry it home.',
      ritual: [
        'In the temple, khaja is cooked in the Rosa Ghara, the sacred kitchen. It is offered at the Sandhya Dhupa and other bhoga rituals. After that it is given out as Mahaprasad.',
        'At home, wash and wear clean clothes. Place the khaja on a clean plate or banana leaf in front of the picture or image of Lord Jagannath. Keep a lit lamp and fresh tulsi leaves with it.',
        'Offer it with the simple prayer “Jai Jagannath”. Let it stand for a few minutes.',
        'Share the khaja among the family, elders first. In Odisha the custom is to share Mahaprasad with all who are present, whatever their caste or community.',
      ],
      serving:
        'Serve it at room temperature on a small plate, one or two pieces for each person. People eat it with the fingers, and the outer layers flake off as you bite. It goes well with a cup of tea. For temple-style Mahaprasad, serve it with other dry sweets such as gaja.',
      storage:
        'Keep it in an airtight tin at room temperature. Khaja keeps well for about a week in dry weather. If it turns soft in damp weather, make it crisp again for 5 minutes in a low oven (120°C).',
      troubleshooting: [
        {
          problem: 'The khaja did not puff and looks flat and hard.',
          fix: 'The dough was too soft, the sheets were too thick, or the paste was not even. Roll thinner and spread the paste evenly. Fry on gentle heat so that the layers can lift.',
        },
        {
          problem: 'It is brown outside and raw inside.',
          fix: 'The ghee was too hot. Keep it on medium-low heat and fry longer. Turn the khaja gently.',
        },
        {
          problem: 'The layers stuck together.',
          fix: 'The paste was too thin or missing in places. Spread it right to the edges. Cut with a sharp knife so that the layers stay open.',
        },
        {
          problem: 'The khaja turned soft after the syrup.',
          fix: 'The syrup was too thin, or you dipped it too long. Cook the syrup to one string. Dip for no more than 30 seconds.',
        },
      ],
      variations: [
        'Some cooks add a pinch of baking soda to the dough for extra puff, but temple cooks do not.',
        'Bihar’s khaja (Silao khaja) uses more layers of thinner dough with a drier paste. It is dipped in thicker syrup.',
        'A sugar-dusted version has no syrup. Roll the fried khaja in powdered sugar while it is still warm.',
        'For a lighter version, bake the khaja at 180°C for 25 minutes and brush it with ghee. Then dip it in syrup.',
        'Add a few saffron threads to the syrup for a festive golden coat.',
      ],
      tips: [
        'Fry slowly so that the inner layers cook before the outside turns dark.',
        'Spread the paste right to the edges, or the layers will stick.',
        'Use a sharp knife to cut the log. Press the knife down and do not drag it.',
        'Let the coated khaja dry fully on a rack before you store it.',
      ],
    },
  ],
}

export default recipe
