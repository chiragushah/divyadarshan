import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'appam',
  name: 'Unniyappam & Nei Appam',
  alsoCalled: 'Neyyappam · Sabarimala Appam · அப்பம்',
  category: 'Sweet',
  summary: 'Sweet fried rice-flour dumplings of Kerala and the Karthigai nei appam of Tamil Nadu.',
  meaning:
    'Unniyappam is a Kerala temple sweet. It is round, dark brown and a little crisp outside. It is made from rice, jaggery, ripe banana and coconut pieces. It is fried in an iron pan with round cups, called an unniyappa chatti. In Kerala temples it is offered to Bhagavathy and Ganapati as vazhipadu. It is also one of the sweets linked to the Ayyappa pilgrimage season. The Tamil nei appam is offered on Karthigai Deepam, when rows of lamps are lit for Shiva and Murugan. It is a lighter cousin, fried in ghee. It is made from rice flour, jaggery and banana, and dropped by the spoonful into hot ghee. Both are made from the same few ingredients. But the method, the shape and the way of offering are different. Unniyappam is cooked in separate round cups. Nei appam is dropped into the ghee and takes its own shape. This is why the same festival food tastes so different on the two sides of the Western Ghats.',
  variants: [
    {
      id: 'kerala-unniyappam',
      region: 'Kerala',
      culture: 'Malayali households and Sabarimala devotees',
      title: 'Unniyappam',
      intro:
        'This is a thick batter of rice flour, ripe banana, jaggery, coconut bits and cardamom. It is fried in ghee or coconut oil in an appakkara (a pan with round cups).',
      story:
        'Unniyappam is one of the most loved sweets of Kerala. The name comes from “unni”, meaning small or little one, and “appam”. People say the sweet is named for its small, round shape. In Kerala temples it is traditionally offered as a vazhipadu (a paid offering) to Ganapati, Bhagavathy and Shastha (Ayyappa). In the Sabarimala season it is one of the sweets linked to the pilgrimage.\n\nThe batter is the heart of the dish. Raw rice is soaked and ground coarse (a little grainy). It is mixed with mashed ripe bananas and melted jaggery. Cardamom, dry ginger and cumin give it taste. A handful of coconut bits fried in ghee also goes in. Kerala cooks like small, very sweet bananas such as njalipoovan. These bananas melt into the batter and make it smell nice. The batter is rested for several hours. This lets the rice soften and the tastes mix. Some families let it ferment (turn slightly sour) very mildly. Others add a pinch of baking soda or rice flour to make it light.\n\nIt is fried in a special cast-iron pan with round hollows, called an appakkara or unniyappa chatti. Each hollow is filled with a little ghee or coconut oil. Frying in a hollow gives the unniyappam its round shape and its dark, crisp crust. The centre stays soft, almost like a custard. Temples cook it in large amounts in bronze vessels. The home version is made in the same way. It is always made for Onam, Vishu and Ashtami Rohini.',
      serves: '20 appams',
      prep: '20 min + 2 hrs resting',
      cook: '25 min',
      equipment: [
        'Unniyappa chatti (appakkara) — a cast-iron pan with 7–12 round hollows. If you do not have one, use a non-stick paniyaram pan',
        'Wet grinder or strong blender — the rice must be ground to a coarse, slightly grainy paste, not a smooth batter',
        'Small frying pan — to fry the coconut bits in ghee until golden',
        'Long skewer or thin wooden stick — to turn each appam in its hollow without breaking it',
        'Strainer and clean cloth — to strain the jaggery syrup',
      ],
      ingredients: [
        {
          group: 'Batter',
          items: [
            '1 cup (200 g) raw rice — unakkalari or any short-grain raw rice. It is soaked and ground coarse. This gives the batter its well-known thickness',
            '2 ripe Njalipoovan bananas (or any small, very ripe banana) — about 150 g. The recipe needs their sweetness and smell. Spots on the skin mean they are ready',
            '3/4 cup (150 g) jaggery, melted and strained — dark Kerala jaggery gives the colour. Melt it in 1/3 cup water and strain out the sand',
            '1/4 cup (25 g) coconut pieces (thenga kothu) — small cubes of fresh coconut, fried in ghee until golden for a nutty bite',
            '1 tsp sesame seeds — black or white. They add a small crunch and a roasted smell',
            '1/2 tsp cardamom powder — freshly ground, so that the batter smells nice',
            '1/4 tsp dry ginger powder — adds gentle warmth and balances the sweetness',
            '1/4 tsp cumin powder (optional) — a traditional touch in many Kerala homes',
            'A pinch of baking soda and 1/4 tsp salt — the soda makes the inside a little lighter. The salt brings out the sweetness',
          ],
        },
        {
          group: 'For frying',
          items: [
            '4 tbsp ghee or coconut oil, plus more as needed — ghee gives a richer taste. Coconut oil is the more traditional Kerala fat',
          ],
        },
      ],
      mise: [
        'Wash the rice and soak it for 4 hours. Then drain it well in a colander (a bowl with holes) for 15 minutes. No extra water should get into the batter.',
        'Melt the jaggery in 1/3 cup water on low heat. Strain it through a cloth and cool it until it is just warm.',
        'Fry the coconut pieces in 1 tsp ghee until pale golden and set them aside.',
        'Heat the appakkara on low flame for a minute, so that it is warm before you add the fat.',
      ],
      method: [
        {
          title: 'Grind the rice coarsely',
          text: 'Put the drained rice and the peeled bananas in a wet grinder or strong blender. Add just 2–3 tablespoons of the jaggery syrup. Grind in short bursts and scrape down the sides. Stop when you get a thick, coarse paste. It should look like fine semolina soaked in liquid, not a smooth batter.',
          why: 'A coarse grind gives unniyappam its well-known soft, slightly grainy inside. A fine grind makes it heavy and rubbery.',
          cue: 'The paste feels a little grainy between your fingers. When you drag a spoon through it, the line stays.',
        },
        {
          title: 'Mix in the jaggery and spices',
          text: 'Move the paste to a bowl. Stir in the remaining jaggery syrup, cardamom, dry ginger, cumin, salt and sesame seeds. Mix until smooth. Add the baking soda last and stir gently. The batter should be thick, like idli batter. It should drop slowly from the spoon.',
          why: 'Spices mixed in before resting give their taste to the whole batter. Baking soda added last keeps its power to make the appam rise during frying.',
          cue: 'The batter falls from a lifted spoon in a thick ribbon. The ribbon holds its shape for a moment and then sinks.',
        },
        {
          title: 'Rest the batter',
          text: 'Cover the bowl and let the batter rest for 2 hours at room temperature. On a cool day it can rest for up to 6 hours. Do not put it in the fridge. Stir once after resting. If needed, add 1–2 tbsp of water to make it the right thickness.',
          why: 'Resting lets the coarse rice soften and soak up the jaggery. Then the appams cook evenly. They taste full and not raw.',
          cue: 'Tiny bubbles appear on the surface. The batter has a sweet smell of banana and jaggery, and it is not sour.',
        },
        {
          title: 'Add the fried coconut',
          text: 'Just before frying, add the fried coconut pieces to the batter, along with the ghee they were fried in. Mix gently. The coconut should be spread evenly, and the air should stay in the batter.',
          why: 'Adding the coconut at the last minute keeps the pieces crisp. It stops them from soaking up water and turning soft.',
          cue: 'You see small golden bits of coconut all through the batter.',
        },
        {
          title: 'Heat the appakkara',
          text: 'Place the appakkara on medium-low heat. Put about 1/2 tsp of ghee or coconut oil into each hollow. Let it heat for 1–2 minutes until the fat is hot and moves like water. Keep the heat steady. Too much heat burns the jaggery. Too little heat makes the appams oily.',
          why: 'Fat that is hot enough cooks the outside of the batter at once and makes the crisp crust. Cold fat makes the batter spread and soak up oil.',
          cue: 'A drop of batter put into a hollow sizzles gently and rises within seconds.',
        },
        {
          title: 'Pour and fry the first side',
          text: 'Fill each hollow about three-quarters full with batter. Cook on medium-low heat for 3–4 minutes without touching. Stop when the underside is dark golden-brown and the edges lift easily from the pan. The top will still look wet.',
          why: 'Batter grows as it cooks. A hollow filled three-quarters leaves room for it to rise. The appams stay round and do not spill over.',
          cue: 'The edges turn dark brown and look a little crisp. Bubbles appear on top.',
        },
        {
          title: 'Turn and finish',
          text: 'Use the skewer to turn each appam over gently. If the hollow is dry, add a few drops of ghee on the sides. Cook the second side for 3–4 minutes. Turn once more if needed. The appam should be evenly dark golden-brown all over.',
          why: 'Turn only when the first side is set. This stops the appams from breaking or cooking unevenly. Cooking the second side in fat gives an even crust.',
          cue: 'A skewer pushed into the centre comes out clean. The appam sounds a little crisp when you tap it.',
        },
        {
          title: 'Drain and cool',
          text: 'Lift the appams out with the skewer. Place them on a tissue or wire rack in a single layer. Wipe the hollows, add fresh fat and do the same with the rest of the batter. Let the appams cool for at least 10 minutes before serving.',
          why: 'Cooling makes the crust firm. If you pile them up hot, the steam stays inside and makes them soft and wet.',
          cue: 'The crust is crisp. The inside is soft, moist and cooked through.',
        },
      ],
      offering: 'It is offered to Ayyappa and Bhagavathy, and given to the pilgrims.',
      ritual: [
        'Make the unniyappam only after a bath, in a clean kitchen, with a lamp lit in the puja room. Use fresh batter and fresh fat for each batch.',
        'Place a handful of fresh appams on a clean banana leaf or in a bronze plate. Set it in front of the deity, with fruit and flowers. Light a lamp. If your family follows the custom, chant Ganapati or Ayyappa names before offering.',
        'Offer the appams in odd numbers: 3, 5, 7 or 9. Leave them before the image for as long as the prayer lasts or the lamp burns.',
        'Give them out as prasad, first to elders and children, and share them with neighbours. Pilgrims who have kept the vratham often carry appam home in a leaf packet.',
      ],
      serving:
        'Serve warm or at room temperature, two or three appams per person. Serve them with a cup of hot tea, or on their own as a snack. At festivals they are eaten along with payasam and banana chips. They are best on the day they are made, when the crust is crisp.',
      storage:
        'Store in an airtight container for up to 3 days at room temperature. Before serving, make them crisp again in a dry pan on low heat for 2 minutes. You can keep the batter in the fridge for up to 1 day. Bring it back to room temperature before frying.',
      troubleshooting: [
        {
          problem: 'The appams are raw or sticky in the centre.',
          fix: 'The heat was too high or the batter was too thin. Lower the flame and cook for longer. Thicken the batter with a spoon of rice flour.',
        },
        {
          problem: 'They are very oily.',
          fix: 'The fat was not hot enough when the batter went in. Heat the appakkara well and use only 1/2 tsp of fat per hollow.',
        },
        {
          problem: 'The appams are hard and heavy.',
          fix: 'The rice was ground too fine or the batter was mixed too much. Grind coarsely and mix gently. Also check that the baking soda is fresh.',
        },
        {
          problem: 'The appams stick to the pan.',
          fix: 'The pan was not seasoned (rubbed with oil and heated) or not hot enough. Season an iron appakkara with oil and heat it before adding batter. Use a thin skewer to loosen the edges.',
        },
      ],
      variations: [
        'Some families use wheat flour or rice flour in place of half the rice to save time. The appam is softer and less grainy.',
        'Add 1 tbsp of grated fresh coconut to the batter and leave out the fried pieces. This gives a lighter, moister appam.',
        'For a vegan version, use coconut oil for frying. The appam stays the same, because it has no milk products.',
        'In some temples the appam is made with rice flour (not soaked rice), melted jaggery and no banana. It is firmer and keeps longer.',
        'Jain households and those who do not use banana sometimes make the batter with sweetened coconut milk in place of banana. This is a home change and not a temple custom.',
      ],
      tips: [
        'The batter should be thick, not runny. It must hold its shape in the cup.',
        'Keep the heat at medium-low. Jaggery burns quickly and tastes bitter.',
        'Use very ripe bananas. Bananas that are not ripe make the appam taste floury.',
        'Do not fill the hollows to the top. The batter rises as it cooks.',
      ],
      differs: 'Banana and coconut, fried in appakkara.',
    },
    {
      id: 'tamil-nei-appam',
      region: 'Tamil Nadu',
      culture: 'Tamil Shaiva households — Karthigai Deepam',
      title: 'Nei Appam',
      intro:
        'This is a soft, brown and sweet appam fried in ghee. It is made of rice flour, jaggery and banana. It is offered with pori urundai on Karthigai Deepam.',
      story:
        'Nei appam means “ghee appam”. It is a traditional offering of Karthigai Deepam in Tamil Nadu. This is the festival of lights, held on the full-moon day of the month of Karthigai (November–December). On this evening, rows of clay lamps are lit at the entrance of every home and temple. They remember the endless column of fire in which Shiva appeared. Special foods are offered to the lamps. These include nei appam, pori urundai and adai.\n\nThe appam is simple and quick. Rice flour, powdered jaggery, a ripe banana, grated coconut and cardamom are mixed to a thick batter. The batter is dropped by the spoonful into hot ghee. It is not cooked in a pan with cups like the Kerala unniyappam. So each appam has a free, slightly uneven edge. The rim is crisp and has small holes like lace. The centre is soft and moist. The name comes from the ghee in which it is fried. A good nei appam is rich but not oily.\n\nTamil families often make it on the afternoon of Karthigai Deepam. At that time the house is being cleaned and the lamps are being filled with oil. It is offered to Shiva, Murugan and the household deities with the first of the lamps. It is shared with neighbours who come to see the lamps. In many homes a plate is also kept aside for the family’s ancestors.',
      serves: '15 appams',
      prep: '15 min + 30 min resting',
      cook: '20 min',
      equipment: [
        'Small deep kadai or iron pan — in a deep pan the appam floats in ghee and puffs evenly',
        'Slotted spoon or flat strainer — to lift the appams out and drain the ghee',
        'Mixing bowl and whisk — to get a smooth batter with no lumps',
        'Small ladle or round measuring spoon — drops appams of the same size, so that they cook evenly',
        'Strainer and clean cloth — to strain the jaggery syrup',
      ],
      ingredients: [
        {
          items: [
            '1 cup (150 g) rice flour — fine and dry. Flour freshly ground from raw rice is best. Old flour gives a dull taste',
            '2 tbsp (15 g) wheat flour — makes the appam softer and helps it hold its shape',
            '3/4 cup (150 g) jaggery — melted in 1/2 cup water and strained. Use fresh jaggery with no chemical smell',
            '1 ripe banana (about 80 g), mashed — adds sweetness and makes the appam soft. The riper, the better',
            '2 tbsp grated fresh coconut — or thin coconut slivers fried in ghee for a nuttier appam',
            '1/2 tsp cardamom powder — freshly ground, for a nice smell',
            'A pinch of salt — brings out the sweetness',
            'Ghee for deep frying, about 1 cup (240 ml) — enough to be 3 cm deep. Ghee gives the name and the taste. You can use refined oil in its place',
          ],
        },
      ],
      mise: [
        'Melt the jaggery in 1/2 cup water on low heat. Strain it through a cloth and cool it completely to room temperature.',
        'Mash the banana to a smooth paste with a fork.',
        'Measure out the flours and sift them together to remove lumps.',
        'Line a plate with a tissue or clean cloth. Keep it near the stove for the cooked appams.',
      ],
      method: [
        {
          title: 'Mix the dry ingredients',
          text: 'Put the rice flour, wheat flour, cardamom powder and salt in a mixing bowl. Whisk lightly for about a minute with a dry whisk or fork. The cardamom and salt should spread evenly through the flour. Any small lumps should break up.',
          why: 'If the salt and cardamom are spread evenly, no part of the finished appam has too much of them.',
          cue: 'The flour is the same colour all over, with no streaks. It has a light smell of cardamom.',
        },
        {
          title: 'Add banana and coconut',
          text: 'Add the mashed banana and grated coconut to the flour. Rub them in with your fingertips. The mixture will turn lumpy and moist, like wet sand. This step coats the flour with banana, and that makes the batter softer.',
          why: 'If you rub in the banana first, the batter does not form dry lumps when you add the jaggery water.',
          cue: 'The mixture forms soft, moist crumbs. They stick together when you squeeze them.',
        },
        {
          title: 'Add the jaggery water',
          text: 'Pour in the cooled jaggery syrup a little at a time, and whisk all the time. Add only as much as you need to get a thick batter that drops from the spoon, like a thick pancake batter. Use no more than 3/4 of the syrup at first. Add the rest only if needed.',
          why: 'Some rice flour soaks up more liquid and some less. If you add the syrup slowly, the batter does not become thin. A thin batter spreads in the ghee.',
          cue: 'The batter slides off the spoon in a thick, slow ribbon. It leaves a line on the surface for 2–3 seconds.',
        },
        {
          title: 'Rest the batter',
          text: 'Cover the bowl and let the batter rest for 30 minutes at room temperature. The flour soaks up the liquid and the batter gets a little thicker. Stir gently before frying. If it has become too thick to drop from the spoon, add 1–2 tsp water.',
          why: 'Resting lets the rice flour soak up water fully. Then the appam cooks through and is soft inside. It does not taste of raw flour.',
          cue: 'The batter looks shiny and thicker. There are no patches of dry flour.',
        },
        {
          title: 'Heat the ghee',
          text: 'Heat the ghee in the kadai on medium heat for 3–4 minutes. To test, drop in a tiny bit of batter. It should sink, then float up in 3–4 seconds with gentle bubbles. Lower the heat to medium-low before frying.',
          why: 'Ghee that is too hot burns the jaggery before the centre cooks. Ghee that is too cool makes flat, oily appams.',
          cue: 'The test drop rises slowly. Tiny bubbles form around its edges, and it does not turn dark.',
        },
        {
          title: 'Drop the batter',
          text: 'Use a small ladle or round spoon. Carefully drop 2 tablespoons of batter into the ghee and let it spread on its own. Fry 3–4 appams at a time, and do not fill the pan too much. Do not move them for the first minute, so that they can set.',
          why: 'Appams break if you move them too early. Too many appams in the pan cool the ghee and make them oily.',
          cue: 'The appam puffs up and floats. A ring with small holes, like lace, forms around its edge.',
        },
        {
          title: 'Flip and brown',
          text: 'After about 1½ minutes, turn each appam over gently with the slotted spoon. Fry the other side for another 1½–2 minutes. Turn once more if needed. Both sides should be deep golden-brown. The centre should spring back when you press it lightly.',
          why: 'Frying on both sides cooks the thick centre. The sugar in the jaggery gives the well-known brown, sweet colour.',
          cue: 'The appam is deep brown and crisp at the edge. It feels light and a little springy when you lift it.',
        },
        {
          title: 'Drain and serve',
          text: 'Lift the appams out and let the extra ghee drip back into the pan. Place them on the plate lined with tissue. Fry the rest of the batter a few appams at a time. Change the heat as needed to keep it at medium-low. Serve warm or at room temperature.',
          why: 'Draining stops the appams from being oily. Frying a few at a time keeps the ghee at a steady heat, so they cook evenly.',
          cue: 'The surface looks dry and shiny, not wet with ghee.',
        },
      ],
      offering: 'It is offered with pori urundai when the Karthigai lamps are lit.',
      ritual: [
        'Make the nei appam on the afternoon of Karthigai Deepam. First clean the house and fill the lamps with oil or ghee.',
        'At dusk, place the appams on a banana leaf in front of the lit lamps and the image of Shiva or Murugan. Place pori urundai, fruit, flowers and betel leaf with them.',
        'Offer camphor aarti. Chant the Karthigai Deepam prayers or Shiva stotras as your family custom says. Leave the offering there for the time of the prayer.',
        'Give out the appams as prasad, first to children and elders. Then give them to neighbours who visit to see the lamps.',
      ],
      serving:
        'Serve warm, two or three appams per person, on a banana leaf or small plate. They are eaten as a festival snack with pori urundai. A cup of hot milk or tea often goes with them.',
      storage:
        'They are best eaten on the day they are made. Store leftover appams in an airtight tin for up to 2 days at room temperature. Warm them in a dry pan for a minute to make the edges crisp again.',
      troubleshooting: [
        {
          problem: 'The appams spread flat in the ghee.',
          fix: 'The batter is too thin. Add 1–2 tbsp of rice flour and rest it for 10 minutes. Then try again.',
        },
        {
          problem: 'They are dark on the outside but raw inside.',
          fix: 'The ghee was too hot. Lower the heat to medium-low. Make the appams a little smaller, so that the centre cooks through.',
        },
        {
          problem: 'The appams are hard and tough.',
          fix: 'The batter had too much flour or was mixed too much. Use the measured amount and whisk only until smooth. Add the banana to make them soft.',
        },
        {
          problem: 'Bubbles burst and the ghee splashes.',
          fix: 'There is water in the batter or on the spoon. Make sure the jaggery syrup is fully cooled and your spoon is dry.',
        },
      ],
      variations: [
        'Some homes use only rice flour and no wheat flour. The appam is crisper but less soft.',
        'Add 1 tbsp of roasted sesame seeds or a few fried coconut pieces to the batter for more taste and crunch.',
        'Some families cook the appams in a paniyaram pan with a little ghee in each hollow. This uses less ghee and gives rounder appams. The taste is similar, but the edges are not like lace.',
        'For a vegan version, use coconut oil for frying. For a lighter version, shallow-fry in 2 tbsp ghee and turn often.',
        'Use palm jaggery (karuppatti) in place of half the jaggery. It gives a deeper, earthy taste, common in some southern districts.',
      ],
      tips: [
        'Keep the oil at medium heat, so that the inside cooks.',
        'Strain the jaggery syrup, or the appam will have sand in it.',
        'Use a ripe banana. It gives sweetness and keeps the appam soft.',
        'Fry a few at a time, so that the ghee stays at a steady heat.',
      ],
      differs: 'Deep-fried in ghee, no appakkara.',
    },
  ],
}

export default recipe
