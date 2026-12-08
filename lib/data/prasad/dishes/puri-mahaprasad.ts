import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'puri-mahaprasad',
  name: 'Puri Mahaprasad',
  alsoCalled: 'Anna Mahaprasad · Abadha · ମହାପ୍ରସାଦ',
  category: 'Full offering (bhog menu)',
  summary: 'The sacred meal of the Jagannath temple. It has rice, dalma, khechudi, kanika and khaja.',
  meaning:
    'People say the Mahaprasad of Puri is cooked in the largest kitchen in the world. It is cooked in earthen pots stacked seven high on wood fires. The food is offered to Jagannath, and Goddess Vimala accepts it. For this reason the Mahaprasad is held to be pure for everyone, whatever their caste. The Abadha is the food made every day. During Rath Yatra it is offered at the chariots.\n\nThe tradition is a set of rules as much as a menu. The temple kitchen (Rosha Ghara) uses only old vegetables. These were grown in India before the crops of the New World (the Americas) arrived. So there is no potato, tomato, cauliflower, onion or garlic, and not much chilli. Everything is cooked in new earthen pots, on wood fires. The water comes from two wells beside the kitchen. At home, you do not need to copy the temple’s 56-item spread. The aim is to cook a plain, gentle plate that smells nice, in the same spirit.',
  variants: [
    {
      id: 'odisha-puri',
      region: 'Odisha (Puri)',
      culture: 'Jagannath temple — Rath Yatra and daily bhog',
      title: 'Abadha plate — Rice, Dalma, Khechudi, Kanika, Saga and Santula',
      intro:
        'This is a pure-vegetarian meal. It has plain rice, khechudi, dalma, a sweet-smelling kanika, a green saga bhaja and a light santula (vegetable stew). It has no onion, no garlic, no tomato, no potato and no cauliflower: the temple traditionally keeps out vegetables that reached India later. This home version lists a few common vegetables; leave them out to stay closer to the temple.',
      story:
        'The Abadha is the daily meal of Lord Jagannath at Puri. Each day the Lord is offered several meals. The day’s bhog begins with the early Gopala Vallabha. Then come Sakala Dhupa, Madhyahna Dhupa and the evening and night offerings. The Abadha is the cooked meal with rice. Later it is sold in the Ananda Bazaar beside the temple. Pilgrims of every caste sit together on the ground and eat it from the same leaf plates. They do this because the food is what the Lord himself has left. It is called “Mahaprasad”, which means greater than prasad.\n\nThe kitchen is famous in stories. It has hundreds of cooks (suaras) and more than a hundred hearths. The food is cooked in pots stacked one above the other on a wood fire. People believe that the pot at the very top cooks first. The cooks work in a state of ritual purity. The dishes are first offered to Jagannath and then to Goddess Vimala. Only then do they become Mahaprasad.\n\nThe plate given here is a version for the home. It keeps the three rules of the temple. The first is plain, gentle tastes. The second is to use only old-world vegetables. The third is the slow patience of a wood fire. At home this means a heavy earthen or thick-bottomed pot on low heat. Kanika, a sweet rice that smells nice, is a special item of the Abadha. Santula and Saga are the everyday vegetable dishes of an Odia household.',
      serves: '5–6 people',
      prep: '45 min',
      cook: '1 hr 15 min',
      equipment: [
        'Earthen pots (handi) of about 2 litres, one for each dish if you have them — clay gives the smoky, sweet smell of the temple food. Prepare new pots by soaking them in water overnight and rubbing them with oil',
        'A heavy-bottomed pot with a lid, if you have no clay pots — thin pans burn the sugar in kanika and the dal in dalma',
        'A wooden spoon or ladle — metal spoons can crack clay, and they can react with the milk and sugar',
        'A mortar and pestle (or sila-pua, the Odia grinding stone) — for the cumin, ginger and chilli paste in santula. It tastes better crushed than ground',
        'Banana leaves or leaf plates, if available — the Mahaprasad is eaten from leaf plates or clay dishes',
      ],
      ingredients: [
        {
          group: 'Plain rice (the base of the plate)',
          items: [
            '2 cups short-grain rice, such as sona masuri or local Odia rice — the temple uses a soft, slightly sticky local rice',
            '5 cups water, a pinch of salt — a little more water than usual, for a soft rice you can eat with a spoon',
          ],
        },
        {
          group: 'Kanika (sweet fragrant rice)',
          items: [
            '1 cup short-grain aromatic rice — Basmati is too long and dry. Use gobindobhog or a small rice that smells nice',
            '3/4 cup sugar — you can use grated jaggery in its place, but it changes the colour',
            '1/4 cup ghee — the sweet rice is rich. Do not use much less',
            '4 green cardamom pods, 4 cloves, 1 inch cinnamon, 1 bay leaf — the whole spices give the nice smell. Crush the cardamom lightly',
            '2 tbsp cashews and raisins — fried in ghee until the cashews turn pale gold',
            '2.5 cups water — hot, so that the rice does not turn hard when it goes in',
            '8 saffron strands — soaked in 2 tbsp warm water, for colour and a light flower-like smell',
          ],
        },
        {
          group: 'Santula (light vegetable stew)',
          items: [
            '1 cup pumpkin cubes, 1/2 cup raw papaya, 1 raw banana, 1/2 cup green beans, 1 brinjal — all in 1-inch pieces. These are the old-world vegetables that the temple allows',
            '1 tsp cumin, 1 tbsp ginger, 1 green chilli (optional) — crushed together to a coarse paste. Use very little chilli, or leave it out for a very mild dish',
            '1/2 tsp turmeric, salt, 2 cups water — add the salt late, so that the vegetables stay firm',
            '1 tbsp ghee, 1 tsp cumin tempering — gives the smell at the end',
            '1 tbsp roasted besan (optional) — whisked in water. It makes the stew a little thicker without making it heavy',
          ],
        },
        {
          group: 'Saga bhaja',
          items: [
            '2 bunches spinach or amaranth leaves, chopped — wash well and shake dry, so that the greens fry and do not steam',
            '1 tbsp ghee — the traditional fat',
            '1 tsp cumin, 1 dry red chilli (optional) — the chilli is for the household. The temple version is plain',
            'Salt — a pinch, added at the end',
          ],
        },
        {
          group: 'To complete the plate',
          items: [
            'Khechudi, dalma and khaja — made from the linked recipes. If you are short of time, cook the khechudi and dalma and buy the khaja',
            'Tulsi leaves — one on each bowl when offered',
          ],
        },
      ],
      mise: [
        'Wash the rice for the plain rice and the rice for the kanika separately, in several changes of water. Soak the kanika rice for 20 minutes. Drain well.',
        'Cut the santula vegetables into equal 1-inch pieces. Keep the raw papaya and banana in water, so that they do not turn dark.',
        'Wash the greens very well, because sand hides in spinach. Chop them and spread them on a cloth to dry. Cut the brinjal just before cooking.',
        'Soak the saffron in warm water. Fry the cashews and raisins in a teaspoon of ghee until pale gold and keep them aside.',
        'Crush the cumin, ginger and green chilli to a coarse paste in the mortar. Roast the besan on a dry pan for two minutes until it smells nutty.',
        'Keep all utensils very clean. Do not taste any dish before it has been offered. Use no onion, garlic or potato anywhere in the kitchen for this meal.',
      ],
      method: [
        {
          title: 'Cook the plain rice',
          text:
            'Put 5 cups of water and a pinch of salt in a pot and bring it to a boil. Add the washed rice and cover. Cook on medium-low heat for 15 to 18 minutes, and stir once or twice. When the grains are soft, turn off the heat. Keep the pot covered for 10 minutes, so that the rice finishes cooking in the steam.',
          why:
            'The temple rice is soft and slightly sticky. This way it can be eaten with the dal and khechudi from a leaf. Resting keeps the steam in, so the grain is not hard in the middle.',
          cue:
            'The grains are soft all through and slightly sticky. When you bite one, the centre is not hard or chalky.',
        },
        {
          title: 'Start the kanika',
          text:
            'Heat the ghee in a heavy pot on low heat. Add the bay leaf, cloves, cinnamon and cracked cardamom and let them sizzle for 20 seconds. Add the drained rice and stir gently for two minutes, so that each grain is coated in ghee. Pour in the hot water and saffron and stir once. Cover and cook on medium-low heat until the rice is about 70 per cent done. This takes about 10 minutes.',
          why:
            'Frying in ghee coats the grain. Then the sugar added later does not turn the rice mushy. Hot water keeps the heat steady, so the rice cooks evenly.',
          cue:
            'The rice has soaked up almost all the water. The grains are swollen but still firm in the centre. The whole kitchen smells of cardamom and ghee.',
        },
        {
          title: 'Sweeten and finish the kanika',
          text:
            'Sprinkle the sugar over the rice. Mix it in gently with a flat spoon and do not break the grains. Add the cashews and raisins. Cover tightly and cook on the lowest heat for 10 minutes. Turn off the heat and leave it covered for another 10 minutes.',
          why:
            'Sugar melts into a syrup when it touches the hot rice. If you add it earlier, it stops the rice from cooking. The covered rest lets the rice soak up the syrup evenly.',
          cue:
            'Each grain is separate, shiny, soft and lightly sweet. There is no syrup left at the bottom.',
        },
        {
          title: 'Cook the santula vegetables',
          text:
            'Put the pumpkin, papaya, raw banana and beans in a pot. Add 2 cups of water, the turmeric and a pinch of salt. Bring to a boil. Cover and simmer (cook on low heat with small bubbles) for 10 to 12 minutes. Add the brinjal and cook for 5 minutes more. All the vegetables should be soft but still hold their shape.',
          why:
            'The firmer vegetables go in first. The brinjal goes in last because it turns soft very quickly. Gentle boiling in plain water is the temple method. There is no oil and no frying, so you taste the vegetables themselves.',
          cue:
            'A knife slides easily through the pumpkin and papaya. The pieces are whole, not mashed.',
        },
        {
          title: 'Season the santula',
          text:
            'Stir in the crushed cumin-ginger-chilli paste and simmer for 5 minutes. If you like a slightly thicker stew, whisk the roasted besan in half a cup of cold water. Pour it in and cook for 3 more minutes. Check the salt. Heat the ghee in a small pan and let the cumin crackle in it. Pour this tempering over the stew.',
          why:
            'Crushing the spices by hand brings out their oils gently. A fine grind makes them hot. The besan makes the stew thicker. But it is optional, because the temple’s version is thin and watery.',
          cue:
            'The stew is a little thick, pale yellow and mild. It smells of ginger and cumin, and has a thin layer of ghee on top.',
        },
        {
          title: 'Fry the saga bhaja',
          text:
            'Heat the ghee in a wide pan on medium heat. Let the cumin crackle in it, with the dry chilli if you are using it. Then add the chopped greens, a handful at a time. Stir and cook for 4 to 5 minutes, until the leaves go soft and the water dries up. Add salt at the end.',
          why:
            'A wide pan and dry leaves keep the greens frying and not boiling. Salt added at the end stops the leaves from giving out water and turning into a wet lump.',
          cue:
            'The greens are dark, soft and shiny. They are nearly dry and hold together loosely.',
        },
        {
          title: 'Prepare the khechudi, dalma and khaja',
          text:
            'Cook the khechudi and dalma in earthen or heavy pots, following their own recipes (linked below). They should be hot when you put the plate together. Khaja is made ahead. If you do not have it, offer another sweet, such as a few sugar crystals or fruit.',
          why:
            'The Abadha plate is a set of separate dishes, each cooked on its own. If you start them in the right order, everything is warm at the time of offering.',
          cue:
            'All the dishes are ready, covered and warm when the lamp is lit.',
        },
        {
          title: 'Assemble and offer the plate',
          text:
            'Place a leaf or plate before the image of Jagannath. Put plain rice at the centre. Put a ladle of dalma and khechudi on one side, and saga bhaja and santula on the other. Put kanika and khaja at the front. Place a tulsi leaf on the rice. Offer incense and a ghee lamp, and wave the lamp before the plate.',
          why:
            'The rice is at the centre because it is the main offering. The sweet dishes are at the front, to be offered first as the “dessert” of the meal. Tulsi shows that the food has been offered.',
          cue:
            'No dish on the plate touches another. Each one is warm and smells nice.',
        },
        {
          title: 'Distribute as Mahaprasad',
          text:
            'Stay silent and pray for a few minutes. Then take the plate away and serve everyone from it, starting with children and elders. All eat together, sitting on the floor. Give a share to cows, birds or the needy.',
          why:
            'Mahaprasad is meant to be shared by all, with no one treated differently. Eating together is the heart of the tradition.',
          cue:
            'Everyone present has been served the same food from the same pots.',
        },
      ],
      offering:
        'It is offered to Jagannath, Balabhadra and Subhadra every day at the Ratna Singhasana. During Rath Yatra it is offered on the chariots.',
      ritual: [
        'Take a bath and wear clean clothes. Keep the kitchen free of onion, garlic, meat and eggs. Cook with a quiet mind and do not taste anything while cooking.',
        'Light a ghee lamp and incense before the image of Jagannath, Balabhadra and Subhadra. Place the plate before them.',
        'Place a tulsi leaf on the rice and sprinkle a little water around the plate. Invite the Lord to accept it: “Jagannath Swami, kindly accept this offering.”',
        'Wave the lamp and ring a bell. Stay silent with folded hands for a few minutes while the Lord takes the meal.',
        'Take the plate away, touch it to your forehead and serve it as Mahaprasad. In temple tradition, the first portion goes to a visiting devotee or the poor.',
        'After the meal, wipe the eating place clean with water. Give any leftover food to cows and do not throw it away.',
      ],
      serving:
        'Serve rice first. Put dalma and khechudi over it or beside it, then saga and santula. Finish with a spoon of kanika and a piece of khaja. Everyone sits together and eats with the right hand from a leaf plate. The only extras are a little ghee on the rice and a piece of lemon on the side.',
      storage:
        'Eat the whole meal the same day. Kanika keeps for a day in a cool place. Santula and saga are best eaten fresh. In Puri, Mahaprasad is traditionally dried into “nirmalya”, which keeps for months. This is a temple practice and is not needed at home.',
      troubleshooting: [
        {
          problem: 'The kanika grains are broken and mushy.',
          fix: 'The rice was stirred too much or the sugar was added too early. Mix gently with a flat spoon. Add the sugar only when the rice is about 70 per cent cooked.',
        },
        {
          problem: 'The kanika sticks to the bottom.',
          fix: 'The heat was too high or the pot was too thin. Cook on the lowest heat in a heavy or earthen pot. If needed, put a tawa under the pot to spread the heat.',
        },
        {
          problem: 'The santula does not have much taste.',
          fix: 'The vegetables were not fresh, or the paste was cooked too little. Use fresh, firm vegetables and crush the cumin and ginger fresh. Simmer for the full five minutes.',
        },
        {
          problem: 'The saga is watery and dark.',
          fix: 'The leaves were wet or the pan was too small. Dry the leaves well and cook a little at a time in a wide pan. Add salt only at the end.',
        },
        {
          problem: 'The clay pot cracked.',
          fix: 'It was not prepared before use, or it was heated too fast. Soak new pots overnight and start on low heat. Never pour cold liquid into a hot pot.',
        },
      ],
      variations: [
        'The temple Abadha is a much larger spread, with several dals, vegetable curries and sweets. At home, five to seven items are true to it and easy to manage.',
        'A simple home version is just rice, dalma and saga bhaja with a little ghee and a pinch of salt. This is the everyday meal of an Odia household.',
        'Jain households can leave out the raw banana and brinjal and use only gourds, pumpkin and beans.',
        'For a quicker kanika, use a small rice that smells nice and a pressure cooker. Cook for one whistle on low heat. Then mix in the sugar and steam for ten minutes.',
        'You can use jaggery in place of sugar in the kanika for a deeper, darker colour. But the temple version uses sugar.',
      ],
      tips: [
        'Cook in earthen pots if you can. They give the special smell of the temple food.',
        'Use very little chilli or leave it out. The temple’s food is mild.',
        'Do not use potato, tomato, cauliflower, onion or garlic. The temple does not use them, and the dishes taste right without them.',
        'Cook the kanika on the lowest heat. Sugar and rice burn quickly.',
        'Eat together, sitting at the same level, from the same food. That is the real Mahaprasad.',
      ],
      seeAlso: [
        { dish: 'khichdi-bhog', variant: 'odisha-khechudi', label: 'Khechudi' },
        { dish: 'dalma', label: 'Dalma' },
        { dish: 'khaja', label: 'Khaja' },
        { dish: 'pitha', variant: 'odisha-arisa', label: 'Arisa Pitha' },
      ],
    },
  ],
}

export default recipe
