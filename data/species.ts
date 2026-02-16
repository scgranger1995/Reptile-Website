import { Difficulty, SpeciesGuide } from '../types';

export const SPECIES_DATA: SpeciesGuide[] = [
  {
    id: '1',
    slug: 'leopard-gecko',
    name: 'Leopard Geckos',
    scientificName: 'Eublepharis macularius',
    difficulty: Difficulty.BEGINNER,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBluQ6h1ndPeb4cDfnP2ueHCQMr7yp7kTBVa1c4jeWMjvzVKeLmosQsrr3b0EbsQwJw0vq1xtExV1HampTmJTBkYa0H33UEC6JxEZpDiumrAGR0XtX1EcotNrDHasfvMZKwMdd9CXZvssJD1xbqVMmX1kyNmQMMrW0rx4BljgZb2CJ8SPspxnb-woG1gnbq2Wb-P_IMdHJ6jnQVeKeISFUZ03OGllQBnUsYgIzNQ7wGzk7fjHTIn1-T2WEIdy1iWgfnjoOlF1UGWIg',
    tags: ['Arid', 'Insectivore', 'Crepuscular'],
    lifespan: '15-20 years',
    adultSize: '8-11 inches',
    nativeRange: 'Afghanistan, Pakistan, and northwestern India',
    diet: 'Insectivore - crickets, mealworms, dubia roaches',
    summary:
      'Leopard geckos are one of the most popular pet reptiles in the world, prized for their docile temperament, striking patterns, and manageable care requirements. They are ground-dwelling lizards native to the arid grasslands and rocky deserts of South Asia, making them an excellent choice for keepers of all experience levels.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'A single adult leopard gecko thrives in a 20-gallon long tank at minimum, though a 40-gallon breeder is preferred for providing enrichment space. Use a solid substrate such as tile, paper towel, or a bioactive mix of organic topsoil and play sand to avoid impaction risks often associated with loose particle substrates. Provide at least three hides: a warm hide on the heated side, a cool hide on the unheated side, and a moist hide filled with damp sphagnum moss to assist with shedding. Adding cork bark, flat stones, and artificial plants creates climbing opportunities and visual barriers that reduce stress.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'Leopard geckos are strict insectivores and should be fed a rotation of gut-loaded crickets, dubia roaches, mealworms, and occasional treats like waxworms or hornworms. Juveniles should be fed daily, while adults do well on feedings every two to three days. All feeder insects should be dusted with calcium powder at every feeding and with a calcium-plus-D3 supplement once or twice a week. A small dish of pure calcium powder left in the enclosure allows the gecko to self-supplement as needed. Proper gut-loading of feeder insects with leafy greens, carrots, and commercial gut-load diets ensures optimal nutrient transfer.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'Leopard geckos are crepuscular, meaning they are most active at dawn and dusk, so they do not require intense UVB lighting. However, providing a low-level UVB source such as a T5 or T8 Shadedweller lamp at 5-7% UVB has been shown to improve bone density and overall vitality. The warm side of the enclosure should maintain a surface temperature of 88-92 degrees Fahrenheit using an under-tank heater or overhead halogen bulb regulated by a thermostat. The cool side should remain around 75-80 degrees Fahrenheit, and nighttime temperatures can safely drop to 68-72 degrees. A 12-hour light cycle mimics their natural photoperiod and supports healthy circadian rhythms.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'The most common health concerns in leopard geckos include metabolic bone disease (MBD) caused by calcium or D3 deficiency, which manifests as soft or deformed bones and lethargy. Impaction from ingesting loose substrate or oversized feeder insects can cause bloating and loss of appetite. Stuck shed, especially around the toes and tail tip, can restrict blood flow and lead to tissue loss if not addressed. Respiratory infections may develop if the enclosure is too cold or too humid, presenting as wheezing, mucus around the nostrils, or open-mouth breathing. Regular vet checkups with a reptile-experienced veterinarian and maintaining proper husbandry minimize most health risks.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Leopard geckos are widely regarded as one of the most handleable reptile species, making them ideal for beginners and families. New geckos should be given one to two weeks to acclimate before handling begins, starting with short five-minute sessions and gradually increasing duration. They rarely bite and tend to become docile and even curious with regular, gentle interaction. Always support their body fully and avoid grabbing or restraining their tail, as leopard geckos can drop their tails as a defense mechanism. While the tail does regenerate, it will not look the same as the original, so careful handling is essential.',
      },
    ],
  },
  {
    id: '2',
    slug: 'ball-python',
    name: 'Ball Pythons',
    scientificName: 'Python regius',
    difficulty: Difficulty.BEGINNER,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAKwnwOv7m5yMYGMYEb1VcBRPi2UaBMQRr_66D46D_39_skpZcbOk9jkuqrP5Q8hexLa7gB5bleqUxYZVxYBaTMqkxiF78IFMzbjpwwY9_Wm09rO-zs0ic2PPIlz2d1JLiOt0CG7SkyeFJmB2vsJskVZpN4Zy1Lld99SryRUDLNZ587zNwDNoPBqXhmwkkklhRM4W0hvudvO3gb_Hjjl1IzcA9fIJSTzdyaGUhdQhmvpsyIkiCqUh0Hc16-FTWl1QlwyHUvNQ_mM0Q',
    tags: ['Tropical', 'Carnivore', 'Nocturnal'],
    lifespan: '20-30 years',
    adultSize: '3-5 feet',
    nativeRange: 'West and Central Africa',
    diet: 'Carnivore - appropriately sized rats and mice',
    summary:
      'Ball pythons are the most popular pet snake in the world, beloved for their calm demeanor, manageable adult size, and the incredible variety of color and pattern morphs available. Native to the grasslands and open forests of West and Central Africa, these nocturnal constrictors are hardy and forgiving of minor husbandry mistakes, making them a superb beginner snake.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'An adult ball python requires a minimum enclosure size of 4 feet long by 2 feet deep by 2 feet tall, with PVC or front-opening enclosures being preferred for their excellent heat and humidity retention. Provide at least two snug-fitting hides, one on the warm end and one on the cool end, as ball pythons are notorious for refusing food when they feel insecure. A substrate of coconut fiber, cypress mulch, or a bioactive soil blend helps maintain the 60-70% ambient humidity these snakes need. A large water bowl, sturdy enough that the snake cannot tip it, should be available at all times and placed on the cool side to prevent excessive evaporation. Adding branches, cork rounds, and leaf litter encourages natural behaviors and provides environmental enrichment.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'Ball pythons are obligate carnivores that feed primarily on rodents, with prey size roughly matching the widest girth of the snake. Juveniles eat small mice or rat pups every 5-7 days, while adults transition to medium or large rats every 10-14 days. Frozen-thawed prey is strongly recommended over live feeding to prevent injuries to the snake and for convenience of storage. Ball pythons are notorious for occasional fasting, particularly during the breeding season or when husbandry parameters are off, which can last several weeks to months without health consequences in an otherwise healthy adult. If a feeding strike persists beyond two months with noticeable weight loss, a veterinary consultation is warranted.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'The warm side of a ball python enclosure should maintain an ambient temperature of 88-92 degrees Fahrenheit with a basking spot up to 95 degrees, while the cool side should sit at 76-80 degrees. Overhead radiant heat panels or deep heat projectors connected to a proportional thermostat are the gold standard for heating. Nighttime temperatures can drop to 72-75 degrees Fahrenheit without issue. While ball pythons are nocturnal, providing a low-level UVB source on a 12-hour cycle has been shown to improve immune function and color vibrancy in captive specimens. A day-night light cycle is important even without UVB, as consistent photoperiods support healthy feeding and activity patterns.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'Respiratory infections are the most prevalent health issue in ball pythons, typically caused by sustained low temperatures or excessively high humidity, and present as wheezing, bubbling at the nostrils, or stargazing. Scale rot, identified by discolored or blistered ventral scales, develops from prolonged contact with damp or unsanitary substrate. Mites appear as tiny black or red dots around the eyes, chin, and under scales, and require prompt treatment with reptile-safe mite sprays and thorough enclosure decontamination. Inclusion body disease (IBD) is a serious viral condition unique to boid snakes that causes neurological symptoms and is ultimately fatal, underscoring the importance of quarantining new animals. Regular fecal exams and wellness checks with a reptile veterinarian help catch parasites and other issues early.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Ball pythons earn their name from their defensive behavior of curling into a tight ball with their head tucked inside when threatened, rather than striking. After an initial settling-in period of one to two weeks, most ball pythons tolerate handling well and become noticeably more relaxed with regular interaction. Handle for 10-15 minutes at a time, several times per week, supporting the snake along its body and allowing it to move freely through your hands. Avoid handling within 48 hours of feeding to prevent regurgitation, and do not handle if the snake is in blue or opaque shed phase, as their vision is compromised and they may be defensive. With patience and consistency, ball pythons often become one of the most docile and rewarding snakes to interact with.',
      },
    ],
  },
  {
    id: '3',
    slug: 'crested-gecko',
    name: 'Crested Geckos',
    scientificName: 'Correlophus ciliatus',
    difficulty: Difficulty.BEGINNER,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC0HeG_VrBCG56QfIHmAdQRd-etNqh62WWWegkNRCg7wo-DpYGu3qNkwDKMv_FV4yVmnWZTPffawPVuT0WJ7X9Cfac3tjXUGRnyWOX_IkHJB988eolLx8mZbTfy4hywFhdcEI-josyIIbSwx-TkMFwtYukerAFLXusT-FdIX3h_nj2iFQC4jfe-33i9k3eN0U7D6nQ53VsOokxnGBpyyvYshb-JOnIpxOgJaXPLbKYOVHkyBAyAY_k2ivvSn7apoS8snGftmiKJD9w',
    tags: ['Tropical', 'Omnivore', 'Arboreal'],
    lifespan: '15-20 years',
    adultSize: '7-9 inches (including tail)',
    nativeRange: 'New Caledonia (South Pacific)',
    diet: 'Omnivore - commercial gecko diet, fruit, and insects',
    summary:
      'Once thought to be extinct until their rediscovery in 1994, crested geckos have become one of the most popular pet reptiles thanks to their low-maintenance care requirements, charming appearance, and ease of breeding. These arboreal geckos from the tropical forests of New Caledonia thrive in room-temperature environments and can be fed primarily on commercial powdered diets, making them an outstanding choice for first-time reptile keepers.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'Crested geckos are arboreal and require vertically oriented enclosures, with an 18x18x24-inch terrarium being the minimum for a single adult. Front-opening glass or screen-front terrariums work well, allowing easy access for feeding and maintenance while providing the ventilation these geckos need to prevent stagnant, overly humid air. Fill the enclosure with a mix of live or artificial plants, cork bark tubes, bamboo poles, and branching vines to create a dense canopy of climbing and hiding opportunities. A substrate of coconut fiber, ABG mix, or a full bioactive setup with springtails and isopods helps maintain humidity between 60-80%. Misting the enclosure lightly once or twice daily provides drinking water on leaves and elevates humidity to the proper range.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'The advent of high-quality commercial crested gecko diets such as Pangea and Repashy has made feeding crested geckos remarkably simple. These powdered diets are mixed with water to form a paste and offered in small elevated feeding cups, providing a nutritionally complete meal that forms the staple of their diet. Supplement the powdered diet with live insects such as small crickets or dubia roaches once or twice a week, dusted with calcium and D3 powder, to provide enrichment and additional protein. Mashed or pureed tropical fruits like banana, mango, and papaya can be offered occasionally as treats but should not replace the formulated diet. Fresh food should be replaced every 24-48 hours to prevent spoilage and bacterial growth in the humid enclosure.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'One of the major advantages of keeping crested geckos is their preference for moderate temperatures, with a daytime range of 72-78 degrees Fahrenheit being ideal. They are sensitive to sustained temperatures above 82-84 degrees Fahrenheit, which can cause heat stress and potentially be fatal, making them well-suited to homes without supplemental heating in most climates. A mild nighttime temperature drop to 65-70 degrees is natural and beneficial. While not strictly required, a low-output UVB bulb such as a 5% T8 fixture on a 12-hour cycle supports vitamin D3 synthesis, calcium metabolism, and natural behavior. Ambient room lighting or a low-wattage LED on a timer is sufficient to establish a regular photoperiod.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'Metabolic bone disease from calcium deficiency is the most serious health risk for crested geckos, leading to rubbery jaw, kinked tails, and difficulty climbing. Proper supplementation through calcium-fortified commercial diets and dusted insects is the best prevention. Stuck shed can occur if humidity is consistently too low, particularly around the toes and tail tip, and can be remedied by providing a humid hide or increasing misting frequency. Crested geckos can drop their tails when stressed or handled roughly, and unlike many other gecko species, the tail does not regenerate, resulting in a permanently tailless or "frogbutt" gecko that is otherwise perfectly healthy. Bacterial infections from overly damp, unsanitary conditions can affect the skin and mouth, so regular substrate maintenance and proper ventilation are essential.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Crested geckos are generally tolerant of gentle handling, though they tend to be jumpy and quick-moving, especially as juveniles. The "hand walking" technique, where you allow the gecko to jump from one hand to the next in a slow, continuous motion, is the most effective way to handle them safely. Begin with short sessions of five minutes and work up to longer periods as the gecko becomes accustomed to your presence and scent. Avoid grabbing or restraining them, as this triggers defensive tail dropping. Handling sessions in a small, enclosed room reduce the risk of an escaped gecko, and most individuals calm down significantly with age and regular interaction, becoming confident and curious pets.',
      },
    ],
  },
  {
    id: '4',
    slug: 'blue-tongue-skink',
    name: 'Blue Tongue Skinks',
    scientificName: 'Tiliqua scincoides',
    difficulty: Difficulty.INTERMEDIATE,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAhLiEXcITgS15jjnMkFpR1Lu9s5O7-Q-jGCM3TqRPBaIUWEq3hs9ps7qT_NuC0Ejd_CQ5W6pDRvloJ07qZjj_NVj3OmjJ7GQUk1908Wk5SgrkZYz3CVI-F6Rw0ae1mNkRUcXgnbDoyHRlk4i-GNhB-inMpUXtEd6C_2zybTMc20fIoxEt421VanNGmkcaYWfepuJBl9r4INgq2hIRWSfqeI4p1vI1oW6lw0l21oi74G9PSqgQCQWDF3wwJcDh4-d6POsrA-pA_-6Y',
    tags: ['Temperate', 'Omnivore', 'Terrestrial'],
    lifespan: '15-20 years',
    adultSize: '18-24 inches',
    nativeRange: 'Australia, Indonesia, and New Guinea',
    diet: 'Omnivore - mixed vegetables, fruits, protein (snails, eggs, lean meat)',
    summary:
      'Blue tongue skinks are robust, personable lizards recognized instantly by their vivid cobalt-blue tongues, which they display as a defensive bluff against predators. Found across diverse habitats in Australia, Indonesia, and New Guinea, these ground-dwelling omnivores have earned a devoted following among reptile keepers for their dog-like personalities, impressive hardiness, and willingness to eat nearly anything offered to them.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'Adult blue tongue skinks are stocky, active lizards that need a minimum enclosure size of 4x2x2 feet, with larger being always better. Front-opening PVC or wooden enclosures are ideal because they retain heat and humidity more effectively than glass aquariums and reduce the stress of top-opening access. Substrate choice depends on the species: Northern and Eastern blue tongues do well on aspen shavings, cypress mulch, or a topsoil-sand mix, while Indonesian species like Merauke and Halmahera require moisture-retentive substrates like coconut fiber or sphagnum moss to maintain higher humidity levels. Provide at least two hides, a large water dish for soaking, and scattered cork bark or flat stones for environmental complexity. Blue tongues are burrowers by nature and will appreciate a deep enough substrate layer to dig into.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'Blue tongue skinks are true omnivores with a diet that should consist of roughly 50% vegetables and greens, 40% protein, and 10% fruit. Excellent vegetable choices include collard greens, butternut squash, green beans, and dandelion greens, while protein can come from lean ground turkey, snails, eggs, dubia roaches, and high-quality dog food as an occasional convenience item. Fruits like blueberries, strawberries, mango, and banana make excellent treats and can be used to entice picky eaters. Juveniles should be fed every one to two days, while adults can be fed every three to four days, with calcium and vitamin D3 supplements dusted on food at every other feeding. Variety is key to preventing nutritional deficiencies, so rotating food items regularly keeps the diet balanced and the skink engaged during mealtimes.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'Blue tongue skinks are diurnal baskers and require a strong temperature gradient with a basking spot of 100-110 degrees Fahrenheit, an ambient warm side of 85-90 degrees, and a cool side of 75-80 degrees. A high-quality basking bulb or halogen flood lamp connected to a dimming thermostat provides the intense radiant heat these lizards need to properly thermoregulate and digest their food. UVB lighting is highly recommended and arguably essential for blue tongue skinks, with a T5 HO 10-12% UVB tube spanning two-thirds of the enclosure length providing the appropriate UV index in the basking zone. Nighttime temperatures can safely drop to 65-70 degrees Fahrenheit, and all supplemental lighting should follow a consistent 12-hour on/off cycle. Proper basking temperatures and UVB exposure significantly improve appetite, activity levels, and long-term skeletal health.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'Respiratory infections are common in blue tongue skinks kept in enclosures that are too cold or too damp, particularly in the Indonesian species that require higher humidity but also need adequate ventilation. Parasitic infections, both internal and external, are frequently found in wild-caught or imported Indonesian specimens, making fecal testing and quarantine protocols essential for new acquisitions. Metabolic bone disease can develop without adequate UVB exposure and calcium supplementation, causing limb deformities and weakness. Obesity is a concern for blue tongue skinks due to their voracious appetites and willingness to overeat, so portion control and a balanced diet with plenty of vegetables are important. Regular veterinary checkups and monitoring weight with a digital gram scale help ensure long-term health and catch issues before they become serious.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Blue tongue skinks are often described as the most dog-like of all reptiles, frequently seeking out their owners for interaction, food, and even head scratches. Most individuals tame down quickly, within a few weeks of consistent handling, and become remarkably placid and tolerant of being carried around. When initially defensive, they will hiss loudly, puff up their bodies, and display their bright blue tongues in an impressive but ultimately harmless bluff display. Support the skink along its full body length during handling, as their heavy build means unsupported limbs can cause them to feel insecure and squirm. With regular positive interaction, blue tongue skinks frequently become the most personable and interactive reptile in any collection, recognizing their keepers and actively approaching the front of their enclosures at feeding time.',
      },
    ],
  },
  {
    id: '5',
    slug: 'bearded-dragon',
    name: 'Bearded Dragon',
    scientificName: 'Pogona vitticeps',
    difficulty: Difficulty.BEGINNER,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDl64OsFBOXBA4h0vsNs6dSM_zNUWXdDOTbcr3qJceG7oedY5rBh8clWRxKeex-EgoL6rKg3ZS4mKHtxbIRLgoL_7OjIo66vckf9hkyZZO74g-GQ6O3SGAdtvx5jVabti1f4LMg8pqTG8mSzMgqOOIMoBYcHMscjK4ZI8UnywfuzMo4p91FRMWLh8HuxN1rGN2ZM09YNEudvuohApMKsd2Rc2qFdM_DwrfrHuGMvmI0OzAA0J1yAtP_W1vg-ijB2EfZCmQdW622sTM',
    tags: ['Arid', 'Omnivore', 'Diurnal'],
    lifespan: '10-15 years',
    adultSize: '18-24 inches',
    nativeRange: 'Central Australia',
    diet: 'Omnivore - insects, leafy greens, vegetables, and occasional fruit',
    summary:
      'Bearded dragons are among the most recognizable and widely kept pet reptiles in the world, known for their expressive behaviors, docile temperaments, and interactive personalities. Originating from the arid woodlands and scrublands of central Australia, these diurnal lizards bask openly under strong light and readily engage with their keepers, making them a favorite for families and experienced hobbyists alike.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'An adult bearded dragon requires a minimum enclosure of 4x2x2 feet, though a 120-gallon or larger setup is recommended for optimal enrichment. Front-opening enclosures made of PVC or melamine are preferred over glass aquariums because they hold heat more efficiently and reduce stress from perceived overhead threats. Substrate options include textured tile for easy cleaning, excavator clay for naturalistic digging opportunities, or a bioactive blend of organic topsoil and washed play sand. Provide a sturdy basking platform of natural rock or a wooden branch positioned 6-8 inches below the basking lamp so the dragon can thermoregulate precisely. Include hides on both the warm and cool ends, along with climbing structures to encourage exercise and natural behavior.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'Juvenile bearded dragons are primarily insectivorous, with their diet consisting of about 70% live insects and 30% fresh greens, while adults shift to roughly 70-80% vegetables and greens with 20-30% insects. Staple feeder insects include crickets, dubia roaches, and black soldier fly larvae, all of which should be gut-loaded and dusted with calcium at every feeding and with a multivitamin once or twice weekly. Dark leafy greens such as collard greens, mustard greens, endive, and dandelion greens should form the base of the salad, supplemented with squash, bell peppers, and shredded carrots. Fruits like blueberries, raspberries, and melon can be offered sparingly as treats since excessive fruit consumption can cause diarrhea. Fresh water should always be available in a shallow dish, though many bearded dragons prefer to drink from misted greens or during bath time.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'Bearded dragons are obligate baskers and require a basking spot surface temperature of 100-110 degrees Fahrenheit for proper digestion and metabolic function. The cool end of the enclosure should remain at 80-85 degrees during the day and can drop to 65-70 degrees at night. A high-output T5 HO UVB tube, such as a 10-12% Arcadia or Zoo Med lamp, should span approximately two-thirds of the enclosure length and be replaced every 6-12 months as UV output diminishes over time. The UVB fixture should be mounted inside the enclosure or on a mesh screen top with no glass or plastic barriers, which filter out essential UV wavelengths. A 12-14 hour photoperiod in summer and a 10-12 hour cycle in winter mimics natural seasonal variation and supports healthy hormonal cycles.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'Metabolic bone disease is the most critical health threat to bearded dragons and results from inadequate UVB exposure, calcium deficiency, or improper phosphorus ratios in the diet, causing tremors, limb deformities, and jaw softening. Yellow fungus disease is a serious and aggressive fungal infection that appears as yellow-brown crusty patches on the skin and requires immediate veterinary treatment with antifungal medications. Impaction, often caused by loose particle substrate ingestion or feeding insects that are too large, presents as lethargy, bloating, and inability to pass stool. Parasitic infections, particularly pinworms and coccidia, are common and often asymptomatic until the parasite load becomes heavy, making annual fecal testing a wise practice. Atadenovirus is a widespread viral condition in bearded dragons that can cause failure to thrive in juveniles and intermittent illness in adults, and all new dragons should be tested before being introduced to existing collections.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Bearded dragons are renowned for their calm and personable temperaments, with many individuals actively seeking out human interaction and appearing to enjoy being held. New dragons should be given three to five days to settle into their enclosure before handling begins, starting with brief sessions inside the enclosure and progressing to being carried around the home. They communicate through a range of body language including head bobbing, arm waving, beard puffing, and color changes, which keepers learn to interpret over time. Bearded dragons are one of the few reptiles that appear genuinely comfortable lounging on their owner during activities like watching television or reading. Regular gentle handling from a young age produces exceptionally tame adults that rarely display any defensive behavior.',
      },
    ],
  },
  {
    id: '6',
    slug: 'corn-snake',
    name: 'Corn Snake',
    scientificName: 'Pantherophis guttatus',
    difficulty: Difficulty.BEGINNER,
    image:
      'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=600&h=400&fit=crop',
    tags: ['Temperate', 'Carnivore', 'Crepuscular'],
    lifespan: '15-20 years',
    adultSize: '3-5 feet',
    nativeRange: 'Southeastern United States',
    diet: 'Carnivore - mice and small rats',
    summary:
      'Corn snakes are widely considered the ideal first snake for beginners, thanks to their manageable size, gentle disposition, and straightforward care requirements. Native to the forests, overgrown fields, and farmlands of the southeastern United States, these colubrid snakes come in an astonishing range of selectively bred color morphs and patterns, making them endlessly appealing to both novice and experienced keepers.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'An adult corn snake does best in an enclosure measuring at least 4x2x2 feet, providing enough floor space for movement and enough height for moderate climbing opportunities. Front-opening PVC or glass terrariums with secure, locking lids are essential, as corn snakes are notorious escape artists capable of squeezing through surprisingly small gaps. Aspen shavings are the most popular substrate choice due to their absorbency and suitability for burrowing, though coconut fiber and cypress mulch also work well. Provide at least two snug hides placed on the warm and cool ends, as corn snakes feel most secure in tight-fitting retreats. Branches, cork flats, and artificial foliage add environmental enrichment and encourage the semi-arboreal climbing behavior these snakes frequently exhibit.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'Corn snakes feed exclusively on whole prey items, primarily mice, with prey size matching roughly the widest part of the snake or up to 1.5 times the width of the head. Hatchlings start on pinky mice every five to seven days and gradually progress to adult mice as they grow, with fully grown adults eating one medium to large mouse or small rat every 10-14 days. Frozen-thawed prey is strongly recommended over live feeding, as it eliminates the risk of bite injuries and allows for convenient long-term storage. No additional supplementation is necessary when feeding whole prey, as the entire rodent provides a complete nutritional profile including calcium from the bones. Corn snakes are typically enthusiastic feeders and rarely go off food unless environmental conditions are suboptimal or they are entering a brumation cycle.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'Corn snakes require a thermal gradient with a warm side of 82-86 degrees Fahrenheit and a cool side of 72-76 degrees Fahrenheit, allowing them to thermoregulate by moving between zones. An overhead halogen or deep heat projector regulated by a proportional thermostat is the most effective heating method, though heat tape or under-tank heaters can supplement warmth on the warm side. Nighttime temperatures can drop to 65-70 degrees without concern, and a natural temperature fluctuation between day and night is actually beneficial. While corn snakes do not have the same UVB requirements as diurnal basking species, providing a low-level UVB source has been shown to improve feeding response, activity, and overall color in captive specimens. A standard 12-hour light-dark cycle using ambient room lighting or a low-wattage LED is sufficient to maintain a healthy circadian rhythm.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'Respiratory infections caused by excessively cool or damp conditions are one of the most common health issues in corn snakes, presenting as open-mouth breathing, excessive mucus, and lethargy. Mites are small external parasites that can be identified as tiny moving specks around the eyes, chin, and heat pits, and require treatment with reptile-safe products and a thorough enclosure sanitation. Regurgitation, often triggered by handling too soon after feeding or by incorrect temperatures, is stressful on the snake and should prompt a review of husbandry practices before the next feeding attempt. Retained eye caps during shedding are more common in corn snakes kept at low humidity and can usually be resolved by providing a humid hide or a brief lukewarm soak. Annual wellness exams with a reptile veterinarian, including fecal parasite screening, help maintain long-term health and catch subclinical issues early.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Corn snakes are among the most docile and handleable of all snake species, with most individuals tolerating regular interaction without any signs of stress or defensiveness. Allow new corn snakes five to seven days to acclimate before the first handling session, and start with short periods of five to ten minutes, gradually building trust. Hatchlings may be nippy due to their small size and instinctive wariness, but bites are harmless and the behavior almost always disappears with age and consistent gentle handling. Support the snake along its body and allow it to move freely through your hands without restraining it tightly, which helps them feel secure. Avoid handling within 48 hours after feeding to prevent regurgitation, and refrain from handling during the pre-shed blue phase when their vision is obstructed and they may be more defensive.',
      },
    ],
  },
  {
    id: '7',
    slug: 'green-tree-python',
    name: 'Green Tree Python',
    scientificName: 'Morelia viridis',
    difficulty: Difficulty.EXPERT,
    image:
      'https://images.unsplash.com/photo-1570741066052-817c6de995c8?w=600&h=400&fit=crop',
    tags: ['Tropical', 'Carnivore', 'Arboreal'],
    lifespan: '15-20 years',
    adultSize: '4-6 feet',
    nativeRange: 'New Guinea, Indonesia, and Cape York Peninsula (Australia)',
    diet: 'Carnivore - small rodents and occasionally birds',
    summary:
      'Green tree pythons are among the most visually stunning snakes in the world, known for their vibrant emerald green coloration and their iconic looping posture draped over horizontal branches. Native to the tropical rainforests of New Guinea, Indonesia, and a small region of northern Australia, these arboreal constrictors are a rewarding but demanding species best suited for experienced keepers who can provide the specialized humidity, temperature, and enclosure design these snakes require.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'Green tree pythons require a vertically oriented, well-ventilated enclosure with dimensions of at least 2x2x3 feet tall for an adult, with PVC or modified screen enclosures being the most popular choices among dedicated keepers. Horizontal perches of varying diameters, typically made from smooth dowels, PVC pipes wrapped in rope, or natural branches, should be positioned at multiple heights to allow the snake to select its preferred resting altitude. Ventilation is critical to prevent stagnant air and the respiratory issues that plague this species in poorly designed setups, so enclosures should have both upper and lower ventilation points. The substrate should retain moisture well, with sphagnum moss, coconut fiber, or a damp paper towel layer being common choices that support the 60-80% humidity requirement. A drip system or automated misting setup is highly beneficial, as green tree pythons strongly prefer to drink water droplets from their coils and leaves rather than from a standing dish.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'Green tree pythons feed on appropriately sized small rodents, with adults typically eating a small to medium mouse or weaner rat every 10-14 days. These snakes have a notably fast metabolism for a python and are prone to obesity if overfed, so careful portion control and maintaining a visible spinal ridge are important indicators of proper body condition. Prey should be offered using long hemostats or tongs, presented at perch level near the snake in the evening when they are most likely to feed. Some keepers find success with scenting prey with chicken or quail to stimulate reluctant feeders, which is a common occurrence in wild-caught or recently imported specimens. Frozen-thawed prey is recommended, but it must be thoroughly warmed to simulate live body temperature, as green tree pythons are highly heat-sensitive hunters that rely on thermal cues from their labial pits.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'Green tree pythons thrive with an ambient daytime temperature of 78-82 degrees Fahrenheit, with a mild basking zone of 85-87 degrees provided by a low-wattage overhead ceramic heat emitter or radiant heat panel controlled by a thermostat. Nighttime temperatures should drop to 72-75 degrees Fahrenheit, mimicking the natural cooling that occurs in tropical forest canopies after dark. This species is sensitive to overheating, and sustained temperatures above 88-90 degrees can cause neurological distress and death, so thermostat use is non-negotiable. Low-level UVB lighting on a 12-hour cycle is increasingly recommended by experienced keepers and has been linked to improved coloration, feeding response, and overall vitality. Ambient lighting should avoid overly bright conditions, as these snakes are naturally shaded by the forest canopy and may become stressed under intense illumination.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'Respiratory infections are the leading health concern for green tree pythons in captivity, caused almost exclusively by inadequate ventilation, excessive stagnant humidity, or temperatures that are too low. Symptoms include audible wheezing, open-mouth breathing, mucus strands around the nostrils, and the snake holding its head in an elevated position. Mites are particularly dangerous for this species because the snake spends all its time on perches where mites can congregate, and thorough treatment requires removing all cage furniture and treating the environment simultaneously. Regurgitation is more common in green tree pythons than in many other species and can be triggered by handling after feeding, prey items that are too large, or stress from improper enclosure conditions. This is considered an advanced species in part because health issues escalate quickly, and having a relationship with a reptile veterinarian experienced with arboreal pythons is strongly recommended before acquiring one.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Green tree pythons have a well-earned reputation for being defensive, particularly when disturbed on their perch, and many individuals will strike with little provocation if they feel threatened. Captive-bred animals from reputable breeders tend to be significantly calmer than wild-caught imports, though even captive-bred specimens vary widely in individual temperament. The perch-removal method, where the snake is gently lifted on its perch and allowed to move off voluntarily, is far less stressful than attempting to unwrap the snake from its branch by hand. Handling should be limited to when necessary, such as for enclosure maintenance or health checks, rather than as a regular recreational activity. With time and patience, some individuals do become more tolerant of handling, but this species should be acquired primarily for its extraordinary beauty as a display animal rather than as a hands-on pet.',
      },
    ],
  },
  {
    id: '8',
    slug: 'veiled-chameleon',
    name: 'Veiled Chameleon',
    scientificName: 'Chamaeleo calyptratus',
    difficulty: Difficulty.INTERMEDIATE,
    image:
      'https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=600&h=400&fit=crop',
    tags: ['Tropical', 'Insectivore', 'Arboreal'],
    lifespan: '5-8 years',
    adultSize: '12-24 inches (males larger)',
    nativeRange: 'Yemen and Saudi Arabia',
    diet: 'Insectivore - crickets, roaches, and occasional plant matter',
    summary:
      'Veiled chameleons are one of the hardiest and most commonly kept chameleon species, recognized by the tall casque on their heads and their remarkable ability to change color in response to mood, temperature, and social signaling. Native to the mountain plateaus and valleys of Yemen and Saudi Arabia, they are more forgiving of husbandry variation than many other chameleon species, though they still demand attentive care that places them firmly in the intermediate skill category.',
    sections: [
      {
        heading: 'Habitat Setup',
        content:
          'Veiled chameleons require a screen-sided enclosure to provide the constant airflow that is absolutely essential for their respiratory health, with a minimum size of 2x2x4 feet tall for an adult male and 18x18x36 inches for a female. All-glass or sealed PVC enclosures are not appropriate for chameleons because stagnant air rapidly leads to respiratory infections in these sensitive animals. Fill the enclosure densely with live plants such as pothos, ficus, schefflera, and hibiscus, which serve the dual purpose of providing cover, climbing routes, and increasing ambient humidity through transpiration. A network of horizontal branches and vines of varying diameters positioned at different heights allows the chameleon to navigate the full vertical space of the enclosure. A drainage system at the bottom is important since frequent misting produces significant water runoff that must be managed to prevent standing water and bacterial growth.',
      },
      {
        heading: 'Diet & Nutrition',
        content:
          'Veiled chameleons are primarily insectivorous and should be offered a varied diet of gut-loaded crickets, dubia roaches, silkworms, hornworms, and black soldier fly larvae. Adults should be fed every other day with roughly 8-12 appropriately sized insects per feeding, while juveniles need daily feedings to support their rapid growth. All feeder insects must be dusted with plain calcium powder at nearly every feeding and with a calcium-plus-D3 supplement once every two weeks. Uniquely among chameleons, veiled chameleons also consume plant matter, and providing safe live plants like pothos or hibiscus in the enclosure gives them the opportunity to nibble on leaves, which supplements their hydration and fiber intake. A multivitamin supplement should be offered on feeder insects twice monthly to prevent vitamin A deficiency, which is a common and serious health issue in captive chameleons.',
      },
      {
        heading: 'Lighting & Temperature',
        content:
          'Veiled chameleons are diurnal baskers that require a strong basking spot of 90-95 degrees Fahrenheit for adult males and 85-90 degrees for females, with ambient enclosure temperatures of 75-82 degrees and a cooler zone near the bottom. A significant nighttime temperature drop to 60-68 degrees Fahrenheit is not only tolerated but beneficial, as it mimics the natural temperature swings of their mountainous habitat and supports healthy immune function. High-quality UVB lighting is non-negotiable for chameleons, with a T5 HO 6% or 12% UVB tube running the length of the enclosure and positioned so the chameleon can bask within the effective UV zone at its highest perch. The UVB and basking bulb should be on a 12-hour timer, and the bulbs should be replaced every six months as UV output degrades before the visible light dims. Never use colored bulbs, ceramic heat emitters for daytime heating, or any light source at night, as chameleons require complete darkness to sleep properly.',
      },
      {
        heading: 'Health & Common Issues',
        content:
          'Respiratory infections are the most dangerous and frequently encountered health problem in chameleons, caused almost universally by poor ventilation, excessive sustained humidity, or low temperatures, and presenting as gaping, wheezing, and mucus strands. Metabolic bone disease from insufficient UVB or calcium supplementation causes weak grip, inability to climb, and casque deformities that can become irreversible if not caught early. Edema, characterized by puffy limbs and throat, results from over-supplementation with vitamin A or D3 and requires immediate dietary adjustment and veterinary evaluation. Egg binding is a life-threatening emergency in female veiled chameleons, as they produce eggs even without mating, and they must be provided with a deep laying bin of moist sand or soil to deposit infertile clutches safely. Dehydration is a constant concern since chameleons rarely drink from standing water and rely on misted droplets, so a drip system or automatic misting schedule of two to three sessions per day is critical.',
      },
      {
        heading: 'Handling & Temperament',
        content:
          'Veiled chameleons are a visually rewarding but generally hands-off species, as most individuals find handling stressful and will communicate their displeasure through darkened coloration, hissing, gaping, and lunging. Males tend to be more territorial and defensive, while females are often somewhat more tolerant of brief interactions. The best approach to handling is to allow the chameleon to walk onto your hand voluntarily by slowly offering a flat, open palm below and in front of the animal, rather than reaching in from above which triggers a predator response. Handling should be limited to necessary maintenance tasks such as enclosure cleaning or veterinary visits, with daily observation from outside the cage being the primary mode of interaction. With patience and a consistent, non-threatening approach, some individuals do become accustomed to their keeper and will voluntarily climb onto an offered hand, particularly when they associate the interaction with being moved to a favored basking or free-ranging spot.',
      },
    ],
  },
];
