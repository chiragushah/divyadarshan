import type { PrasadRecipe } from '../types'

const recipe: PrasadRecipe = {
  id: 'makhan-mishri',
  name: 'Makhan-Mishri',
  alsoCalled: 'Makkhan Misri · Loni · Vennai · माखन मिश्री',
  category: 'Offering mix',
  summary: 'Fresh white butter with rock sugar. It is the naivedyam of Bal Krishna.',
  meaning:
    'Butter is the best-known offering of Krishna. He is the makhan-chor, the little butter thief of Gokul. The offering looks very simple. It is fresh white butter with no salt, churned the same morning from cow’s milk curd. Crystals of mishri (rock sugar) and a leaf of tulsi go on top. Its value is in the freshness and the purity of the milk. It is not in many ingredients or difficult steps. That is why it is one of the hardest prasads to do well. In Braj it is made at home before Janmashtami. In Pushtimarg temples it is offered every day as part of the morning and evening bhog. In the south the same white butter is called vennai. There it is offered on Gokulashtami along with seedai and murukku. The name changes, but the idea is the same. Take the cream of the milk, make it with your own hands, and offer the first of it to the child god.',
  variants: [
    {
      id: 'braj',
      region: 'Braj & Uttar Pradesh',
      culture: 'Vaishnava and Pushtimarg households',
      title: 'Homemade white butter with mishri',
      intro:
        'Butter is churned at home from curd made from cow’s milk. Then it is washed and chilled. A pinch of mishri is placed on top and a tulsi leaf is added.',
      story:
        'In the villages of Braj, the day began with churning. Before sunrise, the women of Nandgaon and Gokul would sit at the madhani. This is the wooden churning rod with its rope. The steady beat of the churn was the sound of the morning. The child Krishna stole butter from hanging pots, and his mouth was white with it. These stories are among the most loved in the Bhagavata Purana. So white butter became the child’s own food. It is soft, mild and sweet from the cream, and it is offered with a little sugar.\n\nMishri is the clear crystals of rock sugar. It is the traditional sweetener because temples see it as pure, cooling and not processed. A bit of mishri melting slowly on soft butter is the best-known taste of Braj bhog. Pushtimarg temples such as Nathdwara offer makhan-mishri every day. On Janmashtami it is the first thing placed before the newborn Lord at midnight.\n\nAt home, making the butter yourself changes the offering. You set the milk the evening before. You wake early to churn. You wash the butter in cold water until the water runs clear. All this is a small act of devotion in itself. Households that cannot churn use fresh white butter with no salt from a dairy they trust. But those who make it at home say the smell is clearly different.',
      serves: '8–10 small servings (about 1 tbsp butter each)',
      prep: '20 min, plus overnight setting of curd',
      cook: '10 min churning, plus 15 min washing and chilling',
      equipment: [
        'Heavy steel or earthen pot for setting curd — thick walls keep an even warmth overnight. Thin pots cool too quickly and the curd stays watery',
        'Wooden madhani (churning rod), or a hand blender used at the lowest setting — a madhani churns gently and gives soft, whole butter. A blender is faster, but use it in short bursts so that it does not get too hot',
        'Deep, wide steel vessel for churning — a tall narrow pot splashes. A wide one keeps the butter together as it collects',
        'Two large bowls of ice-cold water — one for washing the butter, and one spare to change the water',
        'Clean steel plate and a small steel katori — for shaping and offering. Do not use plastic, which can spoil the taste of the butter',
        'Fine muslin cloth (thin cotton cloth, optional) — to strain the buttermilk and to press extra water from the butter',
      ],
      ingredients: [
        {
          group: 'For setting the curd',
          items: [
            '2 litres full-fat cow milk — fresh, and unhomogenised if possible. Milk with more cream gives more butter. Buffalo milk works, but it gives a heavier, whiter butter with a different taste',
            '2 tbsp fresh curd (starter) — from a mild, sweet curd that was set recently. Sour old curd makes sour butter',
          ],
        },
        {
          group: 'For churning and washing',
          items: [
            '1 cup (240 ml) cold water, for churning — helps the small grains of butter come together and keeps the mixture cool',
            '8–10 ice cubes — keep the butter firm during churning and washing. Warm butter turns oily',
            'Extra 3–4 cups very cold water, for washing — removes the buttermilk, which would turn the butter sour within hours',
          ],
        },
        {
          group: 'For the offering',
          items: [
            '3–4 tbsp mishri (rock sugar), lightly crushed — choose clear white crystals, not yellowish ones. Crush them roughly, so that they shine and melt slowly',
            '8–10 fresh tulsi leaves — washed and patted dry. Place them on top of the butter after it has been offered. Never cook them',
          ],
        },
      ],
      mise: [
        'Boil the milk once and cool it until it is lukewarm (just warm). Set it with the starter the evening before, so that the curd is ready by morning. Plan for 8–10 hours without moving it.',
        'Wash the churning vessel, madhani and plate with hot water and a clean cloth. Even a little soap or oil will spoil the butter.',
        'Keep ice cubes ready. Chill the washing water in the fridge, so that it is ice-cold when you need it.',
        'Wash the tulsi leaves and pat them dry. Crush the mishri in a mortar to the size of rice grains.',
        'Choose a cool time of day, best of all early morning. On a warm day, the butter will not come together properly. It will melt before you can shape it.',
      ],
      method: [
        {
          title: 'Boil and cool the milk',
          text: 'Pour the milk into a heavy pan. Bring it slowly to a boil on medium heat, and stir so that it does not stick. Let it boil for one minute and switch off. Cool it until it is lukewarm, about 40–42 degrees Celsius. When you dip a finger in, it should feel nicely warm, not hot.',
          why: 'Boiling kills unwanted bacteria (germs), so only the cultures from your starter grow. If the milk is too hot when you add the starter, the cultures die and the curd will not set. If it is too cool, the curd sets slowly and stays thin.',
          cue: 'You can keep your clean finger in the milk and count to ten with no pain. A thin skin of cream forms on the top.',
        },
        {
          title: 'Add the starter and set the curd overnight',
          text: 'Whisk the two tablespoons of curd with a little warm milk in a small bowl. Pour it into the milk and stir gently. Cover the pot with a lid or plate and wrap it in a clean cloth. Leave it in a warm corner of the kitchen for 8–10 hours, or overnight. Do not move it.',
          why: 'The live bacteria in the starter turn the milk sugar into lactic acid. This acid sets the milk into curd. If the pot moves while the curd sets, the soft curd breaks and turns watery.',
          cue: 'In the morning the curd is firm and set like a soft custard. When you tilt the pot, it comes away cleanly from the sides. It smells a little sour and sweet, not sharp.',
        },
        {
          title: 'Chill the curd slightly, then loosen it',
          text: 'If the weather is warm, keep the curd in the fridge for 30 minutes before churning. Then move it into the wide churning vessel. Break it up gently with a clean spoon. Add the cup of cold water and a few ice cubes.',
          why: 'Cream turns to butter best at 12–15 degrees Celsius. Warm curd churns into a loose, oily mass and not into firm grains. Cold water brings the heat down and helps the butter come together.',
          cue: 'The curd and water look like a thick, lumpy cloud of milky liquid. The vessel is cool when you touch it.',
        },
        {
          title: 'Churn steadily',
          text: 'Place the madhani in the centre of the vessel. Hold the handle between your palms and spin it back and forth at a steady speed. Or pull the rope one way and then the other. If you use a hand blender, run it on the lowest speed in 30-second bursts. Go on for 8–10 minutes.',
          why: 'Churning breaks the tiny drops of fat in the cream. They stick together and come apart from the liquid buttermilk. A steady speed collects the fat gently. Hard, fast churning cuts it into tiny crumbs that are difficult to collect.',
          cue: 'First the mixture froths. Then you will hear the sound change as small yellow-white grains appear. Soon white butter floats to the top in a soft lump. The liquid under it turns thin and watery.',
        },
        {
          title: 'Gather the butter',
          text: 'Stop churning when the butter has floated up and the buttermilk looks thin and cloudy. Dip a clean, cold, wet hand into the vessel. Scoop the butter into a large pale ball. Press it gently against the side of the vessel to squeeze out the buttermilk. Place it in a bowl of ice-cold water.',
          why: 'Cold, wet palms stop the butter from sticking and keep it firm as you collect it by hand. Warm hands make it soft, so dip them in ice water often.',
          cue: 'The butter forms one smooth, soft, creamy-white ball. It keeps its shape in your hand and leaves the buttermilk behind.',
        },
        {
          title: 'Wash the butter',
          text: 'Knead the butter lightly in the cold water with your fingertips for 20–30 seconds. Pour off the cloudy water and add fresh ice-cold water. Repeat 3 or 4 times until the water stays clear. Lift the butter out. Press it gently between two clean palms to squeeze out the extra water.',
          why: 'Any buttermilk left in the butter will turn it sour quickly. Cold water washes it out without melting the butter. You are left with a clean, sweet white butter that keeps longer.',
          cue: 'The last wash water is clear. The butter feels smooth and a little like wax. No watery milk runs from it when you press it.',
        },
        {
          title: 'Shape the butter',
          text: 'Wet your palms with cold water. Roll the butter into small balls the size of a marble or a large grape. Or press it into a smooth dome (a round heap) on a clean steel plate. If the room is warm, chill it in the fridge for 10 minutes.',
          why: 'Small portions are easier to share, and they look beautiful on the plate. Chilling makes the butter firm, so the mishri sits on top and does not sink in.',
          cue: 'The balls keep their shape and shine softly. They do not stick to the plate.',
        },
        {
          title: 'Top with mishri and tulsi',
          text: 'Just before the offering, sprinkle plenty of crushed mishri over the butter. Place a tulsi leaf at the side or on top. Do not add salt, sugar powder or any other flavouring.',
          why: 'Mishri crystals stay crunchy for a few minutes and then start to melt into the butter. If you add them at the last moment, you get both the creamy butter and the crunchy crystals.',
          cue: 'The crushed mishri shines on the pale butter like dew. The tulsi leaf is bright green and fresh.',
        },
      ],
      offering:
        'It is offered at midnight to Bal Gopal, along with panjiri and panchamrit. It is shared with children first.',
      ritual: [
        'After the butter is made, place it in a clean steel katori or on a small steel plate that is used only for puja. Cover it with a clean cloth and keep it in the fridge until the time of offering.',
        'At midnight on Janmashtami, Krishna is born and the cradle is rocked. After this, bring the plate before the Bal Gopal image. Hold it with both hands and offer it with the words of your family’s prayer. Or simply say “Krishnarpanamastu”.',
        'Place a tulsi leaf on the butter. Light a ghee lamp and show the aarti to the deity. Keep the plate before the image for a few minutes while the bells ring and the conch is blown.',
        'Sprinkle a little water around the plate as a blessing, and then lift it. In many homes the first small portion is touched to the lips of the baby Krishna image.',
        'Give the butter on a clean spoon or in a small steel cup to every member of the household. Children come first. The eldest comes next, and guests follow.',
        'The leftover buttermilk is not thrown away. It is lightly spiced with roasted cumin and rock salt. It is also served as prasad the next day.',
      ],
      serving:
        'Serve it immediately after the offering. Give a small ball of butter with a few crystals of mishri on a steel spoon or in a katori. This is about one tablespoon per person. It is eaten as it is, with a clean spoon, along with panjiri and fruit. Do not serve it on hot food, because the heat would melt it.',
      storage:
        'White butter made this way keeps for only 2–3 days in the fridge. Keep it in an airtight steel or glass container and cover it with cold water. Change the water every day. Do not freeze it. Make it fresh for the offering. Use the rest as table butter, or melt it slowly to make ghee.',
      troubleshooting: [
        {
          problem: 'The butter does not gather, even after 15 minutes of churning',
          fix: 'The curd is probably too warm. Add a handful of ice cubes and a half cup of cold water. Rest the mixture in the fridge for 20 minutes, and churn again.',
        },
        {
          problem: 'The butter is greasy, soft and runs through your fingers',
          fix: 'The heat was too high and the butter has started to melt. Chill the whole vessel for 30 minutes. Then collect the butter with ice-cold hands and wash it in ice water.',
        },
        {
          problem: 'The butter tastes sour or smells sharp the next day',
          fix: 'Buttermilk was left in the butter, or the curd was left to set for too long. Wash the butter in more changes of cold water, until the water runs completely clear. Use curd that was set for a shorter time.',
        },
        {
          problem: 'The curd did not set overnight',
          fix: 'The milk was too hot or too cold when you added the starter, or the starter was weak. Warm the mixture gently until it is lukewarm. Leave it in a warm place for a few more hours. Or start again with a fresher starter.',
        },
        {
          problem: 'Very little butter is produced',
          fix: 'The milk was low in fat or skimmed. Use full-fat milk. Or collect the malai from several days’ boiled milk and keep it in the fridge. Then set that together with the curd.',
        },
      ],
      variations: [
        'Collect the cream (malai) from the top of boiled milk for several days and keep it in the fridge. Churn it with a spoon of curd. This gives more butter from less milk.',
        'In Gujarat and Rajasthan Pushtimarg temples, the butter is sometimes offered with larger sugar-candy lumps or sugar crystals in place of small mishri.',
        'South Indian vennai: the butter is made in the same way. But the leftover buttermilk is spiced with curry leaves, ginger and green chilli, and people drink it as neer mor.',
        'If you cannot churn at home, buy fresh white butter with no salt (not yellow, not salted) from a dairy you trust. Wash it in ice-cold water and shape it as in the recipe.',
        'For a fasting day, use only rock-sugar crystals. Do not use tulsi powder or spices. The plain butter and mishri is already suitable for most vrats (fasts) that allow dairy.',
        'Vegan households may offer coconut cream, chilled and whipped, with mishri. But it is a different offering, and it is not seen as traditional.',
      ],
      tips: [
        'Do not use any salt. The offering is always without salt, so that the child god’s food is sweet and pure.',
        'Keep everything cold: the vessel, your hands and the washing water. Cold matters more than anything else for good butter.',
        'Do not throw the buttermilk away. Drink it spiced, use it for kadhi, or cook with it. Wasting what is left over does not fit the tradition.',
        'Offer it as soon as it is shaped. White butter is at its sweetest and creamiest in the first hour.',
        'Use a clean spoon each time you touch it. A used spoon carries dirt into the butter, and then it spoils sooner.',
      ],
      differs: 'Fresh churned white butter with rock sugar crystals.',
    },
  ],
}

export default recipe
