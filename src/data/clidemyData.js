export const NAV_LINKS = [
  { label: 'Meet the Crew', href: '#meet-riya' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Learning Worlds', href: '#worlds' },
  { label: 'Videos', href: '#videos' },
  { label: 'PlayZone', href: '#play' },
  { label: 'For Parents', href: '#parents' },
];

export const HERO_HIGHLIGHTS = [
  { value: 'Ages 3–8', label: 'Early Climate Explorers', accent: 'emerald' },
  { value: '3 Realms', label: 'Interactive Biome Worlds', accent: 'amber' },
  { value: '15+ Episodes', label: 'Story-Led Video Lessons', accent: 'sky' },
  { value: '1B by 2030', label: 'Global Climate Mission', accent: 'coral' },
];

export const CHARACTER_CREW = [
  {
    id: 'riya',
    name: 'Riya',
    role: 'Your Curious Explorer Guide',
    appearance: 'Lead Host • All Realms & Shorts',
    accent: 'emerald',
    imageSrc: '/images/riya.png',
    videoSrc: '/videos/riya-intro.mp4',
    description:
      'Curious, nature-loving, and full of "Why?" and "How?" questions—Riya turns climate science into joyful everyday discoveries.',
    favoriteQuote: '“No boring lectures—just wild discoveries and planet-friendly solutions!”',
    questions: [
      {
        id: 'riya-curious',
        badge: 'Curious',
        accent: 'emerald',
        question: 'Why does Riya never stop asking "Why?" and "How?"',
        teaser: 'Turning big science ideas into joyful everyday discoveries!',
        answer:
          'Asking "Why?" and "How?" helps children connect everyday things—like sunlight, soil, and clean rides—to real climate science.',
        funFact:
          'Curiosity is how Riya introduces sunshine power, electric mobility, and helpful microbes without boring lectures!',
      },
      {
        id: 'riya-nature',
        badge: 'Loves Nature',
        accent: 'amber',
        question: 'How does Riya explore our living planet?',
        teaser: 'From forest soil helpers to ocean whales, nature is a wonderland.',
        answer:
          'From tiny forest fungi to lovable ocean whales, Riya shows how every ecosystem works together and deserves care.',
        funFact:
          'CliDemy’s Shorts Universe includes ocean adventures with whales and soil adventures with earthworms!',
      },
      {
        id: 'riya-science',
        badge: 'Loves Science',
        accent: 'sky',
        question: 'Why does Riya focus on hopeful, real evidence?',
        teaser: 'No scary doom-mongering—just empowering clean technology!',
        answer:
          'Instead of fear or doom-mongering, Riya highlights real working solutions like solar power, batteries, and bio-recycling.',
        funFact:
          'Every CliDemy realm focuses on positive, evidence-backed clean solutions that young learners can understand.',
      },
      {
        id: 'riya-fun',
        badge: 'Learning is Fun',
        accent: 'coral',
        question: 'How does Riya make climate learning feel like play?',
        teaser: 'Animated stories, 60-second Shorts, and quick 30-second checks!',
        answer:
          'Through animated adventures with Dr. Root, Tom, and Roger—paired with fast-paced Shorts and 30-second Eureka checks.',
        funFact:
          'Every CliDemy Short packs one memorable climate discovery into 60 seconds or less!',
      },
    ],
  },
  {
    id: 'dr-root',
    name: 'Dr. Root',
    role: 'Forest & Microbe Scientist',
    appearance: 'Microbes Forest • Nature’s Superheroes',
    accent: 'amber',
    imageSrc: '/images/dr-root.png',
    videoSrc: '/videos/dr-root-intro.mp4',
    description:
      'Riya’s friendly science partner who shrinks down into the Microbes Forest to show how tiny cleanup crews recycle waste and clean water.',
    favoriteQuote: '“Look closely at the soil—microscopic superheroes are hard at work!”',
    questions: [
      {
        id: 'root-crew',
        badge: 'Cleanup Crew',
        accent: 'emerald',
        question: 'Who are the microscopic cleanup crews in Microbes Forest?',
        teaser: 'Meet nature’s hidden superheroes right on the forest floor!',
        answer:
          'Riya and Dr. Root shrink down to reveal how tiny helpful microbes act as nature’s cleanup crew across land and water.',
        funFact:
          'Microbes Forest is a 6-episode animated series led by Riya and Dr. Root!',
      },
      {
        id: 'root-food',
        badge: 'Food Waste',
        accent: 'amber',
        question: 'How do microbes help manage leftover food waste?',
        teaser: 'Turning kitchen scraps into compost and clean biogas energy!',
        answer:
          'Helpful microbes break down leftover food and organic waste naturally—and can even transform waste into clean biogas energy.',
        funFact:
          'Anaerobic composting lets microbes convert organic waste into clean biogas!',
      },
      {
        id: 'root-water',
        badge: 'Clean Water',
        accent: 'sky',
        question: 'How do microbes help purify wastewater and toxins?',
        teaser: 'Biological filtering that cleans dirty industrial water!',
        answer:
          'Through biological aeration and bioremediation, special microbes filter industrial wastewater and neutralize dangerous synthetic toxins.',
        funFact:
          'Microbes Forest Episodes 3 and 4 show how microbes clean industrial wastewater and toxins.',
      },
      {
        id: 'root-ocean',
        badge: 'Ocean Rescue',
        accent: 'coral',
        question: 'Can tiny microbes help clean up ocean oil spills?',
        teaser: 'Nature’s microscopic helpers restoring oil-polluted seas!',
        answer:
          'Yes! Special marine microbes break down spilled oil in polluted waters so ocean ecosystems can begin recovering naturally.',
        funFact:
          'Episode 5 of Microbes Forest explores how microbes help clean up marine oil spills.',
      },
    ],
  },
  {
    id: 'tom',
    name: 'Tom',
    role: 'Energy & Everyday Action Buddy',
    appearance: 'Shorts Universe • Clean Energy & Cycling',
    accent: 'sky',
    imageSrc: '/images/tom.png',
    videoSrc: '/videos/tom-intro.mp4',
    description:
      'Joins Riya in quick, fun Shorts like “Making Energy Simple” and “Recycling or Bicycling?” to explore smart everyday choices.',
    favoriteQuote: '“Small everyday swaps—like pedalling or saving energy—add up fast!”',
    questions: [
      {
        id: 'tom-energy',
        badge: 'Clean Energy',
        accent: 'amber',
        question: 'How do Tom & Riya make clean energy simple to understand?',
        teaser: 'Sunshine power, electricity, and how energy lights our homes!',
        answer:
          'In "Making Energy Simple", Tom and Riya show how renewable sources like sunshine power our daily world cleanly.',
        funFact:
          'Solar panels capture bright sunlight directly to generate clean electricity without burning fossil fuels.',
      },
      {
        id: 'tom-agri',
        badge: 'Agrivoltaics',
        accent: 'emerald',
        question: 'Why can crops grow right underneath solar panels?',
        teaser: 'Discovering Agrivoltaics—clean electricity + cooler soil!',
        answer:
          'In Solar City, Agrivoltaics pairs solar panels overhead with crops underneath, keeping soil cooler and helping save water.',
        funFact:
          'Agrivoltaics lets the same sunny patch of land produce both clean power and fresh food!',
      },
      {
        id: 'tom-cycling',
        badge: 'Cycling',
        accent: 'sky',
        question: 'Recycling or Bicycling—how do everyday choices help?',
        teaser: 'Small everyday swaps that keep streets cleaner and greener!',
        answer:
          'In "Recycling or Bicycling?", Tom and Riya explore how pedalling short trips and recycling materials both cut waste and pollution.',
        funFact:
          'Zero-emission rides like bicycles and electric vehicles help keep neighborhood air cleaner.',
      },
      {
        id: 'tom-ev',
        badge: 'EV Batteries',
        accent: 'coral',
        question: 'What makes electric cars and batteries so useful?',
        teaser: 'Peeking inside EV batteries and how they power quiet rides!',
        answer:
          'Unlike fossil-fuel cars that waste most fuel energy as heat, electric drivetrains and batteries turn far more energy into motion.',
        funFact:
          'A Battery Management System (BMS) acts like the brain of an EV battery to keep cells balanced and safe.',
      },
    ],
  },
  {
    id: 'roger',
    name: 'Roger',
    role: 'Bio-Waste Adventure Pal',
    appearance: 'Shorts Universe • Bio-Waste',
    accent: 'coral',
    imageSrc: '/images/roger.png',
    videoSrc: '/videos/roger-intro.mp4',
    description:
      'Teams up with Riya in “What Can a Banana Peel Do?” to uncover how kitchen fruit scraps can become useful bio-resources.',
    favoriteQuote: '“Even a humble banana peel has an amazing second life!”',
    questions: [
      {
        id: 'roger-banana',
        badge: 'Bio-Waste',
        accent: 'amber',
        question: 'What can a banana peel do instead of going in the bin?',
        teaser: 'Uncovering the second life of everyday fruit scraps!',
        answer:
          'In "What Can a Banana Peel Do?", Riya and Roger show how organic kitchen scraps can be bio-recycled instead of wasted.',
        funFact:
          'Fruit peels break down naturally with the help of soil organisms and helpful microbes!',
      },
      {
        id: 'roger-worms',
        badge: 'Soil Heroes',
        accent: 'emerald',
        question: 'Why shouldn’t we hurt earthworms in the garden?',
        teaser: 'Meet the wiggly helpers keeping our soil healthy!',
        answer:
          'Earthworms loosen soil, let air and water reach plant roots, and help turn dead leaves and food scraps into rich nutrients.',
        funFact:
          'Healthy soil full of earthworms and microbes helps garden plants grow strong naturally.',
      },
      {
        id: 'roger-biogas',
        badge: 'Bio-Recycling',
        accent: 'sky',
        question: 'How do kitchen scraps become clean biogas or compost?',
        teaser: 'Working alongside Microbes Forest cleanup crews!',
        answer:
          'Microbes digest organic food waste—turning leftover scraps into nutrient-rich compost for plants or clean biogas for energy.',
        funFact:
          'Bio-recycling turns leftover food waste into useful resources rather than landfill trash.',
      },
      {
        id: 'roger-ocean',
        badge: 'Ocean Life',
        accent: 'coral',
        question: 'How does caring for waste on land protect ocean animals?',
        teaser: 'Keeping waterways clean for lovable ocean whales!',
        answer:
          'Managing waste responsibly and keeping toxins out of rivers helps protect oceans where whales and marine life thrive.',
        funFact:
          'CliDemy’s Shorts Universe celebrates ocean conservation in "Whales Are Lovable! | Fun Ocean Adventure".',
      },
    ],
  },
];

export const RIYA_PILLARS = [
  {
    id: 'curious',
    badge: 'Curious',
    title: 'Never Stops Asking',
    quote:
      'Always digging into "Why?" and "How?"—turning big science ideas into joyful everyday discoveries!',
    funFact:
      'Did you know tiny helpful microbes can turn leftover food scraps into clean biogas energy?',
    accent: 'emerald',
  },
  {
    id: 'nature',
    badge: 'Loves Nature',
    title: 'Living Planet',
    quote:
      'From tiny forest fungi to ocean whales, every ecosystem is a living wonderland worth protecting.',
    funFact:
      'Growing crops right under solar panels—called Agrivoltaics—helps keep soil cool and saves water!',
    accent: 'amber',
  },
  {
    id: 'science',
    badge: 'Loves Science',
    title: 'Real Evidence',
    quote:
      'No scary doom-mongering—just hopeful, real clean solutions like sunshine power, batteries, and bio-recycling.',
    funFact:
      'Electric cars turn far more energy into movement than petrol cars, keeping street air cleaner!',
    accent: 'sky',
  },
  {
    id: 'fun',
    badge: 'Learning is Fun',
    title: 'Gamified & Story-Led',
    quote:
      'Animated adventures with Riya, Dr. Root, Tom & Roger—plus quick 30-second checks that stick in memory.',
    funFact:
      'Every CliDemy Short packs one big climate discovery into 60 seconds or less!',
    accent: 'coral',
  },
];

export const LEARNING_PROGRAMMES = [
  {
    id: 'microbes-programme',
    category: 'nature',
    categoryLabel: 'Nature & Bio-Science',
    title: "Nature's Superheroes",
    subtitle: 'With Riya & Dr. Root',
    badge: '6 Video Episodes',
    accent: 'emerald',
    imageSrc: '/images/microbes-forest.png',
    summary:
      'Visit Microbes Forest to see how tiny helpers recycle food scraps and clean water.',
    discoveries: [
      'Microbes recycle leftover food naturally',
      'Food scraps can help make clean biogas',
      'Tiny helpers clean water and oil spills',
    ],
    targetHref: '#worlds',
    realmKey: 'microbes',
  },
  {
    id: 'solar-programme',
    category: 'cleantech',
    categoryLabel: 'Clean Energy',
    title: 'Solar City & Sunshine Power',
    subtitle: 'How sunlight powers homes',
    badge: '4 Video Episodes',
    accent: 'amber',
    imageSrc: '/images/solar-city.webp',
    summary:
      'Explore sunny rooftops and farms to see how solar panels turn light into power.',
    discoveries: [
      'How solar panels catch bright sunlight',
      'Rooftop solar vs. big solar farms',
      'Growing crops under shady solar panels',
    ],
    targetHref: '#worlds',
    realmKey: 'solar',
  },
  {
    id: 'ev-programme',
    category: 'cleantech',
    categoryLabel: 'Clean Mobility',
    title: 'EV Street & Smart Batteries',
    subtitle: 'Clean, quiet rides',
    badge: '5 Video Episodes',
    accent: 'sky',
    imageSrc: '/images/ev-street.webp',
    summary:
      'Compare electric cars with petrol cars and peek inside smart batteries.',
    discoveries: [
      'Electric cars vs. normal petrol cars',
      'How EV batteries store clean power',
      'Different kinds of electric vehicles',
    ],
    targetHref: '#worlds',
    realmKey: 'ev',
  },
  {
    id: 'shorts-programme',
    category: 'quickbites',
    categoryLabel: 'Micro-Learning',
    title: 'ClimaQuest & 60s Shorts',
    subtitle: 'Quick stories & mini-quizzes',
    badge: '7+ Quick Shorts',
    accent: 'coral',
    summary:
      'Fun under-60-second clips with Tom, Riya & Roger made for curious kids aged 3–8.',
    discoveries: [
      'Why earthworms help keep soil healthy',
      'What a banana peel can do in recycling',
      'Happy ocean adventures with whales',
    ],
    targetHref: '#videos',
    realmKey: null,
  },
];

export const MINIATURE_WORLDS = [
  {
    id: 'microbes',
    name: 'Microbes Forest',
    realmType: "Nature's Superheroes • Living Biome",
    episodeCount: '6 Episodes',
    guides: 'Featuring Riya & Dr. Root',
    accent: 'emerald',
    videoSrc: '/videos/microbes-forest.mp4',
    description:
      'Step onto the forest floor where microscopic cleanup crews recycle leftover food, generate clean biogas, purify wastewater, neutralize toxins, and restore oil-polluted oceans.',
    playlistUrl: 'https://youtube.com/playlist?list=PLeEEENb773fA',
    episodes: [
      {
        ep: 'EP 0',
        title: 'Meet the Cleanup Crew',
        videoId: 'ZY0RptTTSTs',
        url: 'https://youtu.be/ZY0RptTTSTs',
        duration: '2:10',
      },
      {
        ep: 'EP 1',
        title: 'How Do Microbes Help Manage Food Waste',
        videoId: 'lswdWlgmhb4',
        url: 'https://youtu.be/lswdWlgmhb4',
        duration: '2:25',
      },
      {
        ep: 'EP 2',
        title: 'How Do Microbes Help Manage Human and Animal Waste',
        videoId: 'eHvN1d0aoRI',
        url: 'https://youtu.be/eHvN1d0aoRI',
        duration: '2:40',
      },
      {
        ep: 'EP 3',
        title: 'How Do Microbes Help Clean Industrial Wastewater?',
        videoId: 'kIE5AqADOw4',
        url: 'https://youtu.be/kIE5AqADOw4',
        duration: '2:50',
      },
      {
        ep: 'EP 4',
        title: 'How Do Microbes Help Clean Toxins',
        videoId: '_yKenFllMng',
        url: 'https://youtu.be/_yKenFllMng',
        duration: '2:30',
      },
      {
        ep: 'EP 5',
        title: 'How Do Microbes Help Clean Up Oil Spills',
        videoId: '5FRuXrycfSM',
        url: 'https://youtu.be/5FRuXrycfSM',
        duration: '2:45',
      },
    ],
  },
  {
    id: 'solar',
    name: 'Solar City',
    realmType: 'Clean Energy & Grid • Power Biome',
    episodeCount: '4 Episodes',
    guides: 'Climate Data & Future Tech',
    accent: 'amber',
    videoSrc: '/videos/solar-city.mp4',
    description:
      'Explore the sun-powered metropolis! Discover fast-growing solar installations, peek inside a solar panel, and see how farming crops beneath solar panels (Agrivoltaics) saves water.',
    playlistUrl: 'https://youtube.com/playlist?list=PLcvVUWwVpFJc&si=0Wm_eBcNR20kkXtC',
    episodes: [
      {
        ep: 'EP 0',
        title: 'Welcome to the World of Solar Power',
        videoId: 'V8lT4P-3NBM',
        url: 'https://youtu.be/V8lT4P-3NBM?si=kmYbbT1zD0wx7oId',
        duration: '1:50',
      },
      {
        ep: 'EP 1',
        title: 'How fast is Solar Power Growing?',
        videoId: 'UWM6HbEOJCk',
        url: 'https://youtu.be/UWM6HbEOJCk?si=G338NV5DlHocCkTE',
        duration: '1:45',
      },
      {
        ep: 'EP 2',
        title: "Solar Panels 101: What's Inside a Solar Panel?",
        videoId: 'nqXwUDOwyuc',
        url: 'https://youtu.be/nqXwUDOwyuc?si=MGQ4C3jv-pyBing8',
        duration: '2:05',
      },
      {
        ep: 'EP 3',
        title: 'Rooftop Solar vs Solar Farms: What’s the Difference?',
        videoId: 'noxmkyPyX0g',
        url: 'https://youtu.be/noxmkyPyX0g?si=otc22O9mEJPJFnGR',
        duration: '2:00',
      },
    ],
  },
  {
    id: 'ev',
    name: 'EV Street',
    realmType: 'Clean Mobility & Batteries • Mobility Biome',
    episodeCount: '5 Episodes',
    guides: 'Mobility Science & BMS',
    accent: 'sky',
    videoSrc: '/videos/ev-street.mp4',
    description:
      'Take the fast lane into zero-emission transportation! Compare electric cars with normal cars, explore lithium batteries and charging, and discover smart Battery Management Systems.',
    playlistUrl: 'https://youtube.com/playlist?list=PLR69IizBBWqw',
    episodes: [
      {
        ep: 'EP 0',
        title: 'All about EVs | Everything You Need to Know About Electric Cars',
        videoId: 'KUfd8R1_AHU',
        url: 'https://youtu.be/KUfd8R1_AHU',
        duration: '2:15',
      },
      {
        ep: 'EP 1',
        title: 'Electric Cars vs Normal Cars: How are they different?',
        videoId: 'feUTKGDW_EQ',
        url: 'https://youtu.be/feUTKGDW_EQ',
        duration: '2:10',
      },
      {
        ep: 'EP 2',
        title: 'EV Batteries: Lithium, Charging & Cost Explained',
        videoId: '9Uyd2uW4TI0',
        url: 'https://youtu.be/9Uyd2uW4TI0',
        duration: '2:30',
      },
      {
        ep: 'EP 3',
        title: 'What are the Different Types of Electric Vehicles?',
        videoId: 'eSzeb08txN0',
        url: 'https://youtu.be/eSzeb08txN0',
        duration: '2:05',
      },
      {
        ep: 'EP 4',
        title: '3 Surprising facts about Electric Vehicles',
        videoId: 'QPrW-0R-hdo',
        url: 'https://youtu.be/QPrW-0R-hdo?si=ibctibmxe-zkHu-M',
        duration: '1:55',
      },
    ],
  },
];

export const SHORTS_UNIVERSE = [
  {
    id: 'Si46_8vGV9I',
    title: 'Meet Tom & Riya | Making Energy Simple',
    tag: '#CleanEnergy',
    accent: 'amber',
    url: 'https://youtu.be/Si46_8vGV9I',
  },
  {
    id: 'BZBlLbwQO68',
    title: 'Batteries are so so useful',
    tag: '#Batteries',
    accent: 'sky',
    url: 'https://youtu.be/BZBlLbwQO68',
  },
  {
    id: 'EJU-pCsqHHo',
    title: 'Recycling or Bicycling? | Tom & Riya',
    tag: '#Recycling',
    accent: 'emerald',
    url: 'https://youtu.be/EJU-pCsqHHo',
  },
  {
    id: 'DJSCscWrUaQ',
    title: "Don't hurt Earthworms — Here's why...",
    tag: '#SoilScience',
    accent: 'emerald',
    url: 'https://youtu.be/DJSCscWrUaQ',
  },
  {
    id: 'AETZ4aKPveI',
    title: 'What Can a Banana Peel Do? | Riya & Roger',
    tag: '#BioWaste',
    accent: 'amber',
    url: 'https://youtu.be/AETZ4aKPveI',
  },
  {
    id: '0h1BF6dIbG4',
    title: 'Welcome to the Amazing World of Microbes!',
    tag: '#Microbes',
    accent: 'emerald',
    url: 'https://youtu.be/0h1BF6dIbG4',
  },
  {
    id: 'am0hwiGDWGE',
    title: 'Whales Are Lovable! | Fun Ocean Adventure',
    tag: '#OceanLife',
    accent: 'sky',
    url: 'https://youtu.be/am0hwiGDWGE',
  },
];

export const QUIZZES = [
  {
    id: 'solar-quiz',
    topic: 'Solar City',
    topicIcon: '☀️',
    question: 'In Solar City, what is Agrivoltaics?',
    options: [
      {
        id: 'a',
        icon: '🌱',
        label: 'Growing crops under solar panels to save water',
        isCorrect: true,
      },
      {
        id: 'b',
        icon: '🎨',
        label: 'Painting solar panels bright green like leaves',
        isCorrect: false,
      },
      {
        id: 'c',
        icon: '🐋',
        label: 'Putting wind turbines underwater for whales',
        isCorrect: false,
      },
    ],
    explanation:
      'Yay! Solar panels make clean electricity above while plants grow happily in cool shade below.',
    hint: 'Hint: Look for the plants growing happily under the panels!',
  },
  {
    id: 'microbes-quiz',
    topic: 'Microbes Forest',
    topicIcon: '🦠',
    question: 'How do helpful microbes help with leftover food scraps?',
    options: [
      {
        id: 'a',
        icon: '🪨',
        label: 'They hide food scraps under rocks forever',
        isCorrect: false,
      },
      {
        id: 'b',
        icon: '⚡',
        label: 'They break down scraps and can make clean biogas',
        isCorrect: true,
      },
      {
        id: 'c',
        icon: '🔩',
        label: 'They turn banana peels into metal bolts',
        isCorrect: false,
      },
    ],
    explanation:
      'Awesome! Tiny microbes recycle food scraps naturally and can help make clean biogas energy.',
    hint: 'Hint: Microbes are nature’s tiny cleanup helpers!',
  },
  {
    id: 'ev-quiz',
    topic: 'EV Street',
    topicIcon: '🔋',
    question: 'In EV Street, what acts like the smart brain of an EV battery?',
    options: [
      {
        id: 'a',
        icon: '🧠',
        label: 'A Battery Management System (BMS)',
        isCorrect: true,
      },
      {
        id: 'b',
        icon: '⛽',
        label: 'A petrol fuel tank',
        isCorrect: false,
      },
      {
        id: 'c',
        icon: '☁️',
        label: 'A fluffy cloud blower',
        isCorrect: false,
      },
    ],
    explanation:
      'Great job! A Battery Management System (BMS) keeps every battery cell balanced and safe.',
    hint: 'Hint: Look for the smart brain protecting the battery!',
  },
  {
    id: 'soil-quiz',
    topic: 'Bio-Waste & Soil',
    topicIcon: '🪱',
    question: 'How do earthworms and fruit peels help our garden soil?',
    options: [
      {
        id: 'a',
        icon: '🧱',
        label: 'They turn garden soil into hard bricks',
        isCorrect: false,
      },
      {
        id: 'b',
        icon: '🌿',
        label: 'They loosen soil and feed growing plants',
        isCorrect: true,
      },
      {
        id: 'c',
        icon: '🌙',
        label: 'They hide sunlight from every tree',
        isCorrect: false,
      },
    ],
    explanation:
      'Yes! Earthworms keep soil airy and healthy, and fruit scraps bio-recycle into plant food.',
    hint: 'Hint: Think about what helps green plants grow strong!',
  },
  {
    id: 'ocean-quiz',
    topic: 'Ocean Rescue',
    topicIcon: '🌊',
    question: 'How can tiny ocean microbes help after an oil spill?',
    options: [
      {
        id: 'a',
        icon: '🫧',
        label: 'They break down spilled oil so seas can recover',
        isCorrect: true,
      },
      {
        id: 'b',
        icon: '🧊',
        label: 'They freeze the whole ocean solid',
        isCorrect: false,
      },
      {
        id: 'c',
        icon: '🖍️',
        label: 'They colour ocean waves bright yellow',
        isCorrect: false,
      },
    ],
    explanation:
      'You got it! Helpful marine microbes clean up spilled oil so ocean life stays safer.',
    hint: 'Hint: Even in the ocean, helpful microbes clean things up!',
  },
];

export const FEATURED_QUIZ = QUIZZES[0];

export const PARENT_PILLARS = [
  {
    id: 'age-fit',
    title: 'Built for Young Explorers (Ages 3–8)',
    description:
      'Bright visuals, relatable animated guides like Riya, Dr. Root, Tom, and Roger, and simple storytelling make big planet concepts approachable for early learners.',
    accent: 'emerald',
  },
  {
    id: 'positive-science',
    title: 'Hopeful, Science-Backed — Zero Doom',
    description:
      'CliDemy avoids fear-based messaging. Every episode highlights real, positive solutions—solar energy, clean mobility, and helpful microbes.',
    accent: 'amber',
  },
  {
    id: 'short-format',
    title: 'Mindful, Bite-Sized Screen Time',
    description:
      'Lessons stay short and engaging—from 60-second Shorts to concise 2–3 minute realm episodes—designed to spark curiosity without overload.',
    accent: 'sky',
  },
  {
    id: 'co-learn',
    title: 'Reinforce Curiosity Outside Class',
    description:
      'CliDemy encourages parents to learn alongside their children—spot rooftop solar panels, earthworms, or compost scraps together in everyday life.',
    accent: 'coral',
  },
];

export const PARENT_FAQS = [
  {
    question: 'Who is CliDemy designed for?',
    answer:
      'For this early-learner experience, content is tailored for young children aged 3–8, with story-led visual episodes that parents and teachers can easily enjoy together with kids.',
  },
  {
    question: 'Is the climate content scary or overwhelming for young kids?',
    answer:
      'No. CliDemy explicitly follows a "no doom-mongering" approach—focusing on curiosity, nature’s helpers, and uplifting clean-technology solutions.',
  },
  {
    question: 'Where can we watch all episodes and Shorts?',
    answer:
      'All featured Biome Realms (Microbes Forest, Solar City, EV Street) and Shorts Universe clips can be played directly on this page or on the official CliDemy YouTube channel (@CliDemy).',
  },
  {
    question: 'Where can families learn more about CliDemy’s mission?',
    answer:
      'Visit the official CliDemy Story page (clidemy.com/story/) or follow @CliDemy on YouTube to explore our climate education mission.',
  },
];

export const OFFICIAL_LINKS = {
  youtubeChannel: 'https://www.youtube.com/@CliDemy',
  storyPage: 'https://clidemy.com/story/',
  linkedin: 'https://www.linkedin.com/company/clidemy/',
  twitter: 'https://twitter.com/clidemy',
};
