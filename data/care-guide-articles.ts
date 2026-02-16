import { CareGuideArticle, AnimalCategory, Difficulty } from '../types';

export const CARE_GUIDE_ARTICLES: CareGuideArticle[] = [
  // ─── LIZARDS (3) ────────────────────────────────────────────────────────────
  {
    id: 'article-001',
    slug: 'complete-leopard-gecko-diet-guide',
    title: 'Complete Leopard Gecko Diet Guide',
    category: AnimalCategory.LIZARDS,
    author: 'Tiny Tails and Scales Team',
    date: 'January 15, 2025',
    readTime: '9 min read',
    difficulty: Difficulty.BEGINNER,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBluQ6h1ndPeb4cDfnP2ueHCQMr7yp7kTBVa1c4jeWMjvzVKeLmosQsrr3b0EbsQwJw0vq1xtExV1HampTmJTBkYa0H33UEC6JxEZpDiumrAGR0XtX1EcotNrDHasfvMZKwMdd9CXZvssJD1xbqVMmX1kyNmQMMrW0rx4BljgZb2CJ8SPspxnb-woG1gnbq2Wb-P_IMdHJ6jnQVeKeISFUZ03OGllQBnUsYgIzNQ7wGzk7fjHTIn1-T2WEIdy1iWgfnjoOlF1UGWIg',
    excerpt:
      'Learn exactly what to feed your leopard gecko at every life stage, from hatchling to adult. This guide covers staple feeders, supplementation schedules, and common dietary mistakes.',
    sections: [
      {
        heading: 'Staple Feeder Insects',
        content:
          'Leopard geckos thrive on a rotation of gut-loaded insects rather than a single feeder type. Dubia roaches and mealworms make excellent staples because they are nutritious, easy to digest, and readily accepted by most geckos. Black soldier fly larvae are another outstanding option due to their naturally high calcium-to-phosphorus ratio. Avoid using wild-caught insects, as they may carry parasites or pesticide residue that can harm your gecko.',
      },
      {
        heading: 'Supplementation Schedule',
        content:
          'Calcium without D3 should be dusted on feeders at every meal for juveniles and every other feeding for adults. Calcium with D3 is offered once or twice per week to ensure proper bone development, especially for geckos without UVB lighting. A multivitamin powder containing vitamin A in the retinol form should be dusted once per week. Always keep a small dish of plain calcium powder inside the enclosure so the gecko can self-regulate its intake.',
      },
      {
        heading: 'Feeding Frequency by Age',
        content:
          'Hatchlings and juveniles under six months old should be fed daily, offering as many appropriately sized insects as they will consume in a 15-minute window. Sub-adults between six and twelve months can transition to feeding every other day. Adults over one year old do well on three to four feedings per week. Overfeeding adult leopard geckos is a common mistake that leads to obesity and fatty liver disease.',
      },
      {
        heading: 'Gut-Loading Your Feeders',
        content:
          'The nutritional value of a feeder insect depends heavily on what it has eaten in the 24 to 48 hours before being offered to your gecko. High-quality gut-load ingredients include dark leafy greens, carrots, sweet potatoes, and commercial gut-load diets. Avoid citrus fruits and high-oxalate vegetables like spinach, which can bind calcium and reduce its availability. Properly gut-loaded feeders effectively deliver vitamins and minerals that plain insects lack.',
      },
      {
        heading: 'Common Dietary Mistakes',
        content:
          'Feeding only one type of insect leads to nutritional deficiencies over time, even if that insect is considered a staple. Waxworms and butterworms are extremely high in fat and should only be used as occasional treats or to help underweight geckos gain mass. Offering prey items that are too large, generally anything wider than the space between the gecko\'s eyes, can cause impaction or regurgitation. Never leave uneaten crickets in the enclosure overnight, as they can bite and stress your gecko.',
      },
    ],
    relatedSpecies: ['leopard-geckos', 'african-fat-tailed-geckos'],
  },
  {
    id: 'article-002',
    slug: 'bearded-dragon-lighting-setup',
    title: 'Bearded Dragon Lighting Setup',
    category: AnimalCategory.LIZARDS,
    author: 'Tiny Tails and Scales Team',
    date: 'March 8, 2025',
    readTime: '10 min read',
    difficulty: Difficulty.BEGINNER,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDl64OsFBOXBA4h0vsNs6dSM_zNUWXdDOTbcr3qJceG7oedY5rBh8clWRxKeex-EgoL6rKg3ZS4mKHtxbIRLgoL_7OjIo66vckf9hkyZZO74g-GQ6O3SGAdtvx5jVabti1f4LMg8pqTG8mSzMgqOOIMoBYcHMscjK4ZI8UnywfuzMo4p91FRMWLh8HuxN1rGN2ZM09YNEudvuohApMKsd2Rc2qFdM_DwrfrHuGMvmI0OzAA0J1yAtP_W1vg-ijB2EfZCmQdW622sTM',
    excerpt:
      'Proper lighting is the single most important factor in bearded dragon health. This guide explains UVB requirements, basking temperatures, and photoperiod cycles.',
    sections: [
      {
        heading: 'UVB Lighting Requirements',
        content:
          'Bearded dragons are desert-dwelling lizards that require high-output UVB lighting to synthesize vitamin D3 and metabolize calcium. A T5 high-output linear fluorescent bulb rated at 10 to 12 percent UVB is the gold standard for most enclosure sizes. The bulb should span roughly two-thirds the length of the enclosure to create a proper UVB gradient. Mount the fixture inside the enclosure or directly on top of a mesh screen lid, keeping in mind that mesh can filter out 30 to 50 percent of UVB output. Replace UVB bulbs every six months even if they still produce visible light, because UVB output degrades well before the bulb burns out.',
      },
      {
        heading: 'Basking Spot Setup',
        content:
          'The basking zone should reach surface temperatures of 105 to 110 degrees Fahrenheit for adults and 100 to 105 degrees for juveniles. A halogen flood bulb is the most effective choice for a basking heat source because it produces infrared-A radiation that penetrates deep into tissue, closely mimicking natural sunlight. Position the basking bulb at one end of the enclosure to create a thermal gradient that allows the dragon to thermoregulate. Use a digital probe thermometer or infrared temperature gun to verify surface temperatures rather than relying on stick-on analog gauges, which are notoriously inaccurate.',
      },
      {
        heading: 'Photoperiod and Day-Night Cycle',
        content:
          'Maintaining a consistent day-night cycle is essential for regulating your bearded dragon\'s circadian rhythm, appetite, and hormonal health. During spring and summer, provide 14 hours of light and 10 hours of darkness. In fall and winter, reduce the photoperiod to 10 to 12 hours of light to mimic seasonal changes, which can encourage natural brumation behavior. Use a reliable plug-in timer to automate your lighting schedule and prevent accidental disruptions. All lights, including UVB and basking, should be turned off at night to allow a natural temperature drop.',
      },
      {
        heading: 'Nighttime Heating',
        content:
          'Bearded dragons tolerate nighttime temperature drops down to about 65 degrees Fahrenheit without issue, so supplemental nighttime heating is usually unnecessary in most homes. If your room temperature falls below 60 degrees, a ceramic heat emitter connected to a thermostat is the safest option. Never use colored night bulbs marketed as reptile heat lamps, as research suggests these can disrupt sleep cycles even though they appear dim to human eyes. A radiant heat panel mounted on the ceiling of the enclosure is another excellent option for maintaining ambient warmth without producing light.',
      },
    ],
    relatedSpecies: ['bearded-dragons', 'uromastyx', 'collared-lizards'],
  },
  {
    id: 'article-003',
    slug: 'blue-tongue-skink-substrate-guide',
    title: 'Blue Tongue Skink Substrate Guide',
    category: AnimalCategory.LIZARDS,
    author: 'Tiny Tails and Scales Team',
    date: 'November 22, 2024',
    readTime: '7 min read',
    difficulty: Difficulty.INTERMEDIATE,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhLiEXcITgS15jjnMkFpR1Lu9s5O7-Q-jGCM3TqRPBaIUWEq3hs9ps7qT_NuC0Ejd_CQ5W6pDRvloJ07qZjj_NVj3OmjJ7GQUk1908Wk5SgrkZYz3CVI-F6Rw0ae1mNkRUcXgnbDoyHRlk4i-GNhB-inMpUXtEd6C_2zybTMc20fIoxEt421VanNGmkcaYWfepuJBl9r4INgq2hIRWSfqeI4p1vI1oW6lw0l21oi74G9PSqgQCQWDF3wwJcDh4-d6POsrA-pA_-6Y',
    excerpt:
      'Choosing the right substrate for your blue tongue skink depends on the species and its humidity needs. We compare the best options for Indonesian, Australian, and Irian Jaya localities.',
    sections: [
      {
        heading: 'Substrate Needs by Species',
        content:
          'Blue tongue skinks are a diverse group with species originating from very different climates, so a single substrate recommendation does not apply to all of them. Indonesian blue tongues such as Merauke and Halmahera localities require high humidity between 60 and 80 percent and benefit from moisture-retentive substrates. Northern and Eastern Australian species prefer drier conditions around 30 to 40 percent humidity and do best on substrates that do not hold excess moisture. Irian Jaya blue tongues fall somewhere in between, tolerating moderate humidity around 50 to 60 percent.',
      },
      {
        heading: 'Best Substrates for High-Humidity Species',
        content:
          'For Indonesian blue tongue skinks, a mix of organic topsoil and cypress mulch works exceptionally well to maintain elevated humidity levels. Coconut coir or coconut husk chips can also be blended in to improve moisture retention without becoming waterlogged. The substrate layer should be at least three to four inches deep to allow burrowing behavior, which is a natural stress-relieving activity for these skinks. Mist the substrate regularly and monitor humidity with a digital hygrometer placed at substrate level to ensure consistent conditions.',
      },
      {
        heading: 'Best Substrates for Dry-Climate Species',
        content:
          'Australian blue tongue skinks do well on a blend of organic topsoil and washed play sand at roughly a 70-30 ratio, which provides a firm surface for walking and allows light burrowing. Paper towels or unprinted newspaper are also acceptable minimalist options, especially for quarantine setups or young animals that need close monitoring. Avoid pure sand, aspen shavings, and walnut shell substrates, as these can cause impaction or respiratory irritation. Spot-clean waste daily and replace the full substrate every four to six weeks to maintain hygiene.',
      },
      {
        heading: 'Substrates to Avoid',
        content:
          'Cedar and pine shavings release aromatic phenols that are toxic to reptiles and should never be used in any skink enclosure. Calcium sand, often marketed as digestible, can still clump in the digestive tract and lead to impaction if ingested in large quantities. Reptile carpet harbors bacteria in its fibers and can snag toenails, causing injury. Gravel and large bark chips pose a choking hazard for blue tongue skinks, which are enthusiastic and somewhat messy eaters that frequently ingest substrate along with their food.',
      },
    ],
    relatedSpecies: ['blue-tongue-skinks', 'pink-tongue-skinks', 'shingleback-skinks'],
  },

  // ─── SNAKES (3) ──────────────────────────────────────────────────────────────
  {
    id: 'article-004',
    slug: 'ball-python-humidity-guide',
    title: 'Ball Python Humidity Guide',
    category: AnimalCategory.SNAKES,
    author: 'Tiny Tails and Scales Team',
    date: 'February 2, 2025',
    readTime: '8 min read',
    difficulty: Difficulty.BEGINNER,
    image: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=800&h=400&fit=crop',
    excerpt:
      'Humidity issues are the number one cause of shedding problems and respiratory infections in ball pythons. Learn how to achieve and maintain the ideal 60 to 80 percent range.',
    sections: [
      {
        heading: 'Ideal Humidity Range',
        content:
          'Ball pythons originate from the grasslands and forest edges of West Africa, where ambient humidity typically sits between 55 and 80 percent depending on the season. In captivity, maintaining humidity in the 60 to 80 percent range ensures healthy respiratory function and clean, one-piece sheds. Humidity below 50 percent for prolonged periods commonly leads to retained shed, especially around the eyes and tail tip. During active shedding, temporarily raising humidity to 80 percent or slightly above helps the old skin separate cleanly.',
      },
      {
        heading: 'Choosing the Right Enclosure',
        content:
          'Glass tanks with screen lids are the most common cause of humidity struggles because the screen allows moisture to escape rapidly. If using a screen-top tank, cover 75 to 80 percent of the screen with aluminum foil, HVAC tape, or a fitted acrylic panel to trap humidity inside. PVC and plastic enclosures are far superior at retaining humidity with minimal effort. Tub-style rack systems naturally hold moisture well and are an economical option for keepers with multiple ball pythons.',
      },
      {
        heading: 'Substrate and Water Sources',
        content:
          'Coconut husk, cypress mulch, and a topsoil-sphagnum moss blend are all excellent humidity-boosting substrates for ball pythons. A substrate depth of three to four inches allows you to pour water directly into the corners of the enclosure, which then evaporates slowly from the bottom up. Provide a water bowl large enough for the snake to soak in, positioned on the cool side to slow bacterial growth. Refill and clean the water bowl every two to three days, or immediately if the snake defecates in it.',
      },
      {
        heading: 'Monitoring and Troubleshooting',
        content:
          'Place a digital hygrometer at substrate level on the cool side of the enclosure for the most accurate humidity reading. Avoid analog dial hygrometers, which can be off by 10 to 20 percent in either direction. If humidity consistently drops below 60 percent despite substrate adjustments, adding a humid hide filled with damp sphagnum moss gives the snake a reliable microclimate retreat. Over-misting the enclosure to the point of standing water or a constantly soggy substrate can promote scale rot and bacterial infections, so balance is key.',
      },
    ],
    relatedSpecies: ['ball-pythons', 'blood-pythons', 'african-house-snakes'],
  },
  {
    id: 'article-005',
    slug: 'corn-snake-feeding-schedule',
    title: 'Corn Snake Feeding Schedule',
    category: AnimalCategory.SNAKES,
    author: 'Tiny Tails and Scales Team',
    date: 'July 19, 2024',
    readTime: '7 min read',
    difficulty: Difficulty.BEGINNER,
    image: 'https://images.unsplash.com/photo-1570741066052-817c6de995c8?w=800&h=400&fit=crop',
    excerpt:
      'Corn snakes are enthusiastic feeders, but getting the prey size and frequency right at each growth stage is essential for healthy development. This guide breaks it all down.',
    sections: [
      {
        heading: 'Hatchling Feeding (0-6 Months)',
        content:
          'Newly hatched corn snakes should be offered their first meal five to seven days after their initial shed, which typically occurs within the first week of life. Pinky mice are the appropriate prey size for most hatchlings, though very small individuals may need pinky heads or legs to start. Feed hatchlings every five to six days to support their rapid growth rate. Always use pre-killed or frozen-thawed prey to eliminate the risk of bite injuries, even with tiny pinkies.',
      },
      {
        heading: 'Juvenile Feeding (6-18 Months)',
        content:
          'As your corn snake grows, increase prey size to fuzzies and then hoppers, following the general rule that the prey item should be roughly 1 to 1.5 times the width of the snake at its widest point. Juveniles should be fed every seven days, which provides enough energy for continued growth without overfeeding. Transition between prey sizes gradually and watch for visible lumps that disappear within 48 hours as a sign of correct sizing. Regurgitation is a serious issue in young corn snakes and is most commonly caused by handling too soon after feeding or offering prey that is too large.',
      },
      {
        heading: 'Adult Feeding (18+ Months)',
        content:
          'Adult corn snakes typically eat one appropriately sized adult mouse every 10 to 14 days. Some larger adults can take small weaner rats, but most do perfectly well on a diet of medium to large adult mice for their entire lives. Overfeeding adult corn snakes is one of the most common husbandry mistakes and leads to obesity, fatty liver disease, and shortened lifespan. You should be able to see a slight but defined body shape with visible muscle tone rather than a round, sausage-like appearance.',
      },
      {
        heading: 'Frozen-Thawed Feeding Tips',
        content:
          'Thaw frozen rodents in the refrigerator for 8 to 12 hours or in a sealed bag placed in warm water for 20 to 30 minutes before offering them. Warm the thawed prey item slightly above room temperature by briefly dipping it in warm water, which enhances the thermal signature and triggers a feeding response. Present the prey with long tongs or hemostats, gently wiggling it in front of the snake to simulate movement. Never microwave frozen prey, as this creates hot spots that can burn the snake internally and also causes uneven thawing.',
      },
    ],
    relatedSpecies: ['corn-snakes', 'rat-snakes', 'king-snakes'],
  },
  {
    id: 'article-006',
    slug: 'snake-shedding-problems-and-solutions',
    title: 'Snake Shedding Problems & Solutions',
    category: AnimalCategory.SNAKES,
    author: 'Tiny Tails and Scales Team',
    date: 'October 5, 2024',
    readTime: '8 min read',
    difficulty: Difficulty.INTERMEDIATE,
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&h=400&fit=crop',
    excerpt:
      'Retained shed is one of the most common health issues in captive snakes. Learn how to identify, treat, and prevent shedding problems before they become serious.',
    sections: [
      {
        heading: 'Understanding the Shed Cycle',
        content:
          'Snakes shed their entire skin in a process called ecdysis, which is triggered by growth and occurs throughout their lives. The pre-shed phase typically lasts 7 to 14 days and is marked by dulled coloration, milky blue eyes, and reduced appetite. During this time the snake secretes a fluid layer between the old and new skin, which is why the eyes appear opaque. Most healthy snakes in proper conditions will shed their skin in one complete piece from nose to tail tip. Handling should be minimized during the pre-shed phase because the snake has limited vision and may be more defensive.',
      },
      {
        heading: 'Common Causes of Retained Shed',
        content:
          'Low humidity is by far the most frequent cause of incomplete or retained sheds in captive snakes. Dehydration from insufficient water access compounds the problem, as the fluid layer between old and new skin fails to form properly. Mites can disrupt the shedding process by irritating the skin surface and causing the old layer to adhere in patches. Scarring from old injuries, burns, or infections can also create localized areas where shed consistently sticks. Inadequate cage furniture that provides rough surfaces for the snake to rub against makes it harder for the snake to initiate the shed.',
      },
      {
        heading: 'Treating Retained Shed Safely',
        content:
          'For mild cases of retained shed on the body, place the snake in a shallow, lukewarm water bath for 15 to 20 minutes to soften the stuck skin. After soaking, gently assist removal by allowing the snake to crawl through a damp, warm towel held loosely in your hands. Retained eye caps require extreme caution and should ideally be addressed by a reptile veterinarian, as improper removal can permanently damage the spectacle and the eye beneath it. Never peel stuck shed off forcefully, as this can tear living tissue and create wounds susceptible to infection. A humidity box filled with damp sphagnum moss and placed in the enclosure can help the snake self-resolve minor retained patches.',
      },
      {
        heading: 'Prevention Strategies',
        content:
          'Maintain species-appropriate humidity levels at all times, not just during shedding, to ensure the skin stays hydrated between shed cycles. Provide a large enough water bowl for the snake to fully submerge in, as many species soak during pre-shed to aid the process. Include rough-textured decor such as cork bark, rock features, and branches that give the snake surfaces to initiate skin separation. Monitor your snake during and after every shed to catch problems early, keeping a log of shed dates and quality to track patterns over time.',
      },
    ],
    relatedSpecies: ['ball-pythons', 'corn-snakes', 'king-snakes', 'boa-constrictors'],
  },

  // ─── AMPHIBIANS (2) ──────────────────────────────────────────────────────────
  {
    id: 'article-007',
    slug: 'dart-frog-vivarium-setup',
    title: 'Dart Frog Vivarium Setup',
    category: AnimalCategory.AMPHIBIANS,
    author: 'Tiny Tails and Scales Team',
    date: 'April 12, 2025',
    readTime: '11 min read',
    difficulty: Difficulty.INTERMEDIATE,
    image: 'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=800&h=400&fit=crop',
    excerpt:
      'Building a bioactive vivarium for poison dart frogs is one of the most rewarding projects in the hobby. This guide walks you through drainage, substrate, planting, and microfauna.',
    sections: [
      {
        heading: 'Enclosure Selection and Drainage Layer',
        content:
          'A front-opening glass terrarium with dimensions of at least 18 by 18 by 18 inches is suitable for a pair of smaller dart frog species such as Dendrobates tinctorius or Ranitomeya. The drainage layer is the foundation of any successful vivarium and should be two to three inches of lightweight expanded clay aggregate, often sold as LECA or hydroton. Place a fine mesh screen or fiberglass window screen on top of the drainage layer to prevent the substrate from sinking down and clogging the drainage. Install a bulkhead fitting or small PVC drain pipe at the bottom to allow excess water removal, which prevents the substrate from becoming waterlogged and anaerobic.',
      },
      {
        heading: 'Substrate and Leaf Litter',
        content:
          'The substrate layer should consist of a tropical soil mix: roughly equal parts organic topsoil, coconut coir, and orchid bark, blended to create a well-draining yet moisture-retentive medium. Apply a two to three inch layer of this mix on top of the mesh barrier for adequate root growth and microfauna habitat. A generous layer of dried leaf litter, preferably live oak, magnolia, or Indian almond leaves, should cover the entire substrate surface. Leaf litter serves as both a food source for the microfauna cleanup crew and a hiding area where dart frogs feel secure and display more natural behavior.',
      },
      {
        heading: 'Live Plants and Hardscape',
        content:
          'Bromeliads are essential dart frog vivarium plants because many species use the water-filled leaf axils for egg deposition and tadpole rearing. Pothos, Ficus pumila, Peperomia, and various mosses fill in the background and ground level beautifully while tolerating high humidity. Driftwood branches and cork bark flats create climbing surfaces and visual barriers that reduce stress in communal setups. When planting, establish the hardscape first and then tuck plants into crevices and soil pockets, misting heavily for the first two weeks to help roots establish.',
      },
      {
        heading: 'Microfauna and Bioactive Cycling',
        content:
          'A thriving cleanup crew of tropical springtails and dwarf white isopods is essential for breaking down frog waste, decaying leaves, and mold before it becomes a problem. Seed the vivarium with cultures of both springtails and isopods at least two to four weeks before introducing frogs, allowing populations to establish in the substrate and leaf litter. Springtails also serve as a supplemental food source for smaller dart frog species and recently morphed froglets. Mist the vivarium daily and monitor microfauna activity by checking under leaf litter and cork bark pieces to confirm the populations are thriving.',
      },
      {
        heading: 'Lighting and Climate Control',
        content:
          'A 6500K LED light fixture running for 10 to 12 hours daily provides adequate illumination for plant growth without generating excessive heat. Dart frogs prefer temperatures between 70 and 78 degrees Fahrenheit and can be stressed or killed by sustained temperatures above 85 degrees. Humidity should remain between 80 and 100 percent, maintained by a combination of daily misting and the closed or semi-closed design of the vivarium. A small computer fan mounted at the top of the enclosure provides gentle air circulation that discourages stagnant air and mold growth without overly drying the environment.',
      },
    ],
    relatedSpecies: ['poison-dart-frogs', 'mantellas', 'reed-frogs'],
  },
  {
    id: 'article-008',
    slug: 'axolotl-water-quality-guide',
    title: 'Axolotl Water Quality Guide',
    category: AnimalCategory.AMPHIBIANS,
    author: 'Tiny Tails and Scales Team',
    date: 'September 30, 2024',
    readTime: '9 min read',
    difficulty: Difficulty.INTERMEDIATE,
    image: 'https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=800&h=400&fit=crop',
    excerpt:
      'Axolotls are extremely sensitive to water chemistry, and poor water quality is the leading cause of illness in captivity. Master the nitrogen cycle, temperature, and parameters to keep your axolotl thriving.',
    sections: [
      {
        heading: 'The Nitrogen Cycle',
        content:
          'Before adding an axolotl to any aquarium, the tank must be fully cycled, meaning it has established colonies of beneficial bacteria that convert toxic ammonia into nitrite and then into less harmful nitrate. Cycling a new tank typically takes four to eight weeks using a fishless cycling method with a bottled ammonia source. Ammonia and nitrite must both read zero parts per million on a liquid test kit before the tank is safe for an axolotl. Skipping or rushing the cycle is the single most common and dangerous mistake new axolotl keepers make, often resulting in chemical burns to the gills and skin.',
      },
      {
        heading: 'Ideal Water Parameters',
        content:
          'Axolotls require water temperatures between 60 and 68 degrees Fahrenheit, with sustained temperatures above 72 degrees causing stress, appetite loss, and increased susceptibility to fungal infections. The pH should remain between 7.0 and 8.0, which is within the range of most municipal tap water after dechlorination. General hardness between 7 and 14 dGH provides the minerals axolotls need for healthy gill function and slime coat production. Nitrate levels should be kept below 20 parts per million through regular water changes, as prolonged exposure to high nitrates causes lethargy and gill deterioration.',
      },
      {
        heading: 'Filtration and Water Changes',
        content:
          'Axolotls produce a significant amount of waste relative to their size, so a filter rated for 1.5 to 2 times the actual tank volume is recommended. Sponge filters and hang-on-back filters with baffled outflows work best because axolotls are sensitive to strong currents that stress their gills and make feeding difficult. Perform 20 to 30 percent water changes weekly using dechlorinated water that has been temperature-matched to the tank. Always use a liquid water conditioner that neutralizes chlorine, chloramine, and heavy metals, and avoid water softeners or pH-altering chemicals.',
      },
      {
        heading: 'Dechlorination and Tap Water Safety',
        content:
          'Chlorine and chloramine in municipal tap water are lethal to axolotls and the beneficial bacteria in your filter, so every drop of new water must be treated with a quality dechlorinator. Products containing sodium thiosulfate are effective and affordable, with popular options available at any pet store. If your municipality uses chloramine rather than free chlorine, confirm that your conditioner specifically neutralizes chloramine, as some basic dechlorinators only address free chlorine. Let treated water sit for 15 minutes and reach the target temperature before adding it to the tank to avoid shocking your axolotl with sudden parameter swings.',
      },
    ],
    relatedSpecies: ['axolotls', 'tiger-salamanders', 'fire-belly-newts'],
  },

  // ─── INVERTEBRATES (2) ────────────────────────────────────────────────────────
  {
    id: 'article-009',
    slug: 'tarantula-enclosure-setup',
    title: 'Tarantula Enclosure Setup',
    category: AnimalCategory.INVERTEBRATES,
    author: 'Tiny Tails and Scales Team',
    date: 'June 14, 2024',
    readTime: '8 min read',
    difficulty: Difficulty.INTERMEDIATE,
    image: 'https://images.unsplash.com/photo-1568393691622-c7ba131d63b4?w=800&h=400&fit=crop',
    excerpt:
      'Whether you keep a terrestrial, fossorial, or arboreal species, getting the enclosure setup right is critical for tarantula health and longevity. This guide covers all three lifestyles.',
    sections: [
      {
        heading: 'Terrestrial Species Setup',
        content:
          'Terrestrial tarantulas like Brachypelma hamorii and Grammostola pulchra need floor space rather than height, with an enclosure footprint of roughly two to three times the spider\'s leg span in each direction. Provide four to five inches of substrate using a mix of coconut coir and organic topsoil, which holds burrows well and maintains moderate humidity. A cork bark half-round or piece of angled bark serves as a starter hide that the tarantula will web up and modify to its liking. The most critical safety consideration is limiting the distance between the substrate surface and the enclosure lid to no more than 1.5 times the spider\'s body length, as falls can rupture the fragile abdomen of heavy-bodied terrestrial species.',
      },
      {
        heading: 'Arboreal Species Setup',
        content:
          'Arboreal tarantulas such as Caribena versicolor and Psalmopoeus irminia require vertically oriented enclosures with ample climbing surfaces and cross-ventilation. Cork bark tubes mounted vertically give the spider a natural retreat where it will construct elaborate web tunnels. Provide two to three inches of substrate on the floor to cushion any potential falls and maintain ambient humidity. Good cross-ventilation through opposing mesh panels is especially important for arboreal species, as stagnant humid air in sealed enclosures is a leading cause of death in slings and juveniles of these species.',
      },
      {
        heading: 'Water, Humidity, and Ventilation',
        content:
          'Every tarantula enclosure should contain a shallow water dish, even for desert species, refilled with clean dechlorinated water every few days. For species requiring higher humidity such as Theraphosa blondi or Megaphobema robustum, overflow the water dish slightly and maintain a damp substrate corner while keeping the opposite side dry. Ventilation is just as important as humidity, and enclosures should have adequate airflow to prevent mold growth and stagnant air. Drilling small ventilation holes in acrylic enclosures or choosing purpose-built terrariums with built-in vents ensures a healthy balance between moisture retention and air exchange.',
      },
      {
        heading: 'Heating and Lighting Considerations',
        content:
          'Most common tarantula species do well at room temperature between 68 and 78 degrees Fahrenheit, making supplemental heating unnecessary in climate-controlled homes. If heating is needed, a small heat mat attached to the side of the enclosure, never the bottom, and regulated by a thermostat prevents the substrate from drying out or overheating the burrow. Tarantulas do not require UVB lighting and are largely nocturnal, so ambient room lighting or a dim LED on a timer provides all the light needed. Direct sunlight and bright heat lamps should be avoided entirely, as they can rapidly overheat a small enclosure and kill the spider within minutes.',
      },
    ],
    relatedSpecies: ['tarantulas', 'jumping-spiders', 'scorpions'],
  },
  {
    id: 'article-010',
    slug: 'isopod-colony-care-guide',
    title: 'Isopod Colony Care Guide',
    category: AnimalCategory.INVERTEBRATES,
    author: 'Tiny Tails and Scales Team',
    date: 'December 3, 2024',
    readTime: '6 min read',
    difficulty: Difficulty.BEGINNER,
    image: 'https://images.unsplash.com/photo-1598662957563-ee4965d4d72c?w=800&h=400&fit=crop',
    excerpt:
      'Isopods are fascinating micro-pets and essential bioactive cleanup crews. Learn how to start, feed, and grow a thriving isopod colony from a small starter culture.',
    sections: [
      {
        heading: 'Setting Up the Colony Bin',
        content:
          'A 6-quart plastic storage bin with ventilation holes drilled into the lid makes an ideal starter enclosure for most isopod species. Fill the bin with a substrate mix of approximately 50 percent organic topsoil and 50 percent decayed hardwood leaf litter, moistened until it holds its shape when squeezed but does not drip. Add a generous layer of dried oak or magnolia leaves on top as both a food source and hiding cover. Place a few pieces of cork bark flat on the surface to create humid microhabitats where isopods will congregate and breed.',
      },
      {
        heading: 'Moisture Gradient',
        content:
          'The single most important factor in isopod husbandry is maintaining a moisture gradient across the enclosure, with one side damp and the other side dry. Mist the damp side every two to three days while leaving the dry side untouched, allowing the isopods to self-regulate their hydration needs by moving between zones. Species like Porcellio laevis and Armadillidium vulgare tolerate drier conditions, while Cubaris and Porcellionides pruinosus prefer consistently higher humidity. Without a proper moisture gradient, colonies either desiccate and crash or become waterlogged and develop mold and mite infestations.',
      },
      {
        heading: 'Diet and Supplementation',
        content:
          'Decaying leaves are the primary food source and should always be available in excess within the colony bin. Supplement with calcium-rich foods such as cuttlebone, dried eggshell, or limestone pieces, which are essential for proper exoskeleton development during molting. Protein can be offered weekly in the form of dried shrimp, fish flakes, or small amounts of freeze-dried insects. Fresh vegetables like carrots, zucchini, and squash are eagerly consumed and should be removed within 48 hours to prevent mold growth.',
      },
      {
        heading: 'Breeding and Colony Growth',
        content:
          'Most isopod species breed readily in captivity once their environmental needs are met, with females carrying eggs in a fluid-filled marsupium on their underside for three to five weeks before releasing miniature offspring called mancae. A starter culture of 10 to 15 individuals can grow into a thriving colony of hundreds within six months under ideal conditions. Avoid disturbing the colony frequently, as stress from excessive handling or substrate disruption can slow reproduction. Once the colony is well established, excess isopods can be separated to start new cultures, added to bioactive reptile and amphibian enclosures, or offered as nutritious feeders for small dart frogs and other micro predators.',
      },
    ],
    relatedSpecies: ['isopods', 'millipedes', 'springtails'],
  },
];
