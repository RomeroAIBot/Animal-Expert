// Hand-checked bee, wasp and ant trivia (Insects group), November 2026. Topics come from the user's insect
// quiz pages (Rescue, TriviaBliss, ProProfs, the Oxford museum quiz and others); each question is reworded
// and checked against a source page, and its `evidence` phrase must appear there
// (`npm run check:sources -- --category=bees --rewritten`).

const wiki = (title) => `https://en.wikipedia.org/wiki/${title}`;

export const beeQuestions = [
  // Honey bees
  {
    id: 'bees-001',
    topic: 'Honey bees',
    question: 'What is a male honey bee called?',
    options: ['A drone', 'A worker', 'A queen', 'A forager'],
    answer: 'A drone',
    funFact: 'Drones have no stinger, gather no food, and their only job is to mate with a young queen.',
    source: wiki('Drone_(bee)'),
    evidence: 'a drone is a male honey bee'
  },
  {
    id: 'bees-002',
    topic: 'Honey bees',
    question: 'Which honey bees have no stinger at all?',
    options: ['Drones', 'Workers', 'Queens', 'Nurse bees'],
    answer: 'Drones',
    funFact: 'Only females (workers and queens) can sting; the stinger is a modified egg-laying tube.',
    source: wiki('Drone_(bee)'),
    evidence: 'unlike the female worker bee, a drone has no stinger'
  },
  {
    id: 'bees-003',
    topic: 'Honey bees',
    question: 'A drone honey bee hatches from what kind of egg?',
    options: ['An unfertilised egg', 'A fertilised egg', 'An egg laid by a worker in a queen cell', 'An egg fed only on royal jelly'],
    answer: 'An unfertilised egg',
    funFact: 'Fertilised eggs become females, so a drone has a mother but no father.',
    source: wiki('Drone_(bee)'),
    evidence: 'each drone grows from the queen\'s unfertilized haploid egg'
  },
  {
    id: 'bees-004',
    topic: 'Honey bees',
    question: 'What does a honey bee\'s "waggle dance" tell the other bees?',
    options: ['The direction and distance to food', 'That the queen has died', 'That the hive is too hot', 'Which bees should guard the entrance'],
    answer: 'The direction and distance to food',
    funFact: 'Foragers use the same figure-eight dance to point the way to water and to new nest sites.',
    source: wiki('Waggle_dance'),
    evidence: 'share information about the direction and distance to patches of flowers'
  },
  {
    id: 'bees-005',
    topic: 'Honey bees',
    question: 'Larvae raised in special queen cells are fed large amounts of which substance?',
    options: ['Royal jelly', 'Bee bread', 'Propolis', 'Beeswax'],
    answer: 'Royal jelly',
    funFact: 'All young larvae get some royal jelly, but future queens get it in large amounts throughout.',
    source: wiki('Royal_jelly'),
    evidence: 'the larvae in these cells are fed with copious amounts of royal jelly'
  },
  {
    id: 'bees-006',
    topic: 'Honey bees',
    question: 'Where on a worker honey bee\'s body is beeswax made?',
    options: ['In glands on the underside of the abdomen', 'In the mouth, from chewed pollen', 'In glands on the legs', 'In the honey stomach'],
    answer: 'In glands on the underside of the abdomen',
    funFact: 'Eight wax glands make small flakes of wax, which the workers shape into honeycomb cells.',
    source: wiki('Beeswax'),
    evidence: 'formed into scales by eight wax-producing glands in the abdominal segments of worker bees'
  },
  {
    id: 'bees-007',
    topic: 'Honey bees',
    question: 'Why does a worker honey bee usually die after stinging a person?',
    options: ['Its barbed stinger lodges in the skin and tears away', 'Its venom poisons the bee too', 'It uses up all its energy', 'Its wings are damaged by the sting'],
    answer: 'Its barbed stinger lodges in the skin and tears away',
    funFact: 'In thin-skinned insects the sting can pull free, so a bee can sting another insect and survive.',
    source: wiki('Bee_sting'),
    evidence: 'the stinger is in fact barbed so that it lodges in the victim\'s skin'
  },
  {
    id: 'bees-008',
    topic: 'Honey bees',
    question: 'Bees make honey mainly from which plant secretion?',
    options: ['Flower nectar', 'Tree sap', 'Pollen', 'Leaf juice'],
    answer: 'Flower nectar',
    funFact: 'Bees also use honeydew from aphids, and they thicken the honey by fanning water out of it.',
    source: wiki('Honey'),
    evidence: 'the sugary secretions of plants (primarily floral nectar)'
  },
  {
    id: 'bees-009',
    topic: 'Honey bees',
    question: 'What is "colony collapse disorder" in honey bees?',
    options: ['Most worker bees vanish, leaving the queen behind', 'The queen leaves and the hive dies of cold', 'The honeycomb melts in hot weather', 'Wasps take over the hive'],
    answer: 'Most worker bees vanish, leaving the queen behind',
    funFact: 'The hive is left with plenty of food and a few nurse bees but no workforce.',
    source: wiki('Colony_collapse_disorder'),
    evidence: 'occurs when the majority of worker bees in a honey bee colony disappear'
  },
  {
    id: 'bees-010',
    topic: 'Honey bees',
    question: 'The "killer bee" is a hybrid honey bee that first spread after African bees escaped in which country in 1957?',
    options: ['Brazil', 'Mexico', 'South Africa', 'Australia'],
    answer: 'Brazil',
    funFact: 'The African bees had been brought in a year earlier to try to increase honey production.',
    source: wiki('Africanized_bee'),
    evidence: 'african honey bees were first introduced to brazil in 1956'
  },

  // Other bees
  {
    id: 'bees-011',
    topic: 'Bees',
    question: 'Roughly how many known species of bee are there?',
    options: ['Over 20,000', 'About 500', 'About 2,000', 'Over 200,000'],
    answer: 'Over 20,000',
    funFact: 'Honey bees are just a handful of them.',
    source: wiki('Bee'),
    evidence: 'with over 20,000 known species'
  },
  {
    id: 'bees-012',
    topic: 'Bees',
    question: 'Most bee species live in what way?',
    options: ['Alone, as solitary bees', 'In hives of thousands', 'In pairs', 'Inside ant nests'],
    answer: 'Alone, as solitary bees',
    funFact: 'Over 90% of bees, including mason, carpenter and leafcutter bees, are solitary.',
    source: wiki('Bee'),
    evidence: 'whereas over 90% of bee species'
  },
  {
    id: 'bees-013',
    topic: 'Bees',
    question: 'What is the soft hair covering a bumblebee\'s body called?',
    options: ['Pile', 'Fleece', 'Down', 'Fuzz'],
    answer: 'Pile',
    funFact: 'The hairs are long and branched, which makes bumblebees look and feel fuzzy.',
    source: wiki('Bumblebee'),
    evidence: 'bumblebees have round bodies covered in soft hair (long branched setae) called \'pile\''
  },
  {
    id: 'bees-014',
    topic: 'Bees',
    question: 'Unlike worker honey bees, female bumblebees can do what?',
    options: ['Sting more than once', 'Make large amounts of honey', 'Fly at night', 'Live through several winters'],
    answer: 'Sting more than once',
    funFact: 'They generally ignore people and other animals unless disturbed.',
    source: wiki('Bumblebee'),
    evidence: 'female bumblebees can sting repeatedly'
  },
  {
    id: 'bees-015',
    topic: 'Bees',
    question: 'Bees, wasps and ants hook their front and hind wings together in flight using tiny hooks called what?',
    options: ['Hamuli', 'Elytra', 'Halteres', 'Setae'],
    answer: 'Hamuli',
    funFact: 'Most members of this order, Hymenoptera, have two pairs of wings.',
    source: wiki('Hymenoptera'),
    evidence: 'the forward margin of the hind wing bears a number of hooked bristles, or "hamuli"'
  },

  // Wasps
  {
    id: 'bees-016',
    topic: 'Wasps',
    question: 'Which insect is the world\'s largest hornet?',
    options: ['Asian giant hornet', 'European hornet', 'Bald-faced hornet', 'Tarantula hawk'],
    answer: 'Asian giant hornet',
    funFact: 'News reports nicknamed it the "murder hornet"; entomologists now call it the northern giant hornet.',
    source: wiki('Asian_giant_hornet'),
    evidence: 'is the world\'s largest hornet'
  },
  {
    id: 'bees-017',
    topic: 'Wasps',
    question: 'Hornets are what kind of insect?',
    options: ['Large social wasps', 'A kind of bee', 'Large flies', 'Winged ants'],
    answer: 'Large social wasps',
    funFact: 'They belong to the genus Vespa and are the largest of the social wasps.',
    source: wiki('Hornet'),
    evidence: 'they are the largest of the eusocial wasps'
  },
  {
    id: 'bees-018',
    topic: 'Wasps',
    question: 'Hornets and yellowjackets build their nests from what material?',
    options: ['Paper', 'Mud', 'Wax', 'Silk'],
    answer: 'Paper',
    funFact: 'They make it by chewing wood fibres. Paper wasps, their relatives, build open combs with the cells pointing down.',
    source: wiki('Paper_wasp'),
    evidence: 'which also make nests out of paper'
  },

  // Ants
  {
    id: 'bees-019',
    topic: 'Ants',
    question: 'Ants evolved from which group of insects?',
    options: ['Wasps', 'Termites', 'Beetles', 'Cockroaches'],
    answer: 'Wasps',
    funFact: 'This happened in the Cretaceous period. Termites, which look similar, evolved from cockroaches instead.',
    source: wiki('Ant'),
    evidence: 'ants evolved from vespoid wasp ancestors in the cretaceous period'
  },
  {
    id: 'bees-020',
    topic: 'Ants',
    question: 'Which feature makes ants easy to identify?',
    options: ['Elbowed antennae and a narrow, knotted waist', 'Two pairs of large, clear wings', 'A hard shell over the back', 'Feathery antennae'],
    answer: 'Elbowed antennae and a narrow, knotted waist',
    funFact: 'More than 13,800 ant species have been described out of an estimated 22,000.',
    source: wiki('Ant'),
    evidence: 'they are easily identified by their geniculate (elbowed) antennae'
  },
  {
    id: 'bees-021',
    topic: 'Ants',
    question: 'What do leafcutter ants do with the leaves they carry home?',
    options: ['Use them to farm a fungus they eat', 'Eat them right away', 'Build roofs over the nest', 'Feed them to aphids'],
    answer: 'Use them to farm a fungus they eat',
    funFact: 'Apart from humans, leafcutter ants form some of the largest and most complex animal societies.',
    source: wiki('Leafcutter_ant'),
    evidence: 'cutting leaves which they carry back to their nests to farm fungus'
  },
  {
    id: 'bees-022',
    topic: 'Ants',
    question: 'Unlike most ants, army ants do not do what?',
    options: ['Build a permanent nest', 'Have a queen', 'Hunt other insects', 'Live in colonies'],
    answer: 'Build a permanent nest',
    funFact: 'The colony moves almost constantly and rests in a temporary living camp called a bivouac.',
    source: wiki('Army_ant'),
    evidence: 'army ants do not construct permanent nests'
  },
  {
    id: 'bees-023',
    topic: 'Ants',
    question: 'The bullet ant of Central and South America is famous for what?',
    options: ['An extremely painful sting', 'Running faster than any insect', 'Flying in huge swarms', 'Glowing in the dark'],
    answer: 'An extremely painful sting',
    funFact: 'In Venezuela it is nicknamed the "24-hour ant" for the day of pain that follows a sting.',
    source: wiki('Bullet_ant'),
    evidence: 'is a species of ant known for its extremely painful sting'
  },
  {
    id: 'bees-024',
    topic: 'Ants',
    question: 'How do honeypot ants store food for the colony?',
    options: ['In the swollen bodies of special workers', 'In wax cells like bees', 'Buried in underground granaries', 'In hollow plant stems'],
    answer: 'In the swollen bodies of special workers',
    funFact: 'These "repletes" hang from the nest ceiling and feed their nestmates when food is scarce.',
    source: wiki('Honeypot_ant'),
    evidence: 'honey ants are unique in using their own bodies as living storage'
  },

  // Added November 2026 from the user's intermediate insect list, corrected where sources disagreed; duplicates and unsupported claims dropped.
  {
    id: 'bees-b01',
    topic: 'Basics',
    question: 'In a bee colony, what are the females that lack the queen\'s reproductive ability and do most of the hive\'s tasks called?',
    options: ['Workers', 'Drones', 'Queens', 'Alates'],
    answer: 'Workers',
    funFact: 'They are considered female for anatomical and genetic reasons.',
    source: wiki('Worker_bee'),
    evidence: 'any female bee that lacks the reproductive capacity of the colony\'s queen bee'
  },
  {
    id: 'bees-b02',
    topic: 'Basics',
    question: 'Ants, bees and wasps belong to which insect order?',
    options: ['Hymenoptera', 'Coleoptera', 'Orthoptera', 'Hemiptera'],
    answer: 'Hymenoptera',
    funFact: 'It also includes the sawflies.',
    source: wiki('Hymenoptera'),
    evidence: 'comprising the sawflies, wasps, bees, and ants'
  },
  {
    id: 'bees-b03',
    topic: 'Basics',
    question: 'In stinging wasps, bees and ants, the stinger is a modified form of which egg-laying organ?',
    options: ['Ovipositor', 'Cercus', 'Labrum', 'Spiracle'],
    answer: 'Ovipositor',
    funFact: 'Because the stinger evolved from it, only females can sting.',
    source: wiki('Stinger'),
    evidence: 'the sting is a modified ovipositor'
  },
  {
    id: 'bees-b04',
    topic: 'Basics',
    question: 'Which honey bee larvae are fed royal jelly?',
    options: ['All larvae in the colony', 'Only future queens', 'Only drones', 'Only future workers'],
    answer: 'All larvae in the colony',
    funFact: 'It comes from glands in the heads of nurse bees. Larvae raised in queen cells are fed large amounts of it.',
    source: wiki('Royal_jelly'),
    evidence: 'fed to all larvae in the colony, regardless of sex or caste'
  },

  // Added December 2026: more easy questions so daily games repeat less. Facts checked against Wikipedia.
  {
    id: 'bees-s01',
    level: 'easy',
    topic: 'Honey bees',
    question: 'What shape are the cells of a honeycomb?',
    options: ['Six-sided (hexagons)', 'Round', 'Square', 'Triangular'],
    answer: 'Six-sided (hexagons)',
    funFact: 'The cells are made of beeswax and packed tightly together.',
    source: wiki('Beehive'),
    evidence: 'hexagonal prismatic cells made of beeswax, called a honeycomb'
  },
  {
    id: 'bees-s02',
    level: 'easy',
    topic: 'Honey bees',
    question: 'What happens to honey that is stored properly?',
    options: ['It does not spoil', 'It turns to vinegar within a month', 'It goes mouldy within a week', 'It slowly turns back into nectar'],
    answer: 'It does not spoil',
    funFact: 'Honey found by archaeologists has proved edible even after thousands of years.',
    source: wiki('Honey'),
    evidence: 'when properly stored, honey therefore does not spoil'
  },
  {
    id: 'bees-s03',
    level: 'easy',
    topic: 'Honey bees',
    question: 'In a honey bee colony, which bee lays all the eggs?',
    options: ['The queen', 'The workers', 'The drones', 'Every bee takes turns'],
    answer: 'The queen',
    funFact: 'The queen is the only fertile female in the colony.',
    source: wiki('Western_honey_bee'),
    evidence: 'the only fertile female, lays all the eggs'
  },
  {
    id: 'bees-s04',
    level: 'easy',
    topic: 'Beekeeping',
    question: 'Since ancient Egypt, what have beekeepers blown into hives while taking out honeycomb?',
    options: ['Smoke', 'Water', 'Sugar', 'Flour'],
    answer: 'Smoke',
    funFact: 'An Egyptian temple wall from before 2422 BC shows workers doing this.',
    source: wiki('Beehive'),
    evidence: 'depict workers blowing smoke into hives'
  },
  {
    id: 'bees-s05',
    level: 'easy',
    topic: 'Bumblebees',
    question: 'How do bumblebee colonies compare with honey bee colonies?',
    options: ['They are smaller', 'They are much bigger', 'They are exactly the same size', 'Bumblebees never live in colonies'],
    answer: 'They are smaller',
    funFact: 'A bumblebee nest can have as few as 50 bees.',
    source: wiki('Bumblebee'),
    evidence: 'the colonies are smaller than those of honey bees'
  },
  {
    id: 'bees-s06',
    level: 'intermediate',
    topic: 'Honey bees',
    question: 'How many years does a honey bee queen usually live?',
    options: ['Three to five', 'Less than one', 'Ten to fifteen', 'Twenty or more'],
    answer: 'Three to five',
    funFact: 'Some queens of the German honey bee have lived up to eight years.',
    source: wiki('Western_honey_bee'),
    evidence: 'the average lifespan of a queen in most subspecies is three to five years'
  },
  {
    id: 'bees-s07',
    level: 'intermediate',
    topic: 'Honey bees',
    question: 'At which time of year do honey bee colonies most often swarm?',
    options: ['Spring', 'Midwinter', 'Late autumn', 'Only every few years, in any season'],
    answer: 'Spring',
    funFact: 'A swarm only has the honey its bees carry, so it must find a new home fast.',
    source: wiki('Swarming_(honey_bee)'),
    evidence: 'swarming is mainly a spring phenomenon'
  },
  {
    id: 'bees-s08',
    level: 'intermediate',
    topic: 'Honey bees',
    question: 'About how many bees can a healthy honey bee hive hold in midsummer?',
    options: ['40,000 to 80,000', '400 to 800', '4,000 to 8,000', 'Several million'],
    answer: '40,000 to 80,000',
    funFact: 'Workers gather extra pollen and nectar through the summer as food for the cold season.',
    source: wiki('Western_honey_bee'),
    evidence: 'as high as 40,000 to 80,000 bees'
  },
  {
    id: 'bees-s09',
    level: 'intermediate',
    topic: 'Ants',
    question: 'Most worker ants in a colony are what?',
    options: ['Sterile, wingless females', 'Winged males', 'Young queens', 'Males and females in equal numbers'],
    answer: 'Sterile, wingless females',
    funFact: 'Colonies can also have soldiers and other specialised groups.',
    source: wiki('Ant'),
    evidence: 'sterile, wingless females, most of which are workers'
  },
  {
    id: 'bees-s10',
    level: 'intermediate',
    topic: 'Ants',
    question: 'How large can ant supercolonies grow?',
    options: ['Hundreds of millions of ants', 'About a hundred ants', 'About ten thousand ants', 'Exactly one million ants'],
    answer: 'Hundreds of millions of ants',
    funFact: 'Smaller colonies may have just a few dozen ants living in a small natural cavity.',
    source: wiki('Ant'),
    evidence: 'they reach hundreds of millions of individuals in super colonies'
  },

  // Added December 2026: topics suggested by two animal fact books, each fact checked against Wikipedia.
  {
    id: 'bees-k01',
    level: 'intermediate',
    topic: 'Ants',
    question: 'How does the exploding ant of Southeast Asia, Colobopsis explodens, defend its colony?',
    options: ['Workers burst open, smothering enemies in toxic goo', 'It sprays acid from its jaws', 'It plays dead until the enemy leaves', 'It stings with a barbed stinger'],
    answer: 'Workers burst open, smothering enemies in toxic goo',
    funFact: 'Before it had a scientific name it was nicknamed "yellow goo" after the bright fluid.',
    source: wiki('Colobopsis_explodens'),
    evidence: 'workers exploding in self-defense'
  },
  {
    id: 'bees-k02',
    level: 'intermediate',
    topic: 'Honey bees',
    question: 'The alarm scent a honey bee releases when it stings smells like which fruit?',
    options: ['Banana', 'Lemon', 'Strawberry', 'Coconut'],
    answer: 'Banana',
    funFact: 'The chemical, isoamyl acetate, is also used as artificial banana flavour. It calls other bees to sting.',
    source: wiki('Isoamyl_acetate'),
    evidence: 'released by a honey bee\'s sting apparatus where it serves as a pheromone beacon'
  },
  {
    id: 'bees-k03',
    level: 'intermediate',
    topic: 'Honey bees',
    question: 'Why do more honey bees attack the spot where a stinger is left in the skin?',
    options: ['The torn-off stinger keeps releasing alarm scent', 'They want to pull the stinger back out', 'The stinger buzzes and calls them', 'They smell honey on it'],
    answer: 'The torn-off stinger keeps releasing alarm scent',
    funFact: 'The gland that makes the alarm scent is part of the sting apparatus.',
    source: wiki('Honey_bee'),
    evidence: 'the embedded stinger continues to emit additional alarm pheromones'
  },
  {
    id: 'bees-k04',
    level: 'easy',
    topic: 'Wasps',
    question: 'Potter wasps are named for what?',
    options: ['Their pot-shaped mud nests', 'Their clay-coloured bodies', 'Their habit of living in flower pots', 'The buzzing sound they make'],
    answer: 'Their pot-shaped mud nests',
    funFact: 'The female mixes soil with water and saliva into mud balls to build the nest, then stocks it with food for her young.',
    source: wiki('Potter_wasp'),
    evidence: 'derives from the shape of the mud nests'
  },
  {
    id: 'bees-k05',
    level: 'difficult',
    topic: 'Bees',
    question: 'Solitary bees in Central and South America have been seen drinking what from caimans and turtles?',
    options: ['Tears from their eyes', 'Blood from their wounds', 'Water from their shells', 'Saliva from their mouths'],
    answer: 'Tears from their eyes',
    funFact: 'Feeding on tears is called lachryphagy. The insects are after salt and protein.',
    source: wiki('Lachryphagy'),
    evidence: 'have been observed drinking the ocular secretions of reptile species'
  },

  // Added December 2026: facts from The Illustrated Compendium of Amazing Animal Facts, cited to the book.
  {
    id: 'bees-m01',
    level: 'easy',
    topic: 'Ants',
    question: 'Up to how long can a queen ant live?',
    options: ['30 years', '3 weeks', '1 year', '100 years'],
    answer: '30 years',
    funFact: 'That makes queen ants some of the longest-lived insects on Earth.',
    source: 'The Illustrated Compendium of Amazing Animal Facts by Maja Säfström (2016), page 63'
  },
  {
    id: 'bees-m02',
    level: 'intermediate',
    topic: 'Honey',
    question: 'Bees must visit about how many flowers to make 1 kilogram (2 pounds) of honey?',
    options: ['More than 4 million', 'About 400', 'About 4,000', 'About 40,000'],
    answer: 'More than 4 million',
    funFact: 'All that work is worth keeping: stored properly, honey never goes bad.',
    source: 'The Illustrated Compendium of Amazing Animal Facts by Maja Säfström (2016), page 91'
  },
  {
    id: 'bees-m03',
    level: 'intermediate',
    topic: 'Honey bees',
    question: 'Until the late 1600s, what did people call the queen bee?',
    options: ['The king', 'The mother', 'The captain', 'The emperor'],
    answer: 'The king',
    funFact: 'Scientists then had to admit that the leader of the hive is in fact a female.',
    source: 'The Illustrated Compendium of Amazing Animal Facts by Maja Säfström (2016), page 91'
  }
];
