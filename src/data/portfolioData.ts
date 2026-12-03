export interface DayProgram {
  day: string;
  dayShort: string;
  title: string;
  time: string;
  description: string;
  colorName: string;
  colorHex: string;
  textColor: string;
  image: string;
  alt: string;
}

export interface ClubItem {
  id: string;
  initial: string;
  title: string;
  schedule: string;
  description: string;
  accent: string;
  bg: string;
}

export interface MoodboardTile {
  id: string;
  type: "image" | "quote" | "text" | "pattern";
  title?: string;
  subtitle?: string;
  text?: string;
  image?: string;
  alt?: string;
  bg?: string;
  color?: string;
  className?: string;
}

export interface ProductItem {
  id: string;
  title: string;
  price: number;
  priceFormatted: string;
  tagline: string;
  details: string;
  category: string;
  image: string;
  alt: string;
  bg: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  readTime: string;
  author: string;
  category: string;
  date: string;
  excerpt: string;
}

export interface MembershipTier {
  id: string;
  tier: string;
  price: string;
  cadence: string;
  badge?: string;
  description: string;
  perks: string[];
  cta: string;
  bg: string;
  textColor: string;
  accentColor: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const weeklyProgramme: DayProgram[] = [
  {
    day: "Monday",
    dayShort: "MON",
    title: "Slow-start pilates",
    time: "8:00 — 9:15",
    description: "Reformer flow, then warm chamomile & toasted tea cake on the terrace.",
    colorName: "Peony",
    colorHex: "#a10728",
    textColor: "#fcf8f3",
    image: "https://images.unsplash.com/photo-1747238415033-b74eec07eb59?auto=format&fit=crop&w=600&q=80",
    alt: "A woman stretching on a reformer in a white studio lined with arched mirrors",
  },
  {
    day: "Tuesday",
    dayShort: "TUE",
    title: "Desk & dumplings",
    time: "10:00 — 18:00",
    description: "Quiet, sunlight-drenched co-working with steaming broth & dim sum cart at noon.",
    colorName: "Oxblood",
    colorHex: "#720808",
    textColor: "#fcf8f3",
    image: "https://images.unsplash.com/photo-1507206130118-b5907f817163?auto=format&fit=crop&w=600&q=80",
    alt: "A woman working at a laptop at a white table in a calm, sunlit room",
  },
  {
    day: "Wednesday",
    dayShort: "WED",
    title: "Reading in bed",
    time: "20:00 — 22:00",
    description: "Low velvet lighting, silk pillows, and quiet reading hours. Pajamas encouraged.",
    colorName: "Blush",
    colorHex: "#fec6d3",
    textColor: "#720808",
    image: "https://images.unsplash.com/photo-1548191194-b3d4f051fd7d?auto=format&fit=crop&w=600&q=80",
    alt: "A woman in a striped jumper reading in bed under a white blanket",
  },
  {
    day: "Thursday",
    dayShort: "THU",
    title: "Supper club",
    time: "19:30 — 22:30",
    description: "An intimate twenty-seat candlelit table with rotating guest cooks. No phones.",
    colorName: "Rose",
    colorHex: "#f6e6e5",
    textColor: "#720808",
    image: "https://images.unsplash.com/photo-1688437307687-fe226bddfab1?auto=format&fit=crop&w=600&q=80",
    alt: "A supper table set with tall candles, dried flowers, grapefruit and glasses",
  },
  {
    day: "Friday",
    dayShort: "FRI",
    title: "Late swim",
    time: "18:00 — 20:00",
    description: "Heated lido laps under open twilight skies followed by cold botanical spritzes.",
    colorName: "Baby Blue",
    colorHex: "#bad4ed",
    textColor: "#720808",
    image: "https://images.unsplash.com/photo-1660325120305-b6a1e515dd41?auto=format&fit=crop&w=600&q=80",
    alt: "A swimmer gliding underwater through a turquoise pool",
  },
  {
    day: "Saturday",
    dayShort: "SAT",
    title: "Market run",
    time: "9:00 — 12:00",
    description: "Cut peonies, crisp heirloom peaches, and sourdough cinnamon buns fresh from the hearth.",
    colorName: "Powder",
    colorHex: "#dae9f7",
    textColor: "#720808",
    image: "https://images.unsplash.com/photo-1560453497-fdcb351a0c55?auto=format&fit=crop&w=600&q=80",
    alt: "A woman holding a bouquet of pink and white flowers at a market stall",
  },
  {
    day: "Sunday",
    dayShort: "SUN",
    title: "Do nothing day",
    time: "11:00 — all day",
    description: "Unfiltered morning papers, slow french-press coffee, and gentle restorative naps.",
    colorName: "Linen",
    colorHex: "#efe4d8",
    textColor: "#720808",
    image: "https://images.unsplash.com/photo-1675125530909-15213f01a9e1?auto=format&fit=crop&w=600&q=80",
    alt: "A breakfast tray with two coffees and croissants on rumpled white sheets",
  },
];

export const clubs: ClubItem[] = [
  {
    id: "morning",
    initial: "M",
    title: "Morning Club",
    schedule: "Daily · 7:30 — 10:00",
    description: "Filtered origin coffee, quiet papers and soft dawn light before the city stirs.",
    accent: "#a10728",
    bg: "#fcf8f3",
  },
  {
    id: "supper",
    initial: "S",
    title: "Supper Club",
    schedule: "Thursdays · 19:30",
    description: "A communal twenty-seat table, guest cooks, and conversations that never ask what you do.",
    accent: "#720808",
    bg: "#fec6d3",
  },
  {
    id: "reading",
    initial: "R",
    title: "Reading Room",
    schedule: "Daily · 12:00 — 23:00",
    description: "Two thousand well-thumbed books, sink-in armchairs, soft acoustics, and zero notifications.",
    accent: "#a10728",
    bg: "#bad4ed",
  },
  {
    id: "office",
    initial: "O",
    title: "Office Hours",
    schedule: "Weekdays · 9:00 — 18:00",
    description: "Sunlit oak desks, whisper-quiet phone booths, fast Wi-Fi and sourdough toast. Laptops close at six.",
    accent: "#720808",
    bg: "#f6e6e5",
  },
];

export const moodboardTiles: MoodboardTile[] = [
  {
    id: "mb-1",
    type: "image",
    image: "https://images.unsplash.com/photo-1762088520544-81f5dc968e26?auto=format&fit=crop&w=500&q=80",
    alt: "Pale blue vintage saloon grille",
  },
  {
    id: "mb-2",
    type: "quote",
    title: "A SLOW MORNING",
    text: "is a perfectly serious strategy.",
    bg: "#fec6d3",
    color: "#720808",
  },
  {
    id: "mb-3",
    type: "image",
    image: "https://images.unsplash.com/photo-1779153456432-c8824e5f53bd?auto=format&fit=crop&w=400&q=80",
    alt: "Red heels and pink shift dress",
  },
  {
    id: "mb-4",
    type: "pattern",
    title: "L'art de vivre",
    bg: "#bad4ed",
    color: "#720808",
  },
  {
    id: "mb-5",
    type: "image",
    image: "https://images.unsplash.com/photo-1589378938275-947b7adf8665?auto=format&fit=crop&w=400&q=80",
    alt: "Red cocktail in coupe glass on pink tabletop",
  },
  {
    id: "mb-6",
    type: "text",
    title: "OOO",
    subtitle: "Out of Office forever",
    bg: "#720808",
    color: "#fcf8f3",
  },
  {
    id: "mb-7",
    type: "image",
    image: "https://images.unsplash.com/photo-1579752515149-489d8d711342?auto=format&fit=crop&w=400&q=80",
    alt: "Glossy red lips",
  },
  {
    id: "mb-8",
    type: "image",
    image: "https://images.unsplash.com/photo-1617475205095-a3e4b5c9890e?auto=format&fit=crop&w=400&q=80",
    alt: "Woman laughing in vintage armchair",
  },
  {
    id: "mb-9",
    type: "image",
    image: "https://images.unsplash.com/photo-1617118601021-4992c028fe5d?auto=format&fit=crop&w=400&q=80",
    alt: "Pink gift box with red ribbon",
  },
  {
    id: "mb-10",
    type: "quote",
    title: "DO LESS",
    text: "beautifully, together.",
    bg: "#a10728",
    color: "#fcf8f3",
  },
  {
    id: "mb-11",
    type: "image",
    image: "https://images.unsplash.com/photo-1580740132087-761c25cacbf6?auto=format&fit=crop&w=400&q=80",
    alt: "Tight bouquet of red roses",
  },
  {
    id: "mb-12",
    type: "text",
    title: "NO HURRY",
    subtitle: "London W11",
    bg: "#f6e6e5",
    color: "#a10728",
  },
];

export const products: ProductItem[] = [
  {
    id: "silk-set",
    title: "Sunday silk set",
    price: 120,
    priceFormatted: "£120",
    tagline: "Washed mulberry silk in tea-rose",
    details: "Tailored enough for answering the front door, loose enough for sinking back into bed until midday. Sizes S — XL.",
    category: "Lounge",
    image: "https://images.unsplash.com/photo-1768696082668-411638a55476?auto=format&fit=crop&w=600&q=80",
    alt: "A pink pyjama set with white piping on a hanger",
    bg: "#bad4ed",
  },
  {
    id: "candle",
    title: "Slow hour candle",
    price: 38,
    priceFormatted: "£38",
    tagline: "Fig leaf, linen and wild beeswax",
    details: "Hand-poured in the house kitchen. Burns cleanly for sixty slow, fragrant evenings of quiet reverie.",
    category: "Apothecary",
    image: "https://images.unsplash.com/photo-1611497402455-9848faa74cfc?auto=format&fit=crop&w=600&q=80",
    alt: "A lit candle in a glass beside pastel macarons on a windowsill",
    bg: "#fec6d3",
  },
  {
    id: "planner",
    title: "Do-less planner",
    price: 24,
    priceFormatted: "£24",
    tagline: "Cloth-bound in oxblood with gold foil",
    details: "Undated, cream heavyweight paper. Space for three intentions per day and plenty of room for daydreaming.",
    category: "Paper",
    image: "https://images.unsplash.com/photo-1590708024614-4edd2104a840?auto=format&fit=crop&w=600&q=80",
    alt: "A pink notebook and a gold pen among peonies on a white desk",
    bg: "#f6e6e5",
  },
  {
    id: "soak",
    title: "Petal soak",
    price: 28,
    priceFormatted: "£28",
    tagline: "English garden rose salts & Epsom minerals",
    details: "400g jar of mineral-rich bath crystals with cold-pressed camellia oil and dried rose petals. Phone goes outside.",
    category: "Rituals",
    image: "https://images.unsplash.com/photo-1785365801490-6ffde36bd1fe?auto=format&fit=crop&w=600&q=80",
    alt: "A bathtub of pink water scattered with dried flowers",
    bg: "#720808",
  },
];

export const articles: ArticleItem[] = [
  {
    id: "art-1",
    title: "The gentle calendar: twelve months of doing less",
    readTime: "6 min read",
    author: "Margot Ellery",
    category: "Essays",
    date: "November 2026",
    excerpt: "Why the modern obsession with quarter-by-quarter hustle drains our best creative instincts, and what happens when we sync to seasonal rhythms.",
  },
  {
    id: "art-2",
    title: "On the lost art of the two-hour afternoon bath",
    readTime: "4 min read",
    author: "Dr. Clara Vance",
    category: "Rituals",
    date: "October 2026",
    excerpt: "A physiological defense of water, heat, magnesium salts, and closed wooden doors while the rest of London is rushing through email queues.",
  },
  {
    id: "art-3",
    title: "Why the most ambitious women sleep eight hours",
    readTime: "8 min read",
    author: "The softlife table",
    category: "Conversations",
    date: "September 2026",
    excerpt: "Four founders, an architect, and an essayist discuss exhaustion as a status symbol and the quiet power of radical rest.",
  },
];

export const membershipTiers: MembershipTier[] = [
  {
    id: "day-pass",
    tier: "Day pass",
    price: "£25",
    cadence: "per visit",
    description: "For spontaneous quiet days, focused sprints, or a restorative afternoon escape.",
    perks: [
      "Access to sunlit shared desks & reading room",
      "Morning pilates class included (subject to booking)",
      "Continuous filtered coffee, herbal infusions & pastries",
      "Wi-Fi and private quiet phone booths",
    ],
    cta: "Book a day",
    bg: "#fcf8f3",
    textColor: "#720808",
    accentColor: "#a10728",
  },
  {
    id: "member",
    tier: "Member",
    price: "£85",
    cadence: "per month",
    badge: "Most Cherished",
    description: "The full house rhythm. A second home in London for your mornings, afternoons, and quiet evenings.",
    perks: [
      "Unlimited access to the house 7 days a week",
      "Full access to all 4 clubs (Morning, Supper, Reading, Office)",
      "Bring a guest twice per calendar month",
      "10% house courtesy on The Soft Edit shop",
      "Invitations to seasonal garden parties & retreats",
    ],
    cta: "Become a member",
    bg: "#fec6d3",
    textColor: "#720808",
    accentColor: "#a10728",
  },
  {
    id: "founding-circle",
    tier: "Founding circle",
    price: "£180",
    cadence: "per month",
    badge: "Limited to 50",
    description: "For patrons and pioneers shaping the cultural fabric and long-term future of our house.",
    perks: [
      "All Member benefits with priority booking everywhere",
      "Permanent named armchair in the Reading Room",
      "A complimentary weekend house escape each season",
      "Host a private dinner table for up to twenty guests",
      "Direct council with founder Margot Ellery",
    ],
    cta: "Apply for Circle",
    bg: "#720808",
    textColor: "#fcf8f3",
    accentColor: "#fec6d3",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "Who is softlife for?",
    answer: "softlife was created as an intentional sanctuary for ambitious women and non-binary people who want to accomplish meaningful, beautiful work without sacrificing physical health, peace of mind, or joyful leisure.",
  },
  {
    id: "faq-2",
    question: "Can I bring guests or clients?",
    answer: "Yes! Full Members can bring one guest to the reading room, garden terrace, and daytime cafes twice every month. Guests are also warmly welcomed to Thursday Supper Clubs when reserved in advance.",
  },
  {
    id: "faq-3",
    question: "Is there a minimum term or cancellation fee?",
    answer: "No joining fee, and no minimum term. You can cancel your membership at any time with 30 days notice. You can also freeze your membership for up to three months a year with zero penalty.",
  },
  {
    id: "faq-4",
    question: "What are the rules regarding screens and laptops?",
    answer: "Work is welcome in the Office wing during normal daylight hours. However, laptops close promptly at 18:00, and our Reading Room, supper salons, and secret garden remain completely screen-free zones at all hours.",
  },
  {
    id: "faq-5",
    question: "Where is the house located and what are the opening hours?",
    answer: "We are at 14 Linden Row, Notting Hill, London W11 2QP. We are open Monday through Friday from 7:30 to 23:00, and Saturday through Sunday from 9:00 to 23:00.",
  },
  {
    id: "faq-6",
    question: "How do I schedule a walk-through or apply?",
    answer: "Simply fill out the visit form below or email us at hello@softlife.example. A member of our welcoming team will reply personally within 24 hours to schedule tea and a guided stroll through the rooms.",
  },
];

export type BlogTypeCategory =
  | "Essays"
  | "Rituals"
  | "Body"
  | "Evenings"
  | "Conversations"
  | "Reading";

export interface BlogPost {
  id: string;
  title: string;
  boldWord: string;
  blogType: BlogTypeCategory;
  readTime: string;
  author: string;
  date: string;
  image: string;
  alt: string;
  surfaceBg: string;
  excerpt: string;
  pullQuote: string;
  body: string[];
}

export interface VideoStory {
  id: string;
  title: string;
  boldWord: string;
  category: "Morning Club" | "Movement" | "Supper Club" | "Reading Room";
  duration: string;
  date: string;
  director: string;
  videoUrl: string;
  poster: string;
  surfaceBg: string;
  description: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "two-hour-lunch",
    title: "The case for the",
    boldWord: "two-hour lunch",
    blogType: "Rituals",
    readTime: "4 min read",
    author: "Margot Ellery",
    date: "November 2026",
    image:
      "https://images.unsplash.com/photo-1693219672898-4b5c40e404c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bG9uZyUyMGx1bmNoJTIwd2luZSUyMGdsYXNzZXMlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxMjEwNTgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=80",
    alt: "Two wine glasses casting long afternoon shadows across a sunlit dining table",
    surfaceBg: "#f6e6e5",
    excerpt:
      "Why we made the dining table the biggest piece of furniture in the house, and what happens when nobody rushes back to their desk.",
    pullQuote:
      "Most good decisions at softlife are made after the plates are cleared and someone orders a pot of mint tea.",
    body: [
      "When we first leased 14 Linden Row, the architects suggested partitioning the ground floor into neat two-person booths for quick laptop lunches. Instead, we commissioned a four-metre oak refectory table that practically dares you to rush.",
      "Across a calendar year, we noticed a curious pattern: the founders and writers who defended a quiet ninety-minute lunch didn't fall behind on deadlines. They came back to the afternoon with clearer judgment and half the anxiety.",
      "Phones stay inside coat pockets. There is always warm sourdough, salted cultured butter, a seasonal broth or tart, and a bowl of chilled pears on the table by half past twelve.",
    ],
  },
  {
    id: "moving-without-measuring",
    title: "Moving without",
    boldWord: "measuring",
    blogType: "Body",
    readTime: "3 min read",
    author: "Lola Vance",
    date: "November 2026",
    image:
      "https://images.unsplash.com/photo-1747239202356-764770773c9a?auto=format&fit=crop&w=900&q=80",
    alt: "A woman performing a reformer stretch in a warm sunlit studio with arched mirrors",
    surfaceBg: "#dae9f7",
    excerpt:
      "Our morning coach on why we took the clocks off the studio walls and what happens to your form when you stop counting calories.",
    pullQuote:
      "Strength looks entirely different when it is built out of curiosity rather than penance.",
    body: [
      "Every reformer studio I ever taught in had a digital timer glowing crimson above the mirrors. People spent forty-five minutes watching the seconds crawl rather than noticing how their shoulders finally dropped away from their ears.",
      "At softlife, the morning room has no clocks, no leaderboards, and no calorie tallies. You move while morning light shifts across the floorboards, then step outside onto the terrace while the pastries are still warm.",
      "When movement stops feeling like an audit, consistency stops requiring willpower.",
    ],
  },
  {
    id: "thursday-nights-after-ten",
    title: "Thursday nights,",
    boldWord: "after ten",
    blogType: "Evenings",
    readTime: "5 min read",
    author: "Clara Moss",
    date: "October 2026",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80",
    alt: "Friends raising glasses of red wine together around an evening supper table",
    surfaceBg: "#fec6d3",
    excerpt:
      "Dispatches from supper club: the unexpected collaborations, the salt-crust sea bass, and the regulars who forget they were strangers at seven.",
    pullQuote:
      "Nobody here introduces themselves with a job title; by dessert, everyone knows what the person opposite them cares about most.",
    body: [
      "Every Thursday at half past seven, twenty seats fill around the dining room candles. Half of the table knows nobody when they sit down; by nine o'clock, decanters are being passed across linen without hesitation.",
      "Our guest cooks design menus meant to linger over: whole roasted sea bass, charred leeks with hazelnut oil, and bitter-orange tart served long after ten.",
      "The only house rule after sundown is simple: laptops are packed away, and nobody talks about quarterly targets.",
    ],
  },
  {
    id: "the-gentle-calendar",
    title: "Twelve months of",
    boldWord: "doing less",
    blogType: "Essays",
    readTime: "6 min read",
    author: "Margot Ellery",
    date: "October 2026",
    image:
      "https://images.unsplash.com/photo-1642543492530-872bdd96321e?auto=format&fit=crop&w=900&q=80",
    alt: "A hand resting by an open white envelope on a wooden table",
    surfaceBg: "#efe4d8",
    excerpt:
      "Why the obsession with quarter-by-quarter hustle drains our best creative instincts, and how we sync work to seasonal rhythms.",
    pullQuote:
      "Ambition doesn't require permanent urgency; it asks for deep seasons of focus paired with honest intervals of quiet.",
    body: [
      "For three winters in a row, I watched bright women burn through December as though January first were an exam they might fail. Every quiet gap in their week had been paved over with back-to-back calls.",
      "When we mapped the house calendar at softlife, we started leaving whole weeks light on programming in August and late November. The surprise wasn't how much rest people took—it was how much braver their next projects became.",
      "To build things that last, you need room around your thoughts before they hit the page.",
    ],
  },
  {
    id: "twelve-books-slow-sunday",
    title: "Twelve books for a",
    boldWord: "slow Sunday",
    blogType: "Reading",
    readTime: "8 min read",
    author: "The Reading Room",
    date: "September 2026",
    image:
      "https://images.unsplash.com/photo-1615976909545-a2d402c7dac3?auto=format&fit=crop&w=900&q=80",
    alt: "A stack of pink and red books on a white table",
    surfaceBg: "#bad4ed",
    excerpt:
      "The members' shortlist, from a sun-drenched Mediterranean mystery to the essay collection everyone underlined twice.",
    pullQuote:
      "Two thousand paperbacks, zero Wi-Fi passwords in sight, and armchairs that make three hours vanish quietly.",
    body: [
      "Upstairs past the staircase runner sits our quietest room. Members leave pencil notes inside paper bookmarks tucked at the back of each edition for the next reader who picks it up.",
      "This autumn's most-borrowed shelf spans slim translated novellas, architectural diaries, and cookbooks meant to be read in the bath rather than followed strictly at the stove.",
      "Leave your phone in the downstairs coatroom, pick a corner armchair by the bay window, and let the afternoon unfold at page speed.",
    ],
  },
  {
    id: "eight-hours-of-sleep",
    title: "Why ambitious women",
    boldWord: "sleep eight hours",
    blogType: "Conversations",
    readTime: "7 min read",
    author: "The Softlife Table",
    date: "September 2026",
    image:
      "https://images.unsplash.com/photo-1548191194-b3d4f051fd7d?auto=format&fit=crop&w=900&q=80",
    alt: "A woman in a striped jumper reading in bed under a white blanket",
    surfaceBg: "#f6e6e5",
    excerpt:
      "Four founders, an architect, and an essayist discuss exhaustion as an outdated status symbol and the quiet power of radical rest.",
    pullQuote:
      "Bragging about four hours of sleep used to signal importance; now it just sounds like someone hasn't figured out their boundaries.",
    body: [
      "Around the library fire last month, six members traded notes on how their careers shifted the moment they stopped treating fatigue as proof of dedication.",
      "From closing studio doors at six sharp to setting weeklong auto-responders twice a year, the consensus was clear: well-rested leaders make kinder, sharper decisions.",
      "Softness is not the opposite of ambition—it is the infrastructure that keeps it alive.",
    ],
  },
];

export const videoStories: VideoStory[] = [
  {
    id: "vid-morning-light",
    title: "Morning coffee at",
    boldWord: "Linden Row",
    category: "Morning Club",
    duration: "01:42",
    date: "November 2026",
    director: "Shot on 16mm · Lola Vance",
    videoUrl: "https://assets.mixkit.co/videos/41865/41865-720.mp4",
    poster:
      "https://images.unsplash.com/photo-1675125530909-15213f01a9e1?auto=format&fit=crop&w=900&q=80",
    surfaceBg: "#fec6d3",
    description:
      "7:30 AM inside the kitchen conservatory: warm filter pour-overs, folded morning papers, and quiet sunlight before London wakes.",
  },
  {
    id: "vid-studio-flow",
    title: "Slow-start",
    boldWord: "studio flow",
    category: "Movement",
    duration: "02:15",
    date: "November 2026",
    director: "House Film · Studio Two",
    videoUrl: "https://assets.mixkit.co/videos/4420/4420-720.mp4",
    poster:
      "https://images.unsplash.com/photo-1747239202356-764770773c9a?auto=format&fit=crop&w=900&q=80",
    surfaceBg: "#bad4ed",
    description:
      "Unmeasured breath and reformer pacing in our arched upstairs studio—proof that morning movement can feel calm rather than punishing.",
  },
  {
    id: "vid-thursday-supper",
    title: "Thursday table by",
    boldWord: "candlelight",
    category: "Supper Club",
    duration: "02:48",
    date: "October 2026",
    director: "Clara Moss & Guest Cooks",
    videoUrl: "https://assets.mixkit.co/videos/45727/45727-720.mp4",
    poster:
      "https://images.unsplash.com/photo-1688437307687-fe226bddfab1?auto=format&fit=crop&w=900&q=80",
    surfaceBg: "#f6e6e5",
    description:
      "Twenty seats, tall beeswax tapers, seasonal courses, and long table conversation running comfortably past ten o'clock.",
  },
  {
    id: "vid-reading-room",
    title: "Silent hours in the",
    boldWord: "Reading Room",
    category: "Reading Room",
    duration: "01:58",
    date: "October 2026",
    director: "Archive Reel · Second Floor",
    videoUrl: "https://assets.mixkit.co/videos/4948/4948-720.mp4",
    poster:
      "https://images.unsplash.com/photo-1615976909545-a2d402c7dac3?auto=format&fit=crop&w=900&q=80",
    surfaceBg: "#dae9f7",
    description:
      "Turning linen pages under wool throws with zero laptops, zero notifications, and rain drumming lightly against the bay glass.",
  },
  {
    id: "vid-espresso-ritual",
    title: "The afternoon",
    boldWord: "espresso ritual",
    category: "Morning Club",
    duration: "01:24",
    date: "September 2026",
    director: "House Kitchen · Barista Notes",
    videoUrl: "https://assets.mixkit.co/videos/41859/41859-720.mp4",
    poster:
      "https://images.unsplash.com/photo-1693219672898-4b5c40e404c7?auto=format&fit=crop&w=900&q=80",
    surfaceBg: "#efe4d8",
    description:
      "Pulling single-origin shots in the pantry before members close their laptops promptly at six and move toward the salon.",
  },
  {
    id: "vid-late-table",
    title: "Last pour of",
    boldWord: "autumn supper",
    category: "Supper Club",
    duration: "02:09",
    date: "September 2026",
    director: "House Film · Dining Room",
    videoUrl: "https://assets.mixkit.co/videos/45977/45977-720.mp4",
    poster:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=900&q=80",
    surfaceBg: "#fec6d3",
    description:
      "Laughter, clinking glasses, and warm kitchen light as the last course settles and regulars swap favourite weekend books.",
  },
];
