// Hand-checked butterfly and moth trivia (Insects group), November 2026. Same rules as bees.js: topics
// from the user's insect quiz pages, reworded, and each `evidence` phrase must appear on the source page
// (`npm run check:sources -- --category=butterflies --rewritten`).

const wiki = (title) => `https://en.wikipedia.org/wiki/${title}`;

export const butterflyQuestions = [
  // Order and bodies
  {
    id: 'butterflies-001',
    topic: 'Biology',
    question: 'The name of the butterfly and moth order, Lepidoptera, comes from Greek words meaning what?',
    options: ['Scale wing', 'Beautiful wing', 'Two wings', 'Soft body'],
    answer: 'Scale wing',
    funFact: 'Their wings and bodies are covered in tiny coloured scales.',
    source: wiki('Lepidoptera'),
    evidence: 'the word is derived from greek λεπίς lepís, gen. λεπίδος lepídos ("scale") and πτερόν ("wing")'
  },
  {
    id: 'butterflies-002',
    topic: 'Biology',
    question: 'Butterflies and moths make up the second-largest insect order. Which order is larger?',
    options: ['Beetles', 'Flies', 'Ants, bees and wasps', 'True bugs'],
    answer: 'Beetles',
    funFact: 'About 180,000 species of butterflies and moths have been described.',
    source: wiki('Lepidoptera'),
    evidence: 'making it the second largest insect order (behind coleoptera)'
  },
  {
    id: 'butterflies-003',
    topic: 'Biology',
    question: 'One common way to tell a butterfly from a moth is by the antennae. What do butterfly antennae usually look like?',
    options: ['Thin with clubbed tips', 'Feathery', 'Short and hooked', 'Bent like an elbow'],
    answer: 'Thin with clubbed tips',
    funFact: 'Moth antennae are usually tapering or feathery.',
    source: wiki('Butterfly'),
    evidence: 'have clubbed tips (unlike moths that have tapering or feathery antennae)'
  },
  {
    id: 'butterflies-004',
    topic: 'Biology',
    question: 'Besides the mouthparts, where else does a butterfly have taste receptors?',
    options: ['On its feet', 'On its wings', 'On its eyes', 'On its abdomen'],
    answer: 'On its feet',
    funFact: 'Tasting with their feet helps females find the right plant to lay eggs on.',
    source: wiki('Butterfly'),
    evidence: 'taste receptors are located on the palps and on the feet'
  },
  {
    id: 'butterflies-005',
    topic: 'Life cycle',
    question: 'What is the pupa of a butterfly called?',
    options: ['A chrysalis', 'A cocoon', 'A nymph', 'A larva'],
    answer: 'A chrysalis',
    funFact: 'Many moth pupae are wrapped in a silk cocoon; butterfly pupae usually are not.',
    source: wiki('Pupa'),
    evidence: 'such as chrysalis for the pupae of butterflies'
  },
  {
    id: 'butterflies-006',
    topic: 'Biology',
    question: 'Which came first in evolution, butterflies or moths?',
    options: ['Moths; butterflies evolved from them', 'Butterflies; moths evolved from them', 'They evolved at exactly the same time', 'Neither; both evolved from beetles'],
    answer: 'Moths; butterflies evolved from them',
    funFact: 'The earliest Lepidoptera fossils are about 200 million years old.',
    source: wiki('Butterfly'),
    evidence: 'butterflies evolved from moths'
  },
  {
    id: 'butterflies-007',
    topic: 'Biology',
    question: 'How far away can some male moths detect a female\'s scent?',
    options: ['Up to a kilometre', 'Up to a metre', 'Up to 10 metres', 'Up to 100 kilometres'],
    answer: 'Up to a kilometre',
    funFact: 'Their large, sensitive antennae pick up tiny amounts of the female\'s pheromones.',
    source: wiki('Moth'),
    evidence: 'pheromones up to a kilometre away'
  },

  // Named species
  {
    id: 'butterflies-008',
    topic: 'Species',
    question: 'Each autumn, monarch butterflies from the eastern United States and Canada fly thousands of miles to spend the winter where?',
    options: ['Mexico', 'Brazil', 'Cuba', 'Bermuda'],
    answer: 'Mexico',
    funFact: 'No single butterfly makes the whole round trip; it takes several generations to return north in spring.',
    source: wiki('Monarch_butterfly'),
    evidence: 'southern canada to florida and mexico'
  },
  {
    id: 'butterflies-009',
    topic: 'Species',
    question: 'Monarchs belong to a group of butterflies named after the plant their caterpillars eat. Which plant?',
    options: ['Milkweed', 'Nettle', 'Clover', 'Oak'],
    answer: 'Milkweed',
    funFact: 'Chemicals from the milkweed make monarchs taste bad to many predators.',
    source: wiki('Monarch_butterfly'),
    evidence: 'is a milkweed butterfly'
  },
  {
    id: 'butterflies-010',
    topic: 'Species',
    question: 'Silk is spun by the caterpillar of which insect?',
    options: ['The domestic silk moth', 'The monarch butterfly', 'The atlas moth', 'The luna moth'],
    answer: 'The domestic silk moth',
    funFact: 'The caterpillars are called silkworms. Silk was probably first made in China in the Neolithic period.',
    source: wiki('Bombyx_mori'),
    evidence: 'silkworms are the larvae of silk moths'
  },
  {
    id: 'butterflies-011',
    topic: 'Species',
    question: 'Which is the largest butterfly in the world, with wingspans of up to about 28 cm?',
    options: ['Queen Alexandra\'s birdwing', 'Monarch butterfly', 'Blue morpho butterfly', 'Goliath birdwing'],
    answer: 'Queen Alexandra\'s birdwing',
    funFact: 'It lives only in the forests of Oro Province in Papua New Guinea.',
    source: wiki('Queen_Alexandra\'s_birdwing'),
    evidence: 'is the largest species of butterfly in the world'
  },
  {
    id: 'butterflies-012',
    topic: 'Species',
    question: 'Why do adult atlas moths live for only a week or two?',
    options: ['They cannot eat', 'They are eaten by bats', 'They overheat in daylight', 'They only hatch in winter'],
    answer: 'They cannot eat',
    funFact: 'With no working mouthparts, they live on fat stored up as caterpillars. Luna moths are the same.',
    source: wiki('Atlas_moth'),
    evidence: 'as they lack fully formed mouthparts, the adults cannot eat'
  },
  {
    id: 'butterflies-013',
    topic: 'Species',
    question: 'The glasswing butterfly of Central and South America hides from predators how?',
    options: ['Its wings are see-through', 'It looks like a dead leaf', 'It glows to blind birds', 'It flies only at night'],
    answer: 'Its wings are see-through',
    funFact: 'Clear wings let it blend into the background without needing camouflage colours.',
    source: wiki('Glasswing_butterfly'),
    evidence: 'for its transparent wings, which allow it to camouflage'
  },
  {
    id: 'butterflies-014',
    topic: 'Species',
    question: 'Dark forms of the peppered moth became common in England during the Industrial Revolution. Why?',
    options: ['Soot darkened the tree bark where they rested', 'Coal smoke dyed their wings', 'They fed on darker plants', 'Factories kept them warm at night'],
    answer: 'Soot darkened the tree bark where they rested',
    funFact: 'Pale moths stood out on the dark bark and were eaten more often, a famous example of natural selection.',
    source: wiki('Peppered_moth'),
    evidence: 'became blackened by soot'
  },
  {
    id: 'butterflies-015',
    topic: 'Species',
    question: 'The long tails on a luna moth\'s hind wings are thought to help it escape which predators?',
    options: ['Bats', 'Birds', 'Spiders', 'Frogs'],
    answer: 'Bats',
    funFact: 'The twisting tails seem to confuse the echolocation bats use to find prey.',
    source: wiki('Luna_moth'),
    evidence: 'are thought to confuse the echolocation detection used by predatory bats'
  },
  {
    id: 'butterflies-016',
    topic: 'Species',
    question: 'Hawk moths fly so well, hovering at flowers to feed, that they are often mistaken for which animal?',
    options: ['Hummingbirds', 'Bats', 'Dragonflies', 'Bumblebees'],
    answer: 'Hummingbirds',
    funFact: 'One species is even called the hummingbird hawk-moth.',
    source: wiki('Hawk_moth'),
    evidence: 'similar enough to that of hummingbirds as to be reliably mistaken for them'
  },

  // Added November 2026 from the user's intermediate insect list, corrected where sources disagreed; duplicates and unsupported claims dropped.
  {
    id: 'butterflies-b01',
    topic: 'Basics',
    question: 'What mouthpart do adult butterflies and moths use to drink nectar?',
    options: ['Proboscis', 'Mandibles', 'Labium', 'Chelicerae'],
    answer: 'Proboscis',
    funFact: 'It is also known as the haustellum.',
    source: wiki('Proboscis'),
    evidence: 'this part is known as the proboscis'
  },
  {
    id: 'butterflies-b02',
    topic: 'Basics',
    question: 'Which moth\'s larvae are a serious pest of clothing, especially wool?',
    options: ['Webbing clothes moth', 'Peppered moth', 'Luna moth', 'Atlas moth'],
    answer: 'Webbing clothes moth',
    funFact: 'The larvae can also feed on stored foods.',
    source: wiki('Tineola_bisselliella'),
    evidence: 'they can derive nourishment from clothing'
  },

  // Added December 2026: more easy questions so daily games repeat less. Facts checked against Wikipedia.
  {
    id: 'butterflies-s01',
    level: 'easy',
    topic: 'Monarchs',
    question: 'Which colors make up a monarch butterfly\'s wings?',
    options: ['Black, orange and white', 'Blue, green and yellow', 'Red, purple and pink', 'All white'],
    answer: 'Black, orange and white',
    funFact: 'The pattern makes the monarch one of the easiest butterflies to recognize.',
    source: wiki('Monarch_butterfly'),
    evidence: 'black, orange, and white pattern'
  },
  {
    id: 'butterflies-s02',
    level: 'easy',
    topic: 'Life cycle',
    question: 'How many stages are there in a butterfly\'s life cycle?',
    options: ['Four', 'Two', 'Three', 'Six'],
    answer: 'Four',
    funFact: 'Egg, caterpillar, pupa and adult: this is called complete metamorphosis.',
    source: wiki('Butterfly'),
    evidence: 'their life cycle comprises four stages'
  },
  {
    id: 'butterflies-s03',
    level: 'easy',
    topic: 'Anatomy',
    question: 'What gives butterfly wings their colors?',
    options: ['Tiny scales', 'Feathers', 'Fur', 'Paint-like spots of oil'],
    answer: 'Tiny scales',
    funFact: 'Many blues, greens and shimmering colors come from the scales\' structure rather than pigment.',
    source: wiki('Butterfly'),
    evidence: 'these scales give butterfly wings their colour'
  },
  {
    id: 'butterflies-s04',
    level: 'easy',
    topic: 'Life cycle',
    question: 'What do most caterpillars eat?',
    options: ['Plants, usually leaves', 'Other insects', 'Seeds only', 'Nothing at all'],
    answer: 'Plants, usually leaves',
    funFact: 'About 1% of caterpillar species eat insects instead.',
    source: wiki('Caterpillar'),
    evidence: 'caterpillars of most species eat plant material (often leaves)'
  },
  {
    id: 'butterflies-s05',
    level: 'intermediate',
    topic: 'Behavior',
    question: 'What do butterflies use to find their way?',
    options: ['The sun', 'Echoes, like bats', 'The smell of the sea', 'Earthquakes'],
    answer: 'The sun',
    funFact: 'Their sun compass adjusts for the time of day.',
    source: wiki('Butterfly'),
    evidence: 'butterflies navigate using a time-compensated sun compass'
  },
  {
    id: 'butterflies-s06',
    level: 'intermediate',
    topic: 'Species',
    question: 'The painted lady is found on every continent except which one?',
    options: ['Antarctica', 'Africa', 'Asia', 'Europe'],
    answer: 'Antarctica',
    funFact: 'It is the most widespread of all butterfly species.',
    source: wiki('Painted_lady'),
    evidence: 'found on every continent except antarctica'
  },
  {
    id: 'butterflies-s07',
    level: 'intermediate',
    topic: 'Moths',
    question: 'Inchworm caterpillars belong to the family Geometridae. What does "geometrid" mean in Greek?',
    options: ['Earth-measurer', 'Leaf-eater', 'Slow walker', 'Green worm'],
    answer: 'Earth-measurer',
    funFact: 'The name comes from the looping way they move, as if measuring the ground.',
    source: wiki('Caterpillar'),
    evidence: 'the word geometrid means earth-measurer in greek'
  },
  {
    id: 'butterflies-s08',
    level: 'intermediate',
    topic: 'Monarchs',
    question: 'What happens to a monarch\'s chrysalis about 12 hours before the butterfly comes out?',
    options: ['It turns see-through, showing the wings inside', 'It turns bright red all over', 'It drops off its leaf to the ground', 'It swells to double its size'],
    answer: 'It turns see-through, showing the wings inside',
    funFact: 'The black and orange of the wings can be seen through the clear casing.',
    source: wiki('Monarch_butterfly'),
    evidence: 'it becomes transparent, revealing the black and orange colors'
  },

  // Added December 2026: topics suggested by two animal fact books, each fact checked against Wikipedia.
  {
    id: 'butterflies-k01',
    level: 'easy',
    topic: 'Caterpillars',
    question: 'The saddleback caterpillar of North America is named for what?',
    options: ['A marking on its back that looks like a saddle', 'Its habit of riding on other insects', 'The shape of its cocoon', 'Its brown leather-like skin'],
    answer: 'A marking on its back that looks like a saddle',
    funFact: 'Do not touch it: hollow spines at both ends release an irritating toxin.',
    source: wiki('Saddleback_caterpillar'),
    evidence: 'which resembles a saddle'
  },
  {
    id: 'butterflies-k02',
    level: 'easy',
    topic: 'Moths',
    question: 'What marking gives the death\'s-head hawkmoth its name?',
    options: ['A skull-like pattern on its back', 'A black cross on each wing', 'Red eye spots', 'A white ring around its body'],
    answer: 'A skull-like pattern on its back',
    funFact: 'The African species is the largest moth in the British Isles, with a wingspan of about 12 cm.',
    source: wiki('Death%27s-head_hawkmoth'),
    evidence: 'vaguely human skull-shaped pattern of markings on the thorax'
  },
  {
    id: 'butterflies-k03',
    level: 'intermediate',
    topic: 'Moths',
    question: 'Adult death\'s-head hawkmoths are often seen raiding what?',
    options: ['Beehives, for honey', 'Ant nests, for eggs', 'Bird nests, for feathers', 'Spider webs, for trapped insects'],
    answer: 'Beehives, for honey',
    funFact: 'Their mouthparts were first built for sucking up honey and later also came to make a squeaking sound.',
    source: wiki('Death%27s-head_hawkmoth'),
    evidence: 'commonly observed raiding beehives'
  },
  {
    id: 'butterflies-k04',
    level: 'easy',
    topic: 'Moths',
    question: 'Which is North America\'s largest native moth?',
    options: ['Cecropia moth', 'Luna moth', 'Gypsy moth', 'Clothes moth'],
    answer: 'Cecropia moth',
    funFact: 'Females can have a wingspan of 13 to 18 cm or more.',
    source: wiki('Hyalophora_cecropia'),
    evidence: 'north america\'s largest native moth'
  },
  {
    id: 'butterflies-k05',
    level: 'difficult',
    topic: 'Moths',
    question: 'The huge Atlas moth is beaten in wingspan only by Attacus caesar and which other moth?',
    options: ['The white witch', 'The luna moth', 'The death\'s-head hawkmoth', 'The peppered moth'],
    answer: 'The white witch',
    funFact: 'The Hercules moth beats the Atlas moth in total wing area.',
    source: wiki('Attacus_atlas'),
    evidence: 'only surpassed in wingspan by the white witch'
  },
  {
    id: 'butterflies-k06',
    level: 'difficult',
    topic: 'Moths',
    question: 'How does the female of an Australian ghost moth, Trictena atripalpis, lay her eggs?',
    options: ['She scatters them while flying', 'She glues them under one leaf', 'She buries them in sand', 'She carries them on her back'],
    answer: 'She scatters them while flying',
    funFact: 'She can produce up to 40,000 eggs, aimed at the roots of gum trees.',
    source: wiki('Trictena_atripalpis'),
    evidence: 'which are scattered while flying'
  },
  {
    id: 'butterflies-k07',
    level: 'intermediate',
    topic: 'Moths',
    question: 'The wings of the Asian moth Macrocilix maia look like a picture of what?',
    options: ['Flies feeding on bird droppings', 'A spider in its web', 'The face of an owl', 'A dead leaf with holes'],
    answer: 'Flies feeding on bird droppings',
    funFact: 'It even has a strong smell, making the disguise more convincing.',
    source: wiki('Macrocilix_maia'),
    evidence: 'resembling flies feeding on bird droppings'
  },
  {
    id: 'butterflies-k08',
    level: 'intermediate',
    topic: 'Caterpillars',
    question: 'The Australian gum-leaf skeletoniser caterpillar is nicknamed the "mad hatterpillar." Why?',
    options: ['It keeps its old head shells stacked on its head like a hat', 'It wears pieces of leaves as a hat', 'It spins in circles when disturbed', 'It has bright, clashing colours'],
    answer: 'It keeps its old head shells stacked on its head like a hat',
    funFact: 'Each time it moults, the old head casing stays attached, building a tall stack.',
    source: wiki('Uraba_lugens'),
    evidence: 'nicknamed the mad hatterpillar'
  },
  {
    id: 'butterflies-k09',
    level: 'intermediate',
    topic: 'Moths',
    question: 'Butterflies have been seen drinking the tears of turtles and crocodiles. Most moths seen drinking tears are which sex?',
    options: ['Males', 'Females', 'Equal numbers of both', 'Only queens'],
    answer: 'Males',
    funFact: 'The males are thought to collect sodium from the tears and pass it to females during mating.',
    source: wiki('Lachryphagy'),
    evidence: 'most moths observed drinking tears are male'
  },

  // Added December 2026: facts from The Illustrated Compendium of Amazing Animal Facts, cited to the book.
  {
    id: 'butterflies-m01',
    level: 'easy',
    topic: 'Life cycle',
    question: 'Some adult butterflies and moths never eat anything. How do they stay alive?',
    options: ['On energy they stored as caterpillars', 'By drinking only rainwater', 'By eating their own wings', 'By sharing food with other butterflies'],
    answer: 'On energy they stored as caterpillars',
    funFact: 'They have no working mouths, so their adult lives are short.',
    source: 'The Illustrated Compendium of Amazing Animal Facts by Maja Säfström (2016), page 17'
  }
];
