import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'modak',
  name: 'Modak',
  alsoCalled: 'Modakam · Kozhukattai · Kadubu · Patoli · मोदक',
  category: 'Sweet',
  summary: 'Ganesha’s favourite dumpling. It is a rice-flour shell filled with coconut and jaggery.',
  meaning:
    'Modak means “that which gives joy”. People offer it in odd numbers, and 21 is the classic count. It is the naivedyam (food offering) of Ganesh Chaturthi and Ananta Chaturdashi. Every region makes the same idea in its own way. In Maharashtra it is pleated (folded in small folds) and steamed. In Tamil Nadu it is kozhukattai filled with pooranam. In Goa and Konkan, rice batter is wrapped in a turmeric leaf. One thing is common to all of them. The sweet is always steamed or cooked simply, with rice, coconut and jaggery. These are the three simple harvest foods of the western and southern coast. It is offered to Ganesha before anyone eats. The shape, the filling and the count depend on your community. So use the version below that matches your family’s tradition.',
  variants: [
    {
      id: 'maharashtra',
      region: 'Maharashtra',
      culture: 'Marathi Brahmin and Konkan households',
      title: 'Ukadiche Modak',
      intro:
        'This is the famous steamed modak. It has a thin shell of rice-flour dough made with hot water. The shell is pinched into 7–8 pleats (small folds) and pulled up to a point. Inside is a filling of fresh coconut and jaggery that smells nice. It is served hot with a spoonful of ghee.',
      story:
        'Ukadiche modak (“modak of the steamed dough”) is the best-known sweet of Ganeshotsav in Maharashtra and the Konkan coast. The name comes from ukad. Ukad is the cooked rice-flour dough. It is kneaded while still steaming hot and then pleated by hand. Families make modak together as a shared task. The grandmother kneads. The daughters and daughters-in-law shape. The children get the badly shaped ones to eat first. Few festival sweets are judged like this one. People judge it by the beauty of its pleats as much as by its taste.\n\nTradition says Ganesha loves modak very much. The sweet is almost his sign, and images show him holding a modak in one hand. In the Marathi home, 21 modaks are placed before the idol on the first day. With them go 21 blades of durva grass. The same number is repeated on the days of Gauri-Ganapati and at the visarjan. The shell is made from rice flour because rice is the grain of the monsoon. The filling of fresh coconut and jaggery is the food of the Konkan coast, where coconut palms are everywhere.\n\nThe region has a fine rice that smells nice, called ambemohar. It is grown in the Maval hills near Pune. People think it is the best rice for ukad. Its flour makes a shell that is soft, almost see-through and sweet-smelling. Other parts of India make the same idea with different grains and shapes. The Maharashtrian version is known for three things. It has many sharp pleats. Its filling smells of poppy seed and nutmeg. And people eat it hot with a big spoon of homemade ghee.',
      serves: '10–12 modaks (double it for the traditional 21)',
      prep: '40 min',
      cook: '15 min',
      equipment: [
        'Steamer (modak patra, idli steamer or any deep pot with a rack and tight lid) — steam must move freely around the modaks. Wrap the lid in a cloth to stop drops of water falling on the shells.',
        'Heavy-bottomed pan or kadai — to cook the filling evenly without burning the jaggery.',
        'Wide plate (parat) or shallow tray — to knead the hot dough. The wide surface lets steam escape, so you do not burn your hands.',
        'Banana leaf, turmeric leaf or a piece of damp muslin (thin cotton cloth) — placed under the modaks, so that they lift off cleanly after steaming.',
        'Small bowl of water and a little ghee — to grease your palms. This stops the dough from sticking while you shape it.',
      ],
      ingredients: [
        {
          group: 'Filling (saran)',
          items: [
            '1 cup (90 g) freshly grated coconut — use fresh coconut, not desiccated (dried) coconut. Fresh coconut stays juicy and sweet. Desiccated coconut tastes dry and chewy. Frozen grated coconut (thawed) is an acceptable second choice.',
            '3/4 cup (150 g) grated jaggery — use a soft, golden jaggery (gur). Do not use very dark, bitter jaggery. Reduce to 1/2 cup if your jaggery is very sweet or your coconut is very juicy.',
            '1/2 tsp (1 g) green cardamom powder — grind the seeds fresh. Ready-ground powder loses its smell quickly.',
            '1/4 tsp nutmeg powder — a pinch of freshly grated nutmeg gives the special Konkani warmth. Do not use more, or it becomes bitter.',
            '1 tbsp (8 g) white poppy seeds (khaskhas) — roast them dry for a minute, until they smell nutty and pop a little. They add a gentle crunch and richness. Leave them out if you cannot get them, or if they are restricted where you live.',
            '1 tsp (5 g) ghee — lets the coconut and jaggery cook without sticking. It also gives a shiny finish.',
          ],
        },
        {
          group: 'Shell (ukad)',
          items: [
            '1 cup (150 g) fine rice flour — ambemohar or any freshly milled, fine flour with no grit. Old or coarse flour makes the dough crack and the shell hard.',
            '1 cup (240 ml) water — measure it exactly. The 1:1 ratio by volume gives a dough that is soft but not sticky.',
            '1 tsp (5 g) ghee — makes the dough easy to bend and the shell soft. You can use oil instead, but ghee is traditional.',
            '1/4 tsp salt — brings out the sweetness of the filling and gives taste to the shell.',
            'Extra ghee, about 1 tbsp — to grease your palms and the steamer plate, and for serving.',
            'Banana leaf, turmeric leaf or muslin cloth — to line the steamer. Turmeric leaf gives a lovely smell.',
          ],
        },
      ],
      mise: [
        'Grate the coconut before you start. Grate or finely chop the jaggery too. Cold, solid jaggery melts unevenly and burns.',
        'Roast the poppy seeds dry and let them cool. Crush the cardamom seeds in a mortar and pestle.',
        'Fill the steamer base with water, set it on the stove and cover it. You want steam ready when the first modak is shaped.',
        'Cut the leaf into 4-inch squares (one per modak). Or wet the muslin and wring it out. Grease the leaf or muslin lightly with ghee.',
        'Keep a bowl of water, a small bowl of ghee and a clean damp cloth close to you. Shaping goes faster when you do not have to get up for anything.',
      ],
      method: [
        {
          title: 'Cook the coconut-jaggery filling',
          text: 'Heat the ghee in a heavy pan on low-medium heat. Add the grated coconut and jaggery together and keep stirring. The jaggery will melt. The mixture will first become wet and loose, and then it will thicken. Cook for 6–8 minutes in all. Stir from the bottom so that nothing sticks.',
          why: 'When the jaggery is cooked into the coconut, the filling is moist but holds together. Raw jaggery would melt inside the steamer and leak out through the shell.',
          cue: 'the mixture forms lumps and looks shiny. When you pull a spoon through it, no pool of syrup is left in the pan. Press a tiny pinch between your fingers. It should hold a shape.',
        },
        {
          title: 'Flavour and cool the filling',
          text: 'Switch off the heat. Stir in the cardamom, nutmeg and roasted poppy seeds. Spread the filling on a plate and let it cool completely, for at least 15 minutes. Divide it into 10–12 equal portions. Each one is about the size of a small marble or a large grape (roughly 1 heaped teaspoon each).',
          why: 'Warm filling softens the shell dough and makes the modaks fall flat. The spices go in after the heat is off, so that their smell is not cooked away.',
          cue: 'the filling feels only slightly warm when you touch it. It rolls easily into a ball and does not stick to your palm.',
        },
        {
          title: 'Make the hot-water dough (ukad)',
          text: 'Put the water, ghee and salt in a deep pan. Bring it to a full, strong boil. Pour in all the rice flour at once. Stir it once with the handle of a wooden spoon to make a rough lump. Then turn off the heat immediately. Cover with a tight lid and leave it for 5 minutes.',
          why: 'The boiling water cooks the starch in the flour as it sits. This cooked starch makes the shell stretchy and see-through. Cold water would give a crumbly dough that breaks easily and cannot be pleated.',
          cue: 'after resting, the flour looks like a lumpy, cooked mass. No dry white patches are left. It has the sweet smell of cooked rice.',
        },
        {
          title: 'Knead the dough while it is hot',
          text: 'Tip the hot mass onto a wide greased plate. Grease your palms with ghee and a little water. Knead quickly with the heel of your hand for 4–5 minutes. Fold and press until the dough is completely smooth. If it is too hot to handle, dip your fingers in cold water between presses. Cover the finished dough with a damp cloth.',
          why: 'Kneading while the dough is hot spreads the cooked starch evenly. Cold dough is stiff. It cracks, and it will tear when you pleat it.',
          cue: 'the dough is very smooth, like soft play-dough. When you pull a small piece, it stretches without breaking. It leaves no crumbs on the plate.',
        },
        {
          title: 'Shape the shell cup',
          text: 'Pinch off a lemon-sized ball (about 30 g) of dough. Roll it between greased palms until it is smooth. Press the ball into a flat disc. Then use your thumb and fingers to push the centre out and make the edges thin. Make a cup roughly 2.5 inches wide. The base should be thicker, and the wall should be about 2 mm thick at the rim.',
          why: 'You need a thin rim to pleat neatly. A thick base stops the filling from breaking through. If the whole cup is thin, it tears under the weight of the filling.',
          cue: 'the cup is even. You can fold the rim between thumb and forefinger and it does not crack. If cracks appear, dip your fingertip in water and smooth them over.',
        },
        {
          title: 'Fill and pleat the modak',
          text: 'Place one portion of filling in the centre of the cup. Hold the cup in your left hand. With the right thumb and forefinger, pinch the rim and fold it inward to make a pleat. Hold this pleat with the left thumb and forefinger, and make the next pleat beside it. Make 7–8 pleats all the way around, with equal gaps between them. Turn the cup as you go. Bring all the pleats together towards the top and press them gently. Pinch the very top into a small point. Seal it firmly.',
          why: 'Even pleats give the shell its strength. They spread the pull evenly. So the shell cooks at the same speed everywhere and does not split in the steamer. A well-sealed top stops the filling from leaking.',
          cue: 'the modak stands on its own. It has sharp, regular ridges that run from the base to the pointed top. The point is closed, and you cannot see any gap.',
        },
        {
          title: 'Steam the modaks',
          text: 'Line a steamer plate with a banana leaf or damp muslin and grease it lightly. Place the modaks on it. Leave a finger’s gap between them so that they do not stick. Cover and steam over strongly boiling water for 10–12 minutes on medium-high heat. Do not open the lid in the first 8 minutes.',
          why: 'Steam cooks the starch shell evenly and does not dry it. If you open the lid early, the heat drops and the shells turn sticky like gum. If you steam for too long, they turn wet and soft.',
          cue: 'the surface turns shiny and see-through. The colour is a slightly darker cream. The shell feels firm but springy when you touch it lightly with a fingertip. A drop of water on the surface should stay as a round drop and not soak in.',
        },
        {
          title: 'Rest briefly and serve hot',
          text: 'Switch off the heat. Leave the modaks in the closed steamer for 2 minutes. Lift them off the leaf with a spatula or by hand (dip your fingers in water first). Serve at once on a banana leaf or a clean plate. Put a spoonful of warm ghee over each one.',
          why: 'Resting lets the shell set, so it does not tear when you lift it. Modak is best eaten hot. Then the shell is soft and the ghee melts into the filling.',
          cue: 'the modak keeps its pleated shape when you lift it. A spoon of ghee melts into a golden pool in the centre.',
        },
      ],
      offering:
        'Modak is offered to Ganesha as naivedyam. By tradition, 21 modaks are placed on a leaf, with 21 blades of durva and a red flower. The first modak goes to Ganesha. The rest are shared after aarti.',
      ritual: [
        'Make the modaks only after a bath, in a clean kitchen. Do not taste the filling or the dough before the offering. The first portion belongs to the deity.',
        'Place the 21 modaks (or 5, 11 or 21 according to your family custom) on a clean plate or a banana leaf in front of the idol. Keep a spoonful of warm ghee and a small bowl of water with them for the naivedya.',
        'Place 21 blades of durva grass in sets of three beside the plate, and offer a red hibiscus flower. Light the lamp and incense. Then sprinkle a little water around the plate. As you do this, recite the naivedya mantra, or simply say, “Ganapati Bappa, please accept this offering”.',
        'Close your eyes for a minute and keep the plate in front of the deity. Then ring the bell once and show the aarti flame. Lift the plate after the aarti.',
        'Share the modaks as prasad. The first goes to the family elders, then to children, and then to neighbours and guests. Save the one with ghee poured on it for the person who made them.',
        'Repeat the offering on each day of the festival. Many families make a different number of modaks each day. Others offer a fresh plate in the morning and in the evening.',
      ],
      serving:
        'Serve freshly steamed modaks hot on a banana leaf. Pour a teaspoon of warm homemade ghee over each one. Offer them with a glass of cold milk or a cup of masala chai. In Marathi homes, puran poli, varan-bhaat and a festive meal often come after them. Allow 2–3 modaks per adult as a sweet course.',
      storage:
        'Modak is best eaten on the day it is made. Cooked modaks keep for 1 day at room temperature in a covered container. They keep for up to 2 days in the fridge. Steam them again for 5 minutes to make them soft. You can also freeze shaped, uncooked modaks on a tray. Then put them in a bag for up to 1 month. Steam them straight from frozen for 15 minutes. Never store them with a damp cloth, because the shell becomes slimy.',
      troubleshooting: [
        {
          problem: 'The shell cracks while pleating',
          fix: 'The dough has cooled or dried. Put a little warm water on greased palms and knead it again until it bends easily. Keep the unused dough covered with a damp cloth. Next time, knead for the full five minutes while the dough is still hot.',
        },
        {
          problem: 'The shell is hard and chewy after steaming',
          fix: 'The shell was too thick or the flour was coarse. Make the walls thinner (about 2 mm) and use fine rice flour. Also check that you steamed with a tightly closed lid and a steady boil.',
        },
        {
          problem: 'The modaks burst or leak syrup in the steamer',
          fix: 'The filling was too wet or too warm, or the top was not sealed. Cook the filling longer until it forms lumps. Cool it fully, and pinch the top firmly. If the filling is very wet, a tiny bit of dry rice flour dusted into it also helps.',
        },
        {
          problem: 'The modaks stick to the plate and tear',
          fix: 'Grease the leaf or cloth well. Let the modaks rest for 2 minutes after steaming, and then lift them. A turmeric or banana leaf lets go of the modak more easily than a steel plate.',
        },
      ],
      variations: [
        'Fried modak (talniche modak): shape the same filled modaks. Then deep-fry them on medium-low heat until golden. This version is crisper and lasts longer. Some Maharashtrian homes make it, and it is popular for the second and third days of the festival.',
        'Chocolate, dry-fruit or mawa modak: modern households fill the same shell with khoya and dry fruits. Or they fill ready-made moulds with a milk-and-sugar mixture. Use these only as extra sweets. The coconut-jaggery modak is the traditional offering.',
        'For a fast (vrat): if you are keeping a fast, use sama (barnyard millet) flour or singhara flour in place of rice flour. Leave out the poppy seeds. Use sendha namak (rock salt) in place of salt.',
        'Vegan or Jain-friendly: use coconut oil in place of ghee in the dough and the filling. Apart from the ghee, the recipe has no animal products, and it has no root vegetables.',
        'If you cannot get fresh coconut, use 3/4 cup of desiccated coconut. Soak it in 3 tablespoons of warm milk or water for 10 minutes. Then cook it with the jaggery.',
        'A modak mould (a two-part brass or plastic press) saves time. Press a pinch of dough into each half of the mould. Add the filling, close the mould and take the modak out. The shape is less sharp, but the work is faster for large batches.',
      ],
      tips: [
        'You must knead the dough while it is hot. Cold dough cracks when you pleat it.',
        'Keep the filling moist but not wet. If it is wet, the shell tears while steaming.',
        'Put a wet sheet of muslin under the steamer plate. It stops the modaks from sticking, and from getting wet and soft from drops of water.',
        'Work with one ball of dough at a time. Keep the rest covered under a damp cloth.',
        'Make a test modak first. If it keeps its shape in the steamer, go on. If it does not, change the dough or filling.',
      ],
      differs: 'Steamed rice-flour shell with pleats. Coconut-jaggery filling with nutmeg and poppy seed.',
    },
    {
      id: 'tamil-karnataka',
      region: 'Tamil Nadu & Karnataka',
      culture: 'Tamil and Kannada Brahmin and Chettiar households',
      title: 'Modhagam / Pooranam Kozhukattai (Kadubu)',
      intro:
        'This one is smaller, rounder and heavier than the pleated modak of Maharashtra. The pooranam (filling) has roasted chana dal along with the coconut and jaggery. The dough is rice flour cooked in water with a little oil. In Karnataka the same dumpling is called kadubu.',
      story:
        'In Tamil Nadu the dumpling is called kozhukattai. It is called modhagam when it is shaped with pleats and a pointed top. It is the main offering of Vinayaka Chaturthi. The sweet version is called pooranam kozhukattai. Poorna means “full” and pooranam means “filling”. The rice flour for the dough is gently roasted before use. Tamil cooks like a dry, fine flour, because it gives a shell that is thin but strong.\n\nThe filling is what makes the southern version different. Cooked chana dal (Bengal gram) is added along with the coconut and jaggery. It gives body and a slightly nutty, earthy taste. Some families add a pinch of dry ginger or a little ghee. The sweet is thicker and more filling than the Maharashtrian modak. In Karnataka the same dumpling is called kadubu, and its filling is often very similar. It is steamed in an idli steamer. On Ganesh Chaturthi it is part of the festival menu, along with sundal, vada and fruit.\n\nKozhukattai is also famous for its savoury (salty) cousin, uppu kozhukattai. It is made from the same dough. It is filled with, or tossed in, a tempering of urad dal, mustard, curry leaves and coconut. Some households offer both the sweet and the savoury versions. This is an old Tamil custom that gives Ganesha every kind of taste. Steaming and not frying also suits Ganesha, who is linked to simple, pure offerings.',
      serves: '12–14 pieces',
      prep: '40 min',
      cook: '20 min',
      equipment: [
        'Idli steamer or any steamer with plates that have holes — idli plates are the traditional tool. They lift each kozhukattai neatly. Grease them well.',
        'Heavy-bottomed kadai or pan — to cook the pooranam without burning the jaggery.',
        'Pressure cooker — to cook the chana dal quickly until it is soft but still whole.',
        'Small bowl of gingelly (sesame) oil — to grease your palms for shaping. It stops the dough from sticking and adds a mild, nutty smell.',
        'Fine sieve — to strain the melted jaggery and remove sand and dirt.',
      ],
      ingredients: [
        {
          group: 'Pooranam (filling)',
          items: [
            '1/4 cup (50 g) chana dal — wash it and soak it for 30 minutes. Then pressure-cook it until just soft. It should keep its shape and not turn to paste, so use very little water.',
            '3/4 cup (65 g) freshly grated coconut — fresh coconut is juicy and sweet. Do not use dried coconut.',
            '3/4 cup (150 g) powdered jaggery — choose clean, light-coloured jaggery. Strain it after melting to remove grit.',
            '1/2 tsp (1 g) cardamom powder — freshly ground. It gives the main flavour.',
            '1 tsp (5 g) ghee — makes the filling richer and stops it from sticking.',
            '2 tbsp (30 ml) water — used only to melt the jaggery.',
          ],
        },
        {
          group: 'Dough',
          items: [
            '1 cup (150 g) rice flour — idiyappam or kozhukattai flour is best. Roast it lightly in a dry pan for 2–3 minutes, until it feels dry and sandy. Raw flour tastes starchy and gives a heavier shell.',
            '1 cup (240 ml) water — measure it exactly. Add or reduce a tablespoon if the flour is very dry.',
            '1 tsp (5 ml) sesame (gingelly) oil — makes the dough stretchy and gives the traditional smell. Coconut oil is a good second choice.',
            'A pinch of salt — gives taste to the dough and balances the sweetness.',
          ],
        },
      ],
      mise: [
        'Wash the chana dal and soak it for 30 minutes. Then pressure-cook it with 1/2 cup water and a pinch of salt for 3 whistles. Drain away all the extra water.',
        'If your rice flour is from a shop and feels damp, roast it in a dry pan on low heat for 2–3 minutes. Cool it. Sieve it to remove lumps.',
        'Grate the coconut and powder the jaggery. Melt the jaggery with the water, strain it and keep it ready.',
        'Grease the idli plates with sesame oil. Set a pot of water to boil in the steamer.',
        'Keep a small bowl of oil and a bowl of water near you for shaping.',
      ],
      method: [
        {
          title: 'Prepare the chana dal',
          text: 'Mash the cooked chana dal lightly with the back of a spoon. Some grains should stay whole and others should break. Do not purée it (do not make a smooth paste). Drain the cooked dal well and then measure out 1/4 cup.',
          why: 'A rough mash gives the filling body and a good bite. A smooth purée would make the pooranam pasty and heavy.',
          cue: 'the dal is soft enough to crush between two fingers. But you can still see the grains, and no water stands in it.',
        },
        {
          title: 'Cook the pooranam',
          text: 'Pour the strained jaggery syrup into a heavy kadai. Boil it on medium heat for 2 minutes. Add the grated coconut and mashed dal. Cook on low heat for 8–10 minutes and stir all the time. Stop when the mixture thickens and starts to come together.',
          why: 'The syrup must become thick, so that the filling does not leak out of the shell during steaming. Stirring all the time stops the sugars from sticking to the base.',
          cue: 'drop a small spoonful on a plate. It stays as a heap and does not spread. The mixture leaves the sides of the pan.',
        },
        {
          title: 'Finish and cool the filling',
          text: 'Switch off the heat and stir in the ghee and cardamom. Spread the filling on a plate to cool. Divide it into 12–14 equal balls. Each is about the size of a large marble (roughly 1 tablespoon each). Roll them smooth between greased palms.',
          why: 'Cooling makes the filling firm, so that you can shape it. If you make the balls first, filling the shells is much faster and more even.',
          cue: 'the balls are firm and smooth. They keep their shape and do not go flat.',
        },
        {
          title: 'Cook the rice-flour dough',
          text: 'Put the water, oil and salt in a wide pan. Bring it to a full, strong boil. Lower the heat and add the roasted rice flour all at once. Stir hard with a wooden spoon for about 2 minutes. The mixture will come together as a ball and leave the sides of the pan. Cover it and keep it aside for 10 minutes.',
          why: 'Cooking the flour in the water sets the starch. This makes the dough smooth and easy to bend. While it rests, the steam finishes the cooking evenly.',
          cue: 'the mass is thick and shiny, and it cleans the pan. There should be no pockets of dry flour. It should smell like cooked rice.',
        },
        {
          title: 'Knead the warm dough',
          text: 'Move the dough to a plate. Grease your palms with sesame oil. Knead the dough for 3–4 minutes while it is still warm. Stop when it is completely smooth and soft and does not stick. Cover it with a damp cloth so that it does not dry.',
          why: 'Kneading the dough warm removes any lumps. If the dough cools, it becomes stiff and cracks when you shape it.',
          cue: 'the dough is as smooth as an earlobe. It pulls apart without cracks, and it does not stick to your hands.',
        },
        {
          title: 'Shape the kozhukattai',
          text: 'Pinch off a small lemon-sized ball of dough (about 30 g). Roll it smooth. Press it into a cup with your thumb. Turn it with your fingers and make the wall thin, about 2–3 mm. Place a ball of pooranam inside. Bring the edges up and pinch them together, so that the filling is fully closed in. Shape it into a fat round with a small pointed tip. Or pleat the upper rim into 5–6 folds for the traditional modhagam look.',
          why: 'The shell must be thin enough to cook through, but thick enough to hold the filling. A fully sealed top stops the filling from leaking out.',
          cue: 'the kozhukattai sits upright. You cannot see any joins or cracks, and the pointed tip is neatly closed.',
        },
        {
          title: 'Steam the kozhukattai',
          text: 'Place the shaped kozhukattai on greased idli plates. Leave a little space between them. Close the lid tightly. Steam over fast-boiling water for 10–12 minutes on medium-high heat.',
          why: 'Steaming cooks the shell without any oil soaking in. This gives the usual soft, smooth skin. A loose lid lets steam escape, and then the cooking takes longer.',
          cue: 'the surface changes from dull to shiny and slightly see-through. The dumpling feels firm but springy when you touch it lightly.',
        },
        {
          title: 'Cool slightly and serve',
          text: 'Turn off the heat. Let the plates stand in the closed steamer for 2 minutes. Lift out each kozhukattai with a greased spoon or oiled fingers. Never pull them. Move them to a plate. Serve warm, with a little ghee if you like.',
          why: 'A short rest lets the shell become firm, so the dumplings do not tear when you lift them.',
          cue: 'the kozhukattai keeps its shape and comes away cleanly from the plate.',
        },
      ],
      offering:
        'It is offered in odd numbers to Vinayaka at Vinayaka Chaturthi, along with chana sundal, vada and fruit. The first piece is placed before the deity before anything else is eaten.',
      ritual: [
        'Make the kozhukattai after a bath, in a clean kitchen. Keep the first batch aside for the deity before you taste any.',
        'Place an odd number of sweet kozhukattai on a clean banana leaf or plate. The usual count is 5, 11 or 21. Keep fruits, a whole coconut and sundal on a separate plate. Set all this in front of Vinayaka.',
        'Light a lamp with sesame oil or ghee. Offer incense and flowers. Sprinkle a few drops of water around the plate. Offer the naivedya as you chant Vinayaka’s name.',
        'Keep the plate before the idol for a few minutes. Close the doors or curtain if your family follows that practice. Then perform the aarti with camphor. If you put a drop of camphor in prasad water, use only edible camphor (pachai karpooram).',
        'After the aarti, share the kozhukattai. Give it first to the elders, then to children, then to guests and neighbours. Last, give it to the family members who made it.',
      ],
      serving:
        'Serve the sweet kozhukattai warm, plain or with a little ghee on top. In Tamil homes they are part of the Vinayaka Chaturthi meal. They are served with uppu kozhukattai (the savoury version), chana sundal, medu vada and payasam. Allow 2–3 pieces per person.',
      storage:
        'It is best eaten on the same day. Cooked kozhukattai keep for 1 day at room temperature in a covered steel container. They keep for 2 days in the fridge. Steam them again for 5 minutes. You can freeze shaped, uncooked dumplings on a tray and then put them in a bag. Steam them from frozen for 15 minutes.',
      troubleshooting: [
        {
          problem: 'The dough is sticky and will not hold a shape',
          fix: 'You used too much water, or the flour was not roasted. Add a tablespoon of dry roasted rice flour and knead again. Or cook the dough on low heat for another minute to dry it out.',
        },
        {
          problem: 'The shell is thick and tough',
          fix: 'Press the dough thinner when you form the cup. Aim for walls of about 2–3 mm. A thick shell stays raw and doughy in the middle even after steaming.',
        },
        {
          problem: 'The pooranam is too wet and leaks',
          fix: 'The filling needs a few more minutes on the stove. Cook until a spoonful keeps its shape on a plate. Or add a spoon of roasted rice flour to hold it together.',
        },
        {
          problem: 'The kozhukattai crack on top during steaming',
          fix: 'The join was not sealed or the dough was dry. Wet your fingertips and smooth the join before steaming. Cover the unused dough with a damp cloth.',
        },
      ],
      variations: [
        'Uppu kozhukattai (savoury): cook the dough as above. Shape it into small ovals without filling, and steam them. Toss the cooked pieces in a tempering of 1 tsp oil, mustard seeds, urad dal, curry leaves, green chilli and grated coconut.',
        'Karnataka kadubu: the shell is similar. Many households fill it with coconut-jaggery only. They wrap the dumplings in banana or jackfruit leaves and steam them. The leaves add a light, nice smell. Sesame seeds are sometimes added to the filling.',
        'Kerala modakam: Kerala families often add roasted sesame and cumin to the filling. They shape the dumplings like the Tamil modhagam. Nei (ghee) is poured over them before eating.',
        'For a fast (vrat): use sama (barnyard millet) flour in place of rice flour for the shell. Leave out the chana dal in the filling and use extra coconut instead.',
        'Vegan: use coconut oil in place of ghee in the filling. The recipe has no other animal products.',
        'In place of jaggery: if you need to, use palm jaggery (karuppatti). It gives a deeper taste, more like burnt sugar. It is very popular in southern Tamil Nadu.',
      ],
      tips: [
        'Use jaggery that is clean and has nothing mixed into it. Strain it before you add it to the filling.',
        'If you cannot find kozhukattai flour, wash and soak raw rice and dry it. Then roast it lightly and grind it to a fine powder.',
        'The salted savoury version (uppu kozhukattai) is made with a tempering of urad dal, mustard and coconut. It is a common second offering.',
        'Keep your hands lightly oiled. Water makes the dough sticky. A thin coat of sesame oil makes it easy to handle.',
        'Do not fill too much. A heaped tablespoon is the most you should use, or the join will split.',
      ],
      differs: 'Round or lightly pleated. Chana-dal pooranam. Dough cooked in oil-water.',
    },
    {
      id: 'goa-konkan',
      region: 'Goa & coastal Karnataka (Konkani)',
      culture: 'Konkani and Goan Saraswat households — Chavath',
      title: 'Patoli (Patholi) and fried Nevri',
      intro:
        'Konkan’s Ganesh Chaturthi dish is a steamed roll that smells nice. Rice batter is spread on a turmeric leaf and filled with coconut and jaggery. The leaf is folded and steamed, so that its smell goes into the dumpling. Nevri, the fried cousin, is also offered.',
      story:
        'In Goa and along the Konkani coast of Karnataka, Ganesh Chaturthi is called Chavath. It is the biggest family festival of the year. The festival food uses what the region grows: rice, coconut and jaggery. Most of all it uses the leaves of the turmeric plant, which grow wild in the monsoon. The patoli (also written patholi or patoleo) is the sweet that holds this season. A thin batter of ground rice is spread over a fresh turmeric leaf. A filling of coconut and jaggery is spread on it. Then the leaf is folded and steamed. The leaf gives the rice and the filling a mild smell like haldi. No other way can give this smell.\n\nPatoli is not made only for Ganesha. Several Konkani communities also make it on Nag Panchami and on other monsoon festivals. In the Chavath tradition there is the matoli, a decorated wooden canopy (roof frame) hung above the idol. Fruits, vegetables and leaves of the season are hung on it. Bunches of fresh turmeric leaves are among them. So the offering of patoli joins together the harvest, the monsoon and the idol.\n\nNevri (also called neureos in Goa) is the other sweet of Chavath. It is a half-moon pastry of rice flour or maida. It is filled with a similar coconut-jaggery mixture and deep-fried. Patoli is steamed, soft and smells nice. Nevri is crisp and keeps well. This is why people often make it early. They give it to guests and neighbours who visit during the festival days.',
      serves: '10–12 pieces',
      prep: '45 min',
      cook: '20 min',
      equipment: [
        'Steamer with a rack — the rolls in their leaves are laid flat. They need space for steam to move around them. A large idli steamer or a kadai with a stand works.',
        'Stone or wet grinder, or a high-speed blender — to grind soaked rice into a smooth, thick batter without heating it.',
        'Heavy-bottomed pan — to cook the coconut-jaggery filling without burning it.',
        'Large bowl of water and clean cloth — to wash and dry the turmeric leaves. The leaves must be dry, or the batter slips off.',
        'Back of a spoon or a small offset spatula (a flat spreading knife) — to spread the thin batter evenly over the leaf.',
      ],
      ingredients: [
        {
          group: 'Batter',
          items: [
            '1 cup (190 g) raw rice, soaked for 3 hours — use a short- or medium-grain raw rice (not basmati). It grinds to a smooth, slightly sticky batter. Or use 1 cup (150 g) fine rice flour for a quicker batter.',
            '1/2 tsp (3 g) salt — gives taste to the batter. Without it the sweet filling tastes flat.',
            'Water as needed, about 1/4–1/2 cup — add a tablespoon at a time. The batter must be thick like a dosa batter that coats a spoon. It must not be runny.',
            '10–12 fresh turmeric leaves — buy them from a farmers’ market or a Konkani grocer in the monsoon. Wash them and wipe them dry. If you cannot get them, use banana leaf cut in 8-inch squares (it has less smell but it works).',
          ],
        },
        {
          group: 'Filling',
          items: [
            '1 cup (90 g) grated fresh coconut — fresh, juicy coconut gives the best taste and feel. Do not use dried coconut in its place.',
            '3/4 cup (150 g) grated jaggery — use soft golden jaggery. Goan cooks often use palm jaggery (gur from the coconut or palm) for a deeper taste.',
            '1/2 tsp (1 g) cardamom powder — adds a nice smell. Some families add a pinch of nutmeg too.',
            'A pinch of salt — brings out the sweetness of the coconut.',
          ],
        },
      ],
      mise: [
        'Soak the rice in water for 3 hours (or overnight) so that it grinds smoothly. Drain it before grinding.',
        'Wash the turmeric leaves and cut off any hard stalk ends. Wipe each leaf completely dry. A wet leaf will not hold the batter.',
        'Put the water in the steamer to boil. Grease the rack lightly with coconut oil.',
        'Cook the coconut-jaggery filling and cool it before you start to spread the batter.',
        'Keep a small bowl of water and a spoon where you work. You will need to wet your fingertips to smooth the batter.',
      ],
      method: [
        {
          title: 'Grind the batter',
          text: 'Drain the soaked rice. Grind it with the salt and a few tablespoons of water in a stone grinder or a blender for 3–4 minutes. Scrape down the sides as you go. The batter should be smooth and thick. When you rub it between your fingertips, you should feel only a very slight grain. Add very little water, just 1 tablespoon at a time.',
          why: 'The batter must be thick enough to stick to the leaf and cook into a firm layer. A thin batter runs off the leaf. It cooks into a messy, uneven sheet.',
          cue: 'the batter falls off a spoon in a thick ribbon. It keeps its shape for a few seconds and then slowly spreads.',
        },
        {
          title: 'Cook the filling',
          text: 'Put the grated coconut and jaggery in a heavy pan. Cook on low heat for 6–8 minutes and stir all the time. The jaggery will melt, and the mixture will become sticky and moist but not wet. Stir in the cardamom and salt. Take the pan off the heat and let the filling cool completely.',
          why: 'When the jaggery is cooked into the coconut, it does not run out of the leaf parcel during steaming.',
          cue: 'the filling forms a lump when you press it. No syrup collects in the pan.',
        },
        {
          title: 'Prepare the leaves',
          text: 'Place a washed, dried turmeric leaf on a clean plate. The shiny side should face down. The underside, where the middle rib stands up, should face up. Spread out all the leaves so that they are ready. If a leaf is very long, cut it to about 8 inches.',
          why: 'The batter sticks better to the dull underside of the leaf. A flat leaf also makes spreading easier.',
          cue: 'the leaf lies flat and does not curl. It is completely dry when you touch it.',
        },
        {
          title: 'Spread the batter',
          text: 'Put 2–3 tablespoons of batter in the middle of the leaf. Use the back of a spoon or your wet fingers to spread it outward. Make a thin, even layer, about 2–3 mm thick. Cover most of the leaf, but leave a 1/2-inch border at the edges. Smooth any bumps with a wet fingertip.',
          why: 'A thin, even layer cooks through in the time the leaf takes to steam. It becomes a soft sheet that bends easily. You can fold it without cracking.',
          cue: 'the batter forms a smooth, even sheet. There are no gaps where the leaf shows through.',
        },
        {
          title: 'Fill and fold',
          text: 'Spoon 1–2 tablespoons of the filling in a line down the centre of the batter, along the middle rib. Fold one side of the leaf over the filling. Then fold the other side over it so that the edges meet. Press the edges lightly, so that the batter seals them.',
          why: 'Folding closes in the filling, so it steams in its own moisture. A gentle press seals the edges, so the filling does not leak.',
          cue: 'the folded leaf looks like a neat, thin parcel. You cannot see the filling at the sides.',
        },
        {
          title: 'Steam the patoli',
          text: 'Place the folded leaves in the steamer with the join side down. Keep them in a single layer, or put a leaf between each layer to stop sticking. Close the lid tightly. Steam over boiling water for 15–20 minutes on medium-high heat.',
          why: 'The steam cooks the rice batter. It also sends the smell of the turmeric leaf into the sweet. Batter that is not fully cooked is pasty and tastes raw.',
          cue: 'the leaf turns a deep olive-green. The kitchen smells strongly of turmeric and rice. When you open one parcel, the batter inside is firm and cooked through.',
        },
        {
          title: 'Rest and serve in the leaf',
          text: 'Switch off the heat. Leave the parcels in the covered steamer for 2 minutes. Lift them out with tongs and serve them hot, still in the leaf. Keep a teaspoon of ghee or coconut milk on the side. Each person peels the leaf away at the table.',
          why: 'Serving in the leaf keeps the smell until the moment of eating. It also keeps the sweet warm.',
          cue: 'when you open a leaf, steam rises. The rice layer is soft and slightly see-through, and the filling is shiny.',
        },
        {
          title: 'Make nevri (optional, fried)',
          text: 'For nevri, mix 1 cup maida or rice flour with 2 tablespoons hot ghee and a pinch of salt. Add enough warm water to make a firm dough. Rest it for 30 minutes. Roll thin discs 4 inches wide. Place a teaspoon of the same coconut-jaggery filling on one half. Fold it into a half-moon and press the edges shut with a fork. Fry in oil on medium-low heat for 4–5 minutes until golden.',
          why: 'Nevri is the festival sweet that keeps. It is crisp and lasts for days. Patoli is soft and best eaten fresh. Frying on low heat cooks the dough through without burning the sugar.',
          cue: 'the nevri is golden-brown, crisp and sealed. No filling leaks into the oil.',
        },
      ],
      offering:
        'Patoli is offered with ghee to Ganesha on the day of Chavath, along with the fruits and vegetables of the matoli canopy. Nevri is deep-fried at the same time as a second sweet.',
      ritual: [
        'Make the patoli and nevri after a bath. Keep the first of the batch aside for the deity before anyone tastes it.',
        'Place the patoli, still in its leaf, on a clean banana leaf or plate in front of the Ganesha idol. Keep the nevri beside it. Add fruits, the produce from the matoli and a bowl of ghee.',
        'Light the lamp and incense. To offer the naivedya, sprinkle a few drops of water around the plate. Fold your hands and say Ganesha’s name. Keep the plate in front of the idol for a few minutes.',
        'After the aarti, open the first patoli. Place a small portion at the idol’s feet as a final offering. Then serve the rest as prasad, first to the elders, then to children and guests.',
        'Some families follow the custom of daily naivedya. If yours does, offer a freshly made batch each morning through the days of the festival.',
      ],
      serving:
        'Serve patoli hot, in the leaf. Keep a teaspoon of ghee or fresh coconut milk (narlacho ros) on the side. Offer nevri on a plate with tea or milk. In a Goan or Konkani home the festival meal has more dishes. There is sol kadhi, rice, vegetable dishes and several other sweets such as kheer and modak.',
      storage:
        'Patoli is best eaten on the day it is made. It keeps for 1 day at room temperature in its leaves. It keeps for 2 days in the fridge. Steam it again for 5 minutes. Nevri keeps for 2 weeks in an airtight tin at room temperature.',
      troubleshooting: [
        {
          problem: 'The batter slides off the leaf',
          fix: 'The leaf is wet or the batter is too thin. Wipe the leaf completely dry. To thicken the batter, add a tablespoon of rice flour. Or grind it for a minute longer without adding water.',
        },
        {
          problem: 'The batter cracks or breaks when folding',
          fix: 'The layer was too thick, or you folded it after it had cooled. Spread it thinner (2–3 mm). Fold it immediately after filling, while the batter is still fresh and bends easily.',
        },
        {
          problem: 'The filling leaks out during steaming',
          fix: 'The filling was too wet or the edges were not pressed together. Cook the filling until it forms lumps, and cool it fully. Press the edges firmly or tuck the folded ends underneath.',
        },
        {
          problem: 'The nevri open up in the oil',
          fix: 'The edges were not sealed, or there was too much filling. Wet the edge of the dough with water before you press it shut. Use just 1 teaspoon of filling.',
        },
      ],
      variations: [
        'Banana-leaf patoli: if you cannot get turmeric leaves, use banana leaf cut in 8-inch squares. Hold the pieces over a flame for a moment, so that they bend easily. The taste is milder but the method is the same.',
        'Rice-flour patoli: if you do not have a grinder, mix 1 cup fine rice flour with 1/2 cup water and a pinch of salt. This makes a thick batter. Let it rest for 10 minutes before spreading.',
        'Patoli with jackfruit: in some parts of Karnataka and Goa, people add ripe jackfruit pieces to the filling during the jackfruit season.',
        'Sesame filling: some families add 1 tablespoon of roasted sesame seeds to the coconut-jaggery filling for a nutty taste.',
        'Vegan: use coconut oil in place of ghee. Apart from the ghee, the recipe has no animal products. Jain households may skip the nevri because of the maida, but the patoli itself is fine.',
        'For a fast (vrat): use sama flour or singhara flour for the batter, and sendha namak in place of salt.',
      ],
      tips: [
        'Turmeric leaves are what make this dish special. You can use banana leaf in their place, but it does not have the same smell.',
        'For Nevri, roll a thin disc of a sweet dough (maida, ghee). Fill it, fold it into a half-moon and deep fry on a medium flame.',
        'Dry the leaves completely, or the batter will not stick.',
        'Make a test patoli first. Open it to check that the batter is cooked through.',
        'Wash the leaves just before you use them. They go limp quickly once they are cut.',
      ],
      differs: 'A steamed rice roll wrapped in a leaf, not a dumpling.',
    },
  ],
}

export default recipe
