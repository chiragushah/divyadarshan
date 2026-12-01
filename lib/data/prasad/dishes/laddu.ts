import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'laddu',
  name: 'Laddu',
  alsoCalled: 'Boondi Laddu · Motichoor · Tirupati Laddu · लड्डू',
  category: 'Sweet',
  summary: 'Hanuman’s boondi laddu and the Tirupati-style temple laddu.',
  meaning:
    'The laddu is the sweet offered most widely in India. It is round, it stays good for days, it travels well, and it is easy to share among thousands of devotees. Hanuman temples in the north offer boondi laddu. Boondi are tiny fried drops of gram-flour batter. They are soaked in sugar syrup and pressed into balls. This is the sweet of Tuesdays and Saturdays and of Hanuman Jayanti. At Tirumala, the laddu of the Sri Venkateswara temple is a very different sweet. It is larger, with crisper boondi, kalkandu, cashews, raisins and a lot of ghee. It is made in the temple kitchen (the potu) and given to pilgrims. It is the most valued prasad in the country. Both laddus come from the same basic skill. You fry boondi to the right size, and you bind it with sugar syrup cooked to exactly the right stage.',
  variants: [
    {
      id: 'north-boondi',
      region: 'North India',
      culture: 'Hanuman temples; Hanuman Jayanti',
      title: 'Boondi Laddu',
      intro:
        'These are tiny golden drops of gram-flour batter, fried in ghee or oil. They are soaked in a one-string syrup that smells of saffron, and then pressed by hand into round laddus. The laddu is light and sticky and smells nice.',
      story:
        'Walk through any Hanuman temple on a Tuesday or Saturday in Delhi, Varanasi or Jaipur. You will find a stall outside that sells boondi laddu in leaf bowls. The sweet is so closely linked to Hanuman that it is simply called Hanuman ji ka prasad. Devotees offer it and take it back blessed. They share it with everyone they meet on the way home.\n\nThe skill is in the boondi. The batter is dropped through a jhara (a ladle with holes) into hot fat. There each drop puffs up into a small round pearl. The pearls are lifted out before they turn crisp. While still warm, they are stirred into a sugar syrup that has cardamom, saffron and sometimes a little kewra. They soak up the syrup and become soft. When pressed by hand they stick to each other and form a laddu.\n\nHalwais measure everything by eye and touch. They judge the thickness of the batter and the heat of the fat. Most of all they judge the stage of the syrup. Home cooks can learn the same signs. The recipe below teaches each one. Then the laddu comes out soft and smells nice, and it is not hard or powdery.',
      serves: '16–18 laddus (about 40 g each)',
      prep: '25 min',
      cook: '45 min',
      equipment: [
        'Wide, heavy kadai — wide enough for the fat to be 4–5 cm deep and for the boondi to fry in a single layer',
        'Boondi jhara (ladle with holes) with holes of 3–4 mm — makes round drops. A normal slotted spoon with larger holes makes tails and flat pieces',
        'Heavy saucepan for the syrup — thin pans burn the sugar',
        'Slotted spoon or skimmer — to lift the boondi out of the fat cleanly',
        'Large wide plate or tray — to hold the soaked boondi while it cools enough to shape',
        'Cooking thermometer (optional) — useful for the fat at about 170 degrees Celsius and for the syrup',
      ],
      ingredients: [
        {
          group: 'Boondi batter',
          items: [
            '1 cup (110 g) fine besan (gram flour) — use fresh, sieved besan. Old besan has a stale smell that goes into the laddu',
            '3/4 cup (180 ml) water, approximately — add little by little. The exact amount depends on the besan, so judge the batter by how it flows and not by measure',
            'A pinch of baking soda — optional, for slightly lighter pearls. Too much makes them dark and bitter',
            'A few drops of orange-yellow food colour or a pinch of turmeric — optional, for the traditional golden colour',
            'Ghee or refined oil, about 500 ml, for deep-frying — ghee gives the best taste. Many temples use a mix of ghee and oil to save cost',
          ],
        },
        {
          group: 'Sugar syrup',
          items: [
            '3/4 cup (150 g) sugar — plain white sugar gives a clear syrup that sets cleanly',
            '1/2 cup (120 ml) water — enough to melt the sugar fully and give it time to reach the right stage',
            '1/4 tsp cardamom powder — from freshly ground seeds, for a nice smell',
            '8–10 saffron strands, soaked in 1 tbsp warm milk — gives colour and a nice smell. Soak for 10 minutes before adding',
            '1 tsp lemon juice — a few drops stop the syrup from turning into sugar grains',
          ],
        },
        {
          group: 'Add-ins',
          items: [
            '1 tbsp melon seeds (char magaz) — the traditional crunch and richness',
            '1 tbsp chopped cashews and raisins, lightly fried in ghee — optional, for a richer laddu',
            '1 tbsp ghee, warmed — to grease the palms. This makes shaping easier and stops the laddu from drying',
          ],
        },
      ],
      mise: [
        'Sieve the besan twice to remove lumps. This decides if the boondi comes out round or with rough edges.',
        'Make the batter first and let it rest for 10 minutes, so that the besan soaks up the water fully.',
        'Soak the saffron in warm milk. Measure the cardamom, melon seeds and nuts into small bowls.',
        'Keep the jhara, the slotted spoon and a wide plate lined with a paper towel next to the stove.',
        'Make the syrup only when the boondi is nearly all fried. Then both are ready at the same time.',
      ],
      method: [
        {
          title: 'Make the boondi batter',
          text: 'Sieve the besan into a bowl. Add the water a little at a time. Whisk with a wire whisk or fork for 3–4 minutes, until smooth. Add the pinch of baking soda and the colour, if you are using them. The batter should be thin and flowing, like a thin pancake batter. It should fall from the whisk in one long stream without a break. Rest it for 10 minutes.',
          why: 'A batter that is too thick will not pass through the holes, and it gives long tails. A batter that is too thin makes flat, weak pearls. Resting lets the besan soak up water, so the pearls hold together in the fat.',
          cue: 'The batter coats the back of a spoon in a thin, even layer. It drips in a steady stream with no lumps. To test, drop a spoonful into hot fat. It should form a round pearl and rise in a few seconds.',
        },
        {
          title: 'Heat the fat to the right temperature',
          text: 'Pour the ghee or oil into the kadai until it is 4–5 cm deep. Heat it on medium. After 4–5 minutes, put a small drop of batter into it. It should sink for a second and then rise gently with a sizzle. If it rises at once and browns, the fat is too hot. If it sinks and stays down, the fat is too cool.',
          why: 'At about 170 degrees Celsius the drops puff up and set quickly, and they do not soak up too much fat. Cool fat makes oily, flat boondi. Very hot fat browns them before they cook inside.',
          cue: 'A test drop rises within 2 seconds and sizzles steadily. It turns pale gold, not brown, in about 30 seconds.',
        },
        {
          title: 'Fry the boondi in batches',
          text: 'Hold the jhara about 10 cm above the fat. Pour 3–4 tablespoons of batter on it. Tap the rim with a spoon so that the drops fall evenly. Fry for 45–60 seconds, until the boondi floats and the bubbles around it calm down. Lift it out with the slotted spoon while it is still pale gold and soft. Fry the rest in batches the same way. Do not crowd the pan.',
          why: 'Boondi for laddu must be soft and not crisp, so that it can soak up the syrup. If you fry it until crisp, it stays hard and the laddu will not hold together.',
          cue: 'The pearls are pale yellow and round. They feel slightly soft when pressed. They do not crackle or turn brown. The sizzling sound gets softer as they cook.',
        },
        {
          title: 'Cook the syrup to one-string consistency',
          text: 'Put the sugar and water in a heavy pan. Heat on medium and stir until the sugar melts. Add the lemon juice and let it boil for 5–6 minutes without stirring. Now test for one-string thickness. Take a drop of syrup between your thumb and first finger and slowly pull them apart. A single thin thread should form between them. Add the saffron milk and cardamom, and switch off the heat.',
          why: 'One-string syrup has enough sugar to stick the pearls together without making them hard. A thinner syrup makes soggy laddus that you cannot shape. A thicker syrup sets into hard candy around the boondi.',
          cue: 'Test the hot syrup with care. Let a drop cool on a spoon first. It forms a single thread that holds for a second and then breaks. The bubbles are small, slow and shiny.',
        },
        {
          title: 'Soak the boondi in the syrup',
          text: 'Add the fried boondi to the warm syrup. The syrup should not be boiling hot. Stir gently with a spoon for 1 minute, so that every pearl is coated. Cover and rest for 10–15 minutes. By then the boondi has soaked up the syrup, and the mixture is sticky but not wet.',
          why: 'The pearls are full of tiny holes. They soak up the warm syrup and turn soft. Boiling hot syrup makes them mushy. Cold syrup does not soak in and leaves them hard.',
          cue: 'No loose syrup collects at the bottom. The pearls look fat and shiny. They stick together a little when pressed.',
        },
        {
          title: 'Add the nuts and mash lightly',
          text: 'Add the melon seeds, fried cashews and raisins. With the back of a spoon, roughly mash a small part of the boondi (about a quarter). This brings out its starch, and the starch helps the laddu to hold together. Mix everything gently.',
          why: 'Crushing some pearls gives a sticky paste that binds the laddu. Leaving most of them whole keeps the well-known feel of whole boondi in the laddu.',
          cue: 'The mixture holds together when you squeeze a handful in your fist. It has both whole pearls and a sticky paste.',
        },
        {
          title: 'Shape the laddus',
          text: 'Work while the mixture is still warm. Grease your palms with a little warm ghee. Take a portion of about 40 g and press it firmly between your palms. Roll it into a ball, turning it for 10–15 seconds. Place it on a plate. If the mixture cools and cracks, warm it for 10 seconds in the microwave or over a double boiler (a bowl set over a pan of hot water).',
          why: 'Warm sugar is still soft and easy to shape. As it cools it sets, and then the laddu will not hold together. Firm pressing closes the gaps between the pearls. Gaps would make the laddu crumble.',
          cue: 'The laddu is round and shiny. It holds its shape when you lift it, and no pearls fall off.',
        },
        {
          title: 'Set and rest',
          text: 'Leave the laddus uncovered on the plate for 1–2 hours, until they are set and dry on the outside. Do not stack them. Then keep them in an airtight box. Or offer them fresh to the deity and the family without delay.',
          why: 'While the laddu sets, the syrup finishes its work. The outside becomes firm and the inside stays soft. If you pack them too early, they stick together.',
          cue: 'The outside feels dry and not sticky. The laddu keeps its shape when you press it gently.',
        },
      ],
      offering:
        'It is offered at Hanuman temples on Tuesdays and Saturdays, and on Hanuman Jayanti. It is offered in odd numbers (1, 5, 11, 21), after a ghee lamp is lit.',
      ritual: [
        'Take a bath and wear clean clothes before cooking. Do not taste the laddu while making it. It is made for the deity first.',
        'Place the laddus on a clean plate or a banana leaf before the image of Hanuman. Add a few tulsi leaves (if your family tradition uses them) and a small ghee lamp.',
        'Light the incense and the lamp. Chant the Hanuman Chalisa or a short prayer such as “Om Hanumate Namah”. Offer the plate with both hands, in odd numbers: 1, 5, 11 or 21.',
        'Leave the plate for a few minutes in silence. Then show the lamp (aarti) and sprinkle a little water around the plate. This is a sign that the offering has been received.',
        'Share the laddus among family members and neighbours, starting with the eldest. If possible, offer some to cows, monkeys and children, as people see them as Hanuman’s own.',
        'By tradition, Hanuman prasad is eaten on the same day. If you take it to a temple, it is offered at the sanctum. Then it is given back to you blessed, to share.',
      ],
      serving:
        'Serve it fresh at room temperature, one laddu per person, on a leaf plate or in a paper bowl. It is eaten with the hands. Keep a few extra for visitors who come after the prayers. On a fast, people eat it after the offering is complete.',
      storage:
        'It stays good for 4–5 days at room temperature in an airtight steel container, and up to 2 weeks in the fridge. Bring it to room temperature before eating. If it is dry, warm it in the microwave for 8–10 seconds to soften it.',
      troubleshooting: [
        {
          problem: 'The boondi has long tails and is not round',
          fix: 'The batter is too thick, or the holes of the jhara are too large. Add a spoon of water to thin the batter. Hold the jhara higher above the fat.',
        },
        {
          problem: 'The boondi is flat and weak',
          fix: 'The batter is too thin, or the fat is too cool. Whisk in a spoonful of besan. Test the fat again before frying.',
        },
        {
          problem: 'The laddus will not bind and crumble',
          fix: 'The syrup was too thin, or the mix was too dry. Warm a little extra syrup and stir it in a spoon at a time. Shape again while warm.',
        },
        {
          problem: 'The laddus are hard like stones',
          fix: 'The syrup was cooked past one-string, or the boondi was fried crisp. Next time stop the syrup earlier and take the boondi out when it is pale gold.',
        },
        {
          problem: 'The syrup crystallised into grains',
          fix: 'It was stirred after boiling, or nothing sour was added. Add two spoons of hot water and a few drops of lemon juice. Heat it again gently and cook to one-string again.',
        },
      ],
      variations: [
        'Motichoor laddu: use a finer jhara so that the pearls are tiny, and use a slightly thinner syrup. The laddu is softer and breaks more easily.',
        'Add a drop of kewra water or rose water to the syrup in place of saffron, for a flower-like smell.',
        'Use jaggery syrup in place of sugar for a simple village-style, darker laddu. This is the custom in some village temples.',
        'For a vrat version, check your family’s rules. Some fasts do not allow gram flour. Then a laddu of kuttu or singhara flour is made in its place.',
        'To use less fat, bake the boondi on a tray. But it will not feel the same as the traditional one.',
        'Jain-friendly: there are no root vegetables, onion or garlic in it. Use ghee or oil from a source your family trusts, and do not serve it with any side dish that has onion.',
      ],
      tips: [
        'Learn the one-string test before you start. Practise it on a spoonful of sugar syrup.',
        'Use a thermometer if you have one. The fat should be at 165–175 degrees Celsius, and one-string syrup at about 108–110.',
        'Fry in small batches. If you crowd the pan, the fat cools down and the boondi turns oily.',
        'Shape the laddus while warm, but not hot. Wait 30 seconds if your hands burn.',
        'Make them the day before the festival. They taste better after the syrup settles.',
      ],
      differs: 'Light and sticky, and it smells of saffron. Shaped by hand.',
    },
    {
      id: 'tirupati',
      region: 'Andhra Pradesh (Tirumala-style)',
      culture: 'Sri Vaishnava; Venkateswara temple tradition',
      title: 'Tirupati-style Laddu',
      intro:
        'This is a larger, richer laddu with crisp boondi, kalkandu, cashews, raisins and plenty of ghee. It is a home version in the style of the Tirumala laddu. It is made smaller than the temple’s own laddu, which weighs about 160–180 g.',
      story:
        'The Tirupati laddu is probably the most famous temple prasad in India. It is made in the potu, the temple kitchen at Tirumala. The temple makes its main ingredients public. They are gram flour, sugar, ghee, cashews, raisins, sugar candy and cardamom. Almonds are also listed in the temple’s quantities for its large laddu. The laddu has had a Geographical Indication registration since 2009. Pilgrims stand in line for hours for darshan of Sri Venkateswara. The laddu is what they carry home for friends and neighbours.\n\nWe can say with confidence that it is different from the north Indian boondi laddu. It is bigger. According to the temple board, the standard temple laddu is about 160–180 g and the large one is about 700 g. The boondi is drier and crisper, not soft. Part of the sweetness comes from sugar candy (kalkandu). There is so much ghee that the laddu stays moist for days. A Tirupati laddu does not fall apart into pearls. It keeps its shape when you break it into pieces.\n\nThe recipe below is a home version in that style. It is built from what is publicly known about the ingredients. It will not taste exactly like the temple’s laddu. But it does give a rich laddu with a crisp bite and a strong taste of ghee. It is right for a Venkateswara puja at home.',
      serves: '10–12 home-size laddus (about 70 g each; the temple’s standard laddu is about 160–180 g)',
      prep: '30 min',
      cook: '60 min',
      equipment: [
        'Wide, heavy kadai — to fry the boondi and later to cook the syrup. A thick bottom stops burning',
        'Boondi jhara with slightly larger holes (about 4 mm) — gives bigger, crisper pearls than the north Indian laddu',
        'Small frying pan — to fry the cashews and raisins in ghee separately',
        'Mortar and pestle or a rolling pin — to crush the kalkandu (rock sugar) into small crystals',
        'Large wide steel plate (parat) — to mix the laddu mixture and cool it',
        'Slotted spoon — to lift the boondi out of the ghee',
      ],
      ingredients: [
        {
          group: 'Boondi',
          items: [
            '1 cup (110 g) fine besan — freshly sieved. It gives the cleanest, crispest pearls',
            '3/4 cup water, approximately — enough for a flowing batter. Add it little by little',
            'About 500 ml ghee for frying — the rich taste of ghee is the mark of this laddu. Part of the ghee is added back into the mix later',
          ],
        },
        {
          group: 'Sugar syrup',
          items: [
            '3/4 cup (150 g) sugar — white sugar, for a clean taste',
            '1/3 cup water — just enough to melt the sugar and reach the right stage',
            '1/2 tsp cardamom powder — freshly crushed. This is the well-known smell of the temple laddu',
            '1 tsp lemon juice, a few drops — stops the syrup from turning into sugar grains',
          ],
        },
        {
          group: 'Add-ins',
          items: [
            '2 tbsp kalkandu (rock sugar), coarsely crushed — gives crunchy sweet crystals all through the laddu',
            '2 tbsp cashew pieces — fried in ghee until golden, for crunch and richness',
            '2 tbsp raisins — fried in ghee until they swell, for chewy sweetness',
            '2 tbsp melted ghee, extra — keeps the laddu moist and helps it to hold together',
            '1 pinch edible camphor (pacha karpooram), optional — traditional in some South Indian sweets. Use a tiny amount, because the taste is very strong',
          ],
        },
      ],
      mise: [
        'Sieve the besan twice and make the batter early, so that it can rest for 10 minutes before frying.',
        'Crush the kalkandu roughly, to the size of rice grains. Use a mortar, or a rolling pin with the kalkandu inside a clean cloth.',
        'Fry the cashews and raisins separately in 1 tbsp of ghee. Then keep them aside.',
        'Warm the extra ghee so that it is melted when you need it.',
        'Get your shaping place ready, with a plate and a bowl of warm ghee for your palms.',
      ],
      method: [
        {
          title: 'Make the batter',
          text: 'Sieve the besan into a bowl. Add the water little by little and whisk until the batter is smooth and flows in a thin stream. Rest it for 10 minutes. Test it by dropping a little into hot ghee. It should form a round pearl.',
          why: 'The batter must be thin enough to pass through the holes. But it must be thick enough to hold a round shape. Resting lets the besan swell.',
          cue: 'The batter coats a spoon thinly and drips without a break and without lumps. A test drop rises and holds a round shape.',
        },
        {
          title: 'Heat the ghee',
          text: 'Heat the ghee in the kadai on medium heat to about 170 degrees Celsius. Drop a bit of batter in. It should rise to the top in 2 seconds with a steady sizzle. It should not brown at once.',
          why: 'At the right heat, the pearls cook all the way through and set without turning dark. Ghee burns more easily than oil, so watch it closely.',
          cue: 'The test drop floats within 2 seconds. There is a fine, steady stream of bubbles and no smoke from the ghee.',
        },
        {
          title: 'Fry the boondi until crisp',
          text: 'Hold the jhara 10 cm above the ghee and pour the batter through it, 3–4 tablespoons at a time. Fry for 90 seconds to 2 minutes, until the pearls turn golden and the sizzling calms down. Take them out with a slotted spoon and drain them on a paper towel. Do not fry until brown.',
          why: 'The Tirupati style uses crisper boondi than the north Indian laddu. This gives the laddu its special bite and lets it keep its shape.',
          cue: 'The pearls are light golden and crisp. They make a dry rustling sound when you stir them on the plate. If you crush one between your fingers, it snaps cleanly.',
        },
        {
          title: 'Fry the cashews and raisins',
          text: 'In a small pan, warm 1 tablespoon of ghee on low heat. Add the cashews and fry for 1–2 minutes until golden. Then fry the raisins for 20–30 seconds until they puff up. Take both out onto a plate at once.',
          why: 'Frying in ghee gives crisp, tasty nuts and fat, juicy raisins. Both burn quickly. Cashews, above all, turn from gold to brown in seconds.',
          cue: 'The cashews are light golden and smell nice. The raisins swell to double their size and float.',
        },
        {
          title: 'Cook the sugar syrup to a firm one-string',
          text: 'Put the sugar and water in a heavy pan. Heat on medium and stir until the sugar melts. Add the lemon juice, then boil for 6–7 minutes without stirring. To test, let a drop cool. Then pull it between your thumb and first finger. A thick single thread should form. For a firmer laddu, cook until the thread is just short of breaking. This is the lower edge of the soft-ball stage. Add the cardamom and switch off the heat.',
          why: 'This syrup is slightly firmer than in the north Indian version. It holds the larger, crisper pearls together. If it is too thin, the laddu falls apart. If it is too thick, the laddu turns hard.',
          cue: 'The syrup is thick and shiny. It forms a firm single thread that does not break at once. A drop in cold water makes a very soft, sticky ball.',
        },
        {
          title: 'Combine boondi, syrup and add-ins',
          text: 'In a wide steel plate, mix the crisp boondi with the crushed kalkandu, fried cashews and raisins. Pour in the warm syrup slowly while you mix gently with a spoon. Add 2 tablespoons of warm ghee, and the camphor if you are using it. Mix until every pearl is lightly coated. Do not mash.',
          why: 'Gentle mixing keeps the boondi whole and crisp. Adding ghee at this stage makes the mix shiny. It also stops the mix from drying out as it cools.',
          cue: 'The pearls are coated and shiny. There is no pool of syrup. The mix holds together when you press it in your fist.',
        },
        {
          title: 'Rest for five minutes',
          text: 'Cover the mixture and leave it for 5 minutes. The crisp boondi will soak up a little of the syrup. It will turn soft on the outside but stay crunchy in the middle.',
          why: 'This short rest lets the boondi soak up just the right amount of syrup. If you shape it at once, it is too wet. If you wait longer, it sets hard.',
          cue: 'The mixture feels warm and sticky. It holds together easily when pressed.',
        },
        {
          title: 'Shape the large laddus',
          text: 'Grease your palms with warm ghee. Take about 70 g of the mixture and press it firmly with both hands. Roll it into a large round ball, pressing steadily for 15–20 seconds. Place it on a plate. Work while the mixture is warm.',
          why: 'Large laddus of crisp boondi need more pressing to pack them tight. Warm syrup still binds. Cold syrup will not.',
          cue: 'The laddu is firm, round and shiny with ghee. No pearls fall off when you lift it.',
        },
        {
          title: 'Cool and set',
          text: 'Leave the laddus uncovered on a plate for 2–3 hours, until they are fully set. Then keep them in an airtight container. The taste is best after a day, when the ghee has spread evenly through the laddu.',
          why: 'As the laddu sets, the syrup hardens and binds it. The ghee spreads through the laddu.',
          cue: 'The outside is dry and smooth with a soft shine. The laddu keeps its shape when you press it gently.',
        },
      ],
      offering:
        'It is offered to Sri Venkateswara (Balaji) at home on Saturdays, and during Brahmotsavam and Vaikuntha Ekadashi pujas. It is offered after a ghee lamp is lit.',
      ritual: [
        'Cook with cleanliness and devotion. Take a bath first, tie your hair back and keep the kitchen pure. Do not taste while cooking. The laddu is made for the Lord.',
        'Set a clean plate or banana leaf before the image of Venkateswara (Balaji), with a few tulsi leaves. Place one or more laddus on it.',
        'Light a ghee lamp and incense. Chant “Om Namo Venkatesaya”, or say the Venkateswara Suprabhatam or Govinda namas (“Govinda! Govinda!”). Offer the plate with both hands.',
        'After the offering, show the lamp (aarti) and sprinkle a little water around the plate. Leave the laddu before the deity for a few minutes.',
        'Give out the prasad, starting with the eldest. Share it with neighbours, relatives and the poor. By tradition, pilgrims bring laddu home for those who could not travel.',
        'Do not call this the Tirumala prasad. It is a home offering in that style. The sacred laddu of Tirumala itself is received only from the temple.',
      ],
      serving:
        'Serve one large laddu per person, broken by hand into pieces, on a leaf plate or in a small steel bowl. Eat it after the offering, with water or warm milk. Wrap it in butter paper if you want to give it as a gift.',
      storage:
        'It stays good for 7–10 days at room temperature in an airtight container, because it has so much ghee. You can keep it in the fridge for up to 3 weeks. Bring it to room temperature before serving.',
      troubleshooting: [
        {
          problem: 'The laddu falls apart when you shape it',
          fix: 'The syrup was too thin, or there was too little of it. Warm a tablespoon of extra syrup or ghee and mix it in. Shape again while warm.',
        },
        {
          problem: 'The laddu is rock-hard',
          fix: 'The syrup was cooked too much. Next time stop at the lower end of one-string. To save this batch, break it up and wet it with a little warm ghee.',
        },
        {
          problem: 'The boondi is soft instead of crisp',
          fix: 'It was taken out of the ghee too early, or the fat was too cool. Fry longer until golden, and test the heat of the ghee first.',
        },
        {
          problem: 'The ghee tastes burnt',
          fix: 'The ghee got too hot. Fry on medium heat. Strain the ghee between batches to remove burnt bits.',
        },
        {
          problem: 'The laddus turn greasy',
          fix: 'Too much ghee was added at the end, or the boondi was not drained. Drain the boondi well on paper towels. Add the ghee a spoon at a time.',
        },
      ],
      variations: [
        'Add 1 tablespoon of thin strips of dried coconut, fried in ghee, for extra sweetness and crunch.',
        'Use jaggery syrup in place of sugar for a darker laddu with a deeper, earthy taste. Some South Indian temples do this.',
        'Add a pinch of nutmeg or dried ginger powder along with the cardamom for a warmer smell.',
        'Make smaller laddus of 30–40 g to share among many guests.',
        'For a nut-free version, leave out the cashews and use extra raisins and melon seeds.',
        'Jain-friendly: there are no root vegetables, onion or garlic in it. Leave out the camphor if your family does not use it in food.',
      ],
      tips: [
        'This is a home version in the Tirumala style. Do not call it the temple’s recipe.',
        'Use good ghee. It is the main taste and nothing can take its place.',
        'Fry the boondi until crisp, not soft. This is the main difference from the north Indian laddu.',
        'Use very little edible camphor, or leave it out. Even a little too much hides the taste of the sweet.',
        'Shape the laddus while warm. A cold mixture will not hold together.',
      ],
      differs: 'Larger, with crisper boondi. It has kalkandu and cashews and a lot of ghee.',
    },
  ],
}

export default recipe
