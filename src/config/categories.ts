export interface Subcategory {
  name: string;
  slug: string;
  description: string;
  icon?: string;
  status: "available" | "coming-soon";
}

export interface CurriculumPoint {
  title: string;
  description: string;
  icon: string;
}

export interface UpcomingPack {
  title: string;
  description: string;
  ageRange: string;
  pageCount: number;
  skills: string[];
}

export interface CategoryConfig {
  slug: string;
  url: string;
  name: string;
  shortDescription: string;
  description: string;
  tagline: string;
  featuredImage: string;
  illustration?: string;
  seoTitle: string;
  metaDescription: string;
  icon: string;
  accentColor: string;
  borderColor: string;
  subcategories: Subcategory[];
  curriculumFocus: CurriculumPoint[];
  upcomingPacks?: UpcomingPack[];
  faqs: { question: string; answer: string }[];
}

export const CATEGORIES: Record<string, CategoryConfig> = {
  "animal-printables": {
    slug: "animal-printables",
    url: "/animal-printables/",
    name: "Animal Printables",
    shortDescription: "Delightful farm, dinosaur & creature activities for early learners.",
    description: "Explore free printable animal worksheets and activities for young children. From farm animals and prehistoric dinosaurs to gentle ocean creatures, our ink-friendly printables help toddlers, preschoolers, and kindergarteners develop early vocabulary, visual discrimination, and hand-eye coordination.",
    tagline: "Explore horses, cows, dinosaurs & wildlife through hands-on learning.",
    featuredImage: "/images/ui/cat-animals.svg",
    illustration: "/images/ui/cat-animals.svg",
    seoTitle: "Free Animal Printables & Worksheets for Kids | Wondoodle",
    metaDescription: "Download free animal printables for preschool, kindergarten, and homeschool. Includes farm animal matching, dinosaur counting, ocean life, and coloring pages.",
    icon: "farm",
    accentColor: "#ECFDF5",
    borderColor: "#A7F3D0",
    subcategories: [
      {
        name: "Farm Animal Worksheets",
        slug: "farm-animal-worksheets",
        description: "Shadow matching, mother & baby animal pairs, habitats, and word tracing.",
        icon: "farm",
        status: "available",
      },
      {
        name: "Dinosaur Worksheets",
        slug: "dinosaur-worksheets",
        description: "Prehistoric counting, ten-frame math, number tracing, and fossil hunts.",
        icon: "dinosaur",
        status: "available",
      },
      {
        name: "Ocean Animal Worksheets",
        slug: "ocean-animal-worksheets",
        description: "Under-the-sea counting, sea turtle mazes, and marine habitat matching.",
        icon: "palette",
        status: "coming-soon",
      },
      {
        name: "Animal Coloring Pages",
        slug: "animal-coloring-pages",
        description: "Bold-line ink-friendly animal coloring sheets designed for toddlers & preschoolers.",
        icon: "palette",
        status: "coming-soon",
      },
      {
        name: "Animal Matching Activities",
        slug: "animal-matching-activities",
        description: "Visual discrimination matching games, silhouette identification, and memory cards.",
        icon: "puzzle",
        status: "available",
      },
    ],
    curriculumFocus: [
      {
        title: "Visual Discrimination",
        description: "Comparing ears, horns, tails, and silhouette contours strengthens foundational reading readiness.",
        icon: "eye",
      },
      {
        title: "Animal Vocabulary & Speech",
        description: "Identifying animal names, sounds, and offspring expands expressive language in early childhood.",
        icon: "pencil",
      },
      {
        title: "Habitat & Nature Awareness",
        description: "Connecting animals with where they sleep and what they eat builds early ecological understanding.",
        icon: "leaf",
      },
      {
        title: "Fine Motor Control",
        description: "Connecting matching pairs with steady crayon lines trains hand muscles and bilateral paper grip.",
        icon: "scissors",
      },
    ],
    upcomingPacks: [
      {
        title: "Ocean Creatures Count & Match",
        description: "Whales, dolphins, clownfish, and sea turtles with one-to-one counting paths.",
        ageRange: "Ages 3–5",
        pageCount: 4,
        skills: ["Counting 1–5", "Visual Discrimination", "Marine Vocabulary"],
      },
      {
        title: "Big Book of Animal Coloring Outlines",
        description: "Large, bold black-line outlines designed for chubby crayons and toddler artists.",
        ageRange: "Ages 2–4",
        pageCount: 6,
        skills: ["Crayon Grip", "Color Identification", "Spatial Control"],
      },
    ],
    faqs: [
      {
        question: "What age groups are these animal worksheets best suited for?",
        answer: "Our animal printables are carefully designed for children ages 2 to 6, with varying difficulty levels spanning toddler sensory matching, preschool line tracing, and kindergarten early counting.",
      },
      {
        question: "Are all animal printables 100% free to download?",
        answer: "Yes! Every printable pack on Wondoodle is free to download as a high-resolution, instant PDF without registration or email paywalls.",
      },
      {
        question: "Can classroom teachers and homeschoolers print multiple copies?",
        answer: "Absolutely. All Wondoodle materials are licensed for personal home use and single-classroom educational distribution.",
      },
    ],
  },

  "fine-motor-activities": {
    slug: "fine-motor-activities",
    url: "/fine-motor-activities/",
    name: "Fine Motor Activities",
    shortDescription: "Scissor skills, cutting strips & pre-writing coordination sheets.",
    description: "Build scissor confidence, finger dexterity, and pencil grip with developmentally sequenced fine motor worksheets. Our clean cutting strips, wavy paths, zigzag trails, and cut-and-paste crafts follow pediatric occupational therapy best practices to help young children gain independent hand control.",
    tagline: "Scissor confidence, steady lines & hands-on coordination.",
    featuredImage: "/images/ui/cat-fine-motor.png",
    illustration: "/images/ui/cat-fine-motor.png",
    seoTitle: "Free Fine Motor Activities & Cutting Practice Worksheets | Wondoodle",
    metaDescription: "Download free fine motor worksheets for preschool and kindergarten. Build scissor skills, pencil grip, line tracing, and cut-and-paste coordination.",
    icon: "scissors",
    accentColor: "#FCE6E8",
    borderColor: "#FECDD3",
    subcategories: [
      {
        name: "Cutting Practice Worksheets",
        slug: "cutting-practice-worksheets",
        description: "Progressive cutting strips from short snips to straight, wavy, and zigzag paths.",
        icon: "scissors",
        status: "available",
      },
      {
        name: "Scissor Skills",
        slug: "scissor-skills",
        description: "Essential cutting posture, thumb-up grip positioning, and paper rotation exercises.",
        icon: "scissors",
        status: "available",
      },
      {
        name: "Tracing Worksheets",
        slug: "tracing-worksheets",
        description: "Horizontal, vertical, and curved dotted paths that prepare little hands for handwriting.",
        icon: "pencil",
        status: "coming-soon",
      },
      {
        name: "Pre-Writing Activities",
        slug: "pre-writing-activities",
        description: "Connecting lines, loops, zigzags, and strokes essential for letter formation.",
        icon: "pencil",
        status: "coming-soon",
      },
      {
        name: "Cut and Paste Worksheets",
        slug: "cut-and-paste-worksheets",
        description: "Hands-on projects where children snip shapes and glue them to build pictures.",
        icon: "puzzle",
        status: "available",
      },
    ],
    curriculumFocus: [
      {
        title: "Bilateral Coordination",
        description: "One hand operates the scissors while the other stabilizes, guides, and turns the paper sheet.",
        icon: "scissors",
      },
      {
        title: "Intrinsic Hand Muscle Strength",
        description: "Repetitive open-and-close snipping strengthens the palm arches necessary for comfortable pencil grip.",
        icon: "leaf",
      },
      {
        title: "Visual-Motor Integration",
        description: "Directing the scissor blades or writing tool along dotted lines builds eye-hand tracking precision.",
        icon: "eye",
      },
      {
        title: "Spatial Judgment & Patience",
        description: "Pausing at corners and turning the paper teaches spatial awareness and impulse control.",
        icon: "puzzle",
      },
    ],
    upcomingPacks: [
      {
        title: "Pre-Writing Loops & Waves Tracing Pack",
        description: "Fun water wave and roller coaster dotted paths to build fluid pencil strokes.",
        ageRange: "Ages 3–5",
        pageCount: 4,
        skills: ["Pre-Writing", "Pencil Grip", "Fluid Wrist Movement"],
      },
      {
        title: "Farm & Garden Cut and Paste Collage",
        description: "Children cut out vegetables, fences, and barn animals to build their own farm scene.",
        ageRange: "Ages 3–6",
        pageCount: 4,
        skills: ["Bilateral Cutting", "Glue Precision", "Spatial Composition"],
      },
    ],
    faqs: [
      {
        question: "When should toddlers start using scissors?",
        answer: "Most children are ready to begin supervised snipping between ages 2 and 3 using blunt-tipped plastic or child safety scissors. Starting with narrow paper strips allows instant single-snip success.",
      },
      {
        question: "What paper weight is best for cutting practice?",
        answer: "Standard 20lb copy paper works well, but printing on 65lb light cardstock provides gentle rigidity that prevents paper from bending away from small scissor blades.",
      },
      {
        question: "How do these activities prepare children for writing?",
        answer: "Cutting and tracing develop the radial and ulnar hand separation, index finger stability, and thumb-to-finger opposition needed to hold a writing pencil with ease.",
      },
    ],
  },

  "alphabet-and-numbers": {
    slug: "alphabet-and-numbers",
    url: "/alphabet-and-numbers/",
    name: "Alphabet & Numbers",
    shortDescription: "Early literacy, phonics, counting & number formation printables.",
    description: "Lay strong early literacy and math foundations with playful, screen-free alphabet and number worksheets. Our materials focus on uppercase and lowercase letter tracing, phonics picture cues, one-to-one number correspondence, ten-frame visualization, and correct handwriting stroke order.",
    tagline: "ABC letter adventures, 1-10 counting & number sense.",
    featuredImage: "/images/ui/cat-alphabet.svg",
    illustration: "/images/ui/cat-alphabet.svg",
    seoTitle: "Free Alphabet & Numbers Worksheets for Kids | Wondoodle",
    metaDescription: "Download free alphabet and number worksheets for preschool and kindergarten. Learn ABC letter tracing, 1-10 counting, ten-frames, and number handwriting.",
    icon: "numbers",
    accentColor: "#EFF6FF",
    borderColor: "#BFDBFE",
    subcategories: [
      {
        name: "Alphabet Worksheets",
        slug: "alphabet-worksheets",
        description: "Letter recognition, initial sound coloring, and engaging alphabet discovery.",
        icon: "letters",
        status: "coming-soon",
      },
      {
        name: "Letter Tracing",
        slug: "letter-tracing",
        description: "Dotted letter paths with numbered stroke guides for neat handwriting foundations.",
        icon: "pencil",
        status: "coming-soon",
      },
      {
        name: "Number Tracing",
        slug: "number-tracing",
        description: "Large numeral tracing from 0 through 10 with start-at-the-top reminder dots.",
        icon: "numbers",
        status: "available",
      },
      {
        name: "Counting Worksheets",
        slug: "counting-worksheets",
        description: "One-to-one touch counting, ten-frames, tallying, and early graphing games.",
        icon: "numbers",
        status: "available",
      },
      {
        name: "Number Recognition",
        slug: "number-recognition",
        description: "Number search-and-find, matching quantities to digits, and dot-to-dot puzzles.",
        icon: "puzzle",
        status: "available",
      },
    ],
    curriculumFocus: [
      {
        title: "One-to-One Correspondence",
        description: "Touching each item while speaking the corresponding number prevents rote recitation errors.",
        icon: "numbers",
      },
      {
        title: "Ten-Frame Mental Models",
        description: "Visualizing numbers anchored in rows of 5 and 10 builds intuitive foundations for mental arithmetic.",
        icon: "puzzle",
      },
      {
        title: "Top-to-Bottom Handwriting Strokes",
        description: "Tracing letters and numerals using proper start-dots ensures fluid handwriting speed in grade school.",
        icon: "pencil",
      },
      {
        title: "Phonological Awareness",
        description: "Connecting letter shapes with initial consonant sounds jump-starts pre-reading fluency.",
        icon: "letters",
      },
    ],
    upcomingPacks: [
      {
        title: "A-to-Z Animal Alphabet Letter Tracing",
        description: "26 ink-friendly sheets featuring friendly animal helpers from Alligator to Zebra.",
        ageRange: "Ages 3–6",
        pageCount: 26,
        skills: ["Alphabet Tracing", "Initial Phonics", "Letter Identification"],
      },
      {
        title: "Ten-Frame Kindergarten Math Starter",
        description: "Visual math dots, counting fingers, and number matching from 1 through 20.",
        ageRange: "Ages 4–6",
        pageCount: 5,
        skills: ["Ten-Frames", "Quantity Comparison", "Addition Readiness"],
      },
    ],
    faqs: [
      {
        question: "Should children learn uppercase or lowercase letters first?",
        answer: "Most early learning specialists recommend starting with uppercase letters because their straight lines and clear corners are easier for small hands to form before advancing to curved lowercase letters.",
      },
      {
        question: "How do ten-frames help young learners?",
        answer: "A ten-frame organizes abstract quantities into structured 5-and-10 grids, helping children immediately recognize amounts ('subitizing') rather than counting each dot from one every time.",
      },
    ],
  },

  "preschool-worksheets": {
    slug: "preschool-worksheets",
    url: "/preschool-worksheets/",
    name: "Preschool Worksheets",
    shortDescription: "Matching, sorting, patterns & foundational early learning printables.",
    description: "Support holistic preschool development with clean, ink-friendly worksheets designed around essential early childhood milestones. From shadow matching and size sorting to geometric pattern completion, our activities keep little minds engaged and curious.",
    tagline: "Sorting, matching, patterns & problem solving.",
    featuredImage: "/images/ui/cat-preschool.png",
    illustration: "/images/ui/cat-preschool.png",
    seoTitle: "Free Preschool Worksheets & Early Learning Activities | Wondoodle",
    metaDescription: "Download free preschool learning worksheets. Develop visual discrimination, pattern recognition, matching skills, and shape sorting.",
    icon: "puzzle",
    accentColor: "#FBE99F",
    borderColor: "#FDE047",
    subcategories: [
      {
        name: "Matching Worksheets",
        slug: "matching-worksheets",
        description: "Shadow silhouettes, identical pairs, and concept matching (animals, foods, tools).",
        icon: "puzzle",
        status: "available",
      },
      {
        name: "Sorting Activities",
        slug: "sorting-activities",
        description: "Big vs. small, color sorting, category grouping, and living vs. non-living objects.",
        icon: "puzzle",
        status: "coming-soon",
      },
      {
        name: "Shapes & Patterns",
        slug: "shapes-and-patterns",
        description: "Circle, square, triangle recognition, and AB/AAB pattern sequence puzzles.",
        icon: "palette",
        status: "coming-soon",
      },
      {
        name: "Visual Recognition",
        slug: "visual-recognition",
        description: "Spot-the-difference, 'which one is different?' and visual discrimination sheets.",
        icon: "eye",
        status: "available",
      },
      {
        name: "Early Learning Activities",
        slug: "early-learning-activities",
        description: "Multi-skill themed packs blending tracing, counting, and creative observation.",
        icon: "leaf",
        status: "available",
      },
    ],
    curriculumFocus: [
      {
        title: "Pattern Recognition",
        description: "Recognizing and predicting patterns lays the conceptual foundation for advanced mathematics and reading syntax.",
        icon: "puzzle",
      },
      {
        title: "Comparative Reasoning",
        description: "Comparing sizes (bigger, smaller, tallest) and attributes helps children organize their perception of the world.",
        icon: "eye",
      },
      {
        title: "Geometric Shape Fluency",
        description: "Identifying circles, triangles, and rectangles aids letter formation, as letters are built from standard geometric curves and angles.",
        icon: "palette",
      },
      {
        title: "Attention to Detail",
        description: "Scanning rows of similar items to spot subtle differences sharpens visual acuity and sustained concentration.",
        icon: "eye",
      },
    ],
    upcomingPacks: [
      {
        title: "Preschool Shape Detectives: Circles, Squares & Triangles",
        description: "Find and color real-world geometric objects in everyday bedroom and kitchen scenes.",
        ageRange: "Ages 2–5",
        pageCount: 4,
        skills: ["Shape Recognition", "Categorization", "Coloring Control"],
      },
      {
        title: "Big, Medium, Small Size Sorting Mats",
        description: "Cut and sort adorable teddy bears, buttons, and trees by relative size.",
        ageRange: "Ages 2–4",
        pageCount: 4,
        skills: ["Size Comparison", "Spatial Ordering", "Vocabulary"],
      },
    ],
    faqs: [
      {
        question: "How long should a preschool worksheet session last?",
        answer: "Keep sessions brief and joyful! 10 to 15 minutes of focused hands-on play is ideal for 3- and 4-year-olds. Always follow the child's natural engagement cues.",
      },
      {
        question: "Can I laminate these sheets for dry-erase reuse?",
        answer: "Yes! Putting worksheets into reusable dry-erase pockets or laminating them is a fantastic, budget-friendly classroom strategy that allows children to practice multiple times.",
      },
    ],
  },

  "coloring-and-crafts": {
    slug: "coloring-and-crafts",
    url: "/coloring-and-crafts/",
    name: "Coloring & Crafts",
    shortDescription: "Preschool coloring sheets, paper crafts & cut-and-paste fun.",
    description: "Spark creativity and artistic confidence with screen-free coloring pages and simple paper crafts. Every sheet is created with bold, clean outlines to prevent overwhelm, giving young children the joy of self-expression while practicing hand endurance.",
    tagline: "Bold coloring outlines, simple crafts & hands-on art.",
    featuredImage: "/images/ui/cat-coloring.svg",
    illustration: "/images/ui/cat-coloring.svg",
    seoTitle: "Free Coloring Pages & Easy Printable Crafts for Kids | Wondoodle",
    metaDescription: "Discover free printable coloring sheets and simple cut-and-paste crafts for toddlers, preschoolers, and kindergarten artists. Ink-friendly and fun.",
    icon: "palette",
    accentColor: "#F5F3FF",
    borderColor: "#DDD6FE",
    subcategories: [
      {
        name: "Preschool Coloring Pages",
        slug: "preschool-coloring-pages",
        description: "Extra-thick outlines featuring friendly animals, vehicles, and everyday wonders.",
        icon: "palette",
        status: "coming-soon",
      },
      {
        name: "Printable Crafts",
        slug: "printable-crafts",
        description: "Foldable paper crowns, paper puppets, and interactive standing table crafts.",
        icon: "scissors",
        status: "coming-soon",
      },
      {
        name: "Cut and Paste Crafts",
        slug: "cut-and-paste-crafts",
        description: "Multi-piece character crafts where children assemble heads, bodies, and accessories.",
        icon: "puzzle",
        status: "available",
      },
      {
        name: "Easy Paper Crafts",
        slug: "easy-paper-crafts",
        description: "Simple one-sheet crafts requiring only basic paper, scissors, and a glue stick.",
        icon: "file",
        status: "coming-soon",
      },
    ],
    curriculumFocus: [
      {
        title: "Artistic Self-Expression",
        description: "Choosing colors and filling pages without rigid rules builds aesthetic confidence and emotional calm.",
        icon: "palette",
      },
      {
        title: "Tripod Grasp Maturation",
        description: "Gripping crayons of various sizes promotes the natural transition from palmar grasp to dynamic tripod grasp.",
        icon: "pencil",
      },
      {
        title: "Multi-Step Project Planning",
        description: "Following a sequence (color first, then snip, then glue) teaches sequential thinking and task persistence.",
        icon: "puzzle",
      },
      {
        title: "Tactile Pride & Accomplishment",
        description: "Holding a physical, self-made craft provides tangible pride that digital screens never deliver.",
        icon: "gift",
      },
    ],
    upcomingPacks: [
      {
        title: "Friendly Woodland Animals Coloring Pack",
        description: "Foxes, deer, owls, and hedgehogs with generous spaces for crayons and watercolors.",
        ageRange: "Ages 2–6",
        pageCount: 5,
        skills: ["Coloring", "Animal Anatomy", "Hand Endurance"],
      },
      {
        title: "Paper Plate Animal Masks Printable Templates",
        description: "Printable ears, snouts, and eyes to glue onto standard paper plates for dramatic play.",
        ageRange: "Ages 3–6",
        pageCount: 4,
        skills: ["Dramatic Play", "Assembly Crafting", "Scissors & Glue"],
      },
    ],
    faqs: [
      {
        question: "What coloring tools work best with these sheets?",
        answer: "Large triangular crayons or beeswax block crayons are fantastic for toddlers. For preschoolers, washable broad-tip markers and colored pencils offer great control.",
      },
      {
        question: "Do your crafts require specialty supplies?",
        answer: "No! All Wondoodle crafts are designed to use supplies you already have at home: printer paper, safety scissors, glue sticks, and crayons.",
      },
    ],
  },

  "seasonal-activities": {
    slug: "seasonal-activities",
    url: "/seasonal-activities/",
    name: "Seasonal & Holiday Activities",
    shortDescription: "Festive holiday worksheets, seasonal crafts & classroom packs.",
    description: "Celebrate the joy of changing seasons and beloved holidays with themed learning printables. Our seasonal collections make it easy for parents and teachers to bring holiday cheer into morning routines, math centers, and rainy day homeschool afternoons.",
    tagline: "Celebrate holidays, seasons & festive learning together.",
    featuredImage: "/images/ui/cat-seasonal.svg",
    illustration: "/images/ui/cat-seasonal.svg",
    seoTitle: "Free Seasonal & Holiday Printables for Kids | Wondoodle",
    metaDescription: "Celebrate Christmas, Halloween, Easter, Valentine's Day, and changing seasons with free holiday-themed educational printables and crafts.",
    icon: "gift",
    accentColor: "#FFF7ED",
    borderColor: "#FED7AA",
    subcategories: [
      {
        name: "Christmas Printables",
        slug: "christmas-printables",
        description: "Gingerbread counting, ornament symmetry, snowflake cutting, and Santa letter tracing.",
        icon: "gift",
        status: "coming-soon",
      },
      {
        name: "Halloween Worksheets",
        slug: "halloween-worksheets",
        description: "Friendly pumpkin counting, ghost line tracing, and not-too-spooky shadow matching.",
        icon: "puzzle",
        status: "coming-soon",
      },
      {
        name: "Easter Activities",
        slug: "easter-activities",
        description: "Easter egg pattern tracing, bunny counting paths, and spring flower sorting.",
        icon: "palette",
        status: "coming-soon",
      },
      {
        name: "Valentine's Day Printables",
        slug: "valentines-day-printables",
        description: "Heart symmetry, love-bug counting, and sweet preschool friendship cards to color.",
        icon: "gift",
        status: "coming-soon",
      },
      {
        name: "Spring & Summer Activities",
        slug: "spring-and-summer-activities",
        description: "Butterfly life-cycle tracing, garden counting, and sunshine fine motor cutting strips.",
        icon: "leaf",
        status: "coming-soon",
      },
    ],
    curriculumFocus: [
      {
        title: "Calendar & Temporal Fluency",
        description: "Observing changes in weather, seasons, and holidays anchors children in the cycle of the year.",
        icon: "gift",
      },
      {
        title: "High-Engagement Thematic Play",
        description: "Seasonal excitement naturally boosts motivation for letter tracing and counting practice.",
        icon: "leaf",
      },
      {
        title: "Cultural & Community Traditions",
        description: "Exploring seasonal motifs fosters community connection, empathy, and festive family memories.",
        icon: "family",
      },
      {
        title: "Color Contrast & Nature Science",
        description: "Observing fall leaves, winter snow, and spring buds integrates science inquiry into daily worksheet fun.",
        icon: "eye",
      },
    ],
    upcomingPacks: [
      {
        title: "Spring Garden Counting & Butterfly Tracing",
        description: "Count tulips, trace caterpillar paths, and match garden tool pairs.",
        ageRange: "Ages 3–5",
        pageCount: 4,
        skills: ["Counting 1–10", "Line Tracing", "Nature Observation"],
      },
      {
        title: "Friendly Halloween Trick-or-Treat Math",
        description: "Count candy in jars, match friendly ghost shadows, and snip pumpkin scissor strips.",
        ageRange: "Ages 3–6",
        pageCount: 4,
        skills: ["Counting 1–10", "Shadow Matching", "Scissor Skills"],
      },
    ],
    faqs: [
      {
        question: "When are new seasonal packs released?",
        answer: "We publish seasonal collections approximately 4 to 6 weeks before each holiday so parents and teachers have plenty of time to plan lessons and prepare centers.",
      },
      {
        question: "Are holiday activities non-religious and classroom friendly?",
        answer: "Yes, our seasonal worksheets focus on friendly secular themes (pumpkins, snowmen, bunnies, heart cards, and flowers) suitable for all public and private preschool classrooms.",
      },
    ],
  },
};

/**
 * Returns an ordered array of all 6 main categories.
 */
export function getAllCategories(): CategoryConfig[] {
  return Object.values(CATEGORIES);
}

/**
 * Looks up a category configuration by its slug.
 */
export function getCategoryBySlug(slug: string): CategoryConfig | undefined {
  if (!slug) return undefined;
  const cleanSlug = slug.toLowerCase().trim().replace(/^\/|\/$/g, "");
  
  // Direct match
  if (CATEGORIES[cleanSlug]) {
    return CATEGORIES[cleanSlug];
  }
  
  // Legacy aliases
  if (cleanSlug.includes("farm") || cleanSlug.includes("dino") || cleanSlug.includes("animal")) {
    return CATEGORIES["animal-printables"];
  }
  if (cleanSlug.includes("cut") || cleanSlug.includes("scissor") || cleanSlug.includes("motor") || cleanSlug.includes("trace")) {
    return CATEGORIES["fine-motor-activities"];
  }
  if (cleanSlug.includes("alpha") || cleanSlug.includes("number") || cleanSlug.includes("letter") || cleanSlug.includes("count")) {
    return CATEGORIES["alphabet-and-numbers"];
  }
  if (cleanSlug.includes("preschool") || cleanSlug.includes("match") || cleanSlug.includes("sort")) {
    return CATEGORIES["preschool-worksheets"];
  }
  if (cleanSlug.includes("color") || cleanSlug.includes("craft")) {
    return CATEGORIES["coloring-and-crafts"];
  }
  if (cleanSlug.includes("season") || cleanSlug.includes("holiday") || cleanSlug.includes("christmas") || cleanSlug.includes("halloween")) {
    return CATEGORIES["seasonal-activities"];
  }

  return undefined;
}

/**
 * Canonical category slug resolver.
 */
export function getCategorySlug(category: string): string {
  const cat = getCategoryBySlug(category);
  return cat ? cat.slug : "preschool-worksheets";
}

/**
 * Canonical category URL resolver.
 */
export function getCategoryUrl(category: string): string {
  const cat = getCategoryBySlug(category);
  return cat ? cat.url : "/";
}

/**
 * Canonical category Name resolver.
 */
export function getCategoryName(category: string): string {
  const cat = getCategoryBySlug(category);
  return cat ? cat.name : "Preschool Worksheets";
}

/**
 * Resolves a human-friendly subcategory display label from category config or slug fallback.
 */
export function getSubcategoryLabel(category: string, rawSubcategory: string): string {
  const raw = (rawSubcategory || "").trim();
  if (!raw) return "";
  const cat = getCategoryBySlug(category);
  const normalized = raw
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  const match = cat?.subcategories?.find(
    (s) => s.slug === normalized || s.name.toLowerCase() === raw.toLowerCase()
  );
  if (match) return match.name;
  return raw
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Returns articles belonging to a specific category.
 * Also intelligently maps related articles to provide rich content.
 */
export function getArticlesForCategory(categorySlug: string, allArticles: any[]): any[] {
  if (!allArticles || allArticles.length === 0) return [];
  
  const cleanSlug = categorySlug.toLowerCase().trim().replace(/^\/|\/$/g, "");
  
  return allArticles.filter((article) => {
    const rawCat = (article.data.category || "").toLowerCase();
    const rawSub = (article.data.subcategory || "").toLowerCase();
    const rawSlug = (article.data.slug || "").toLowerCase();
    const tags = Array.isArray(article.data.tags) ? article.data.tags.map((t: string) => t.toLowerCase()) : [];

    switch (cleanSlug) {
      case "animal-printables":
        return rawCat.includes("animal") || rawCat.includes("farm") || rawCat.includes("dino") || 
               rawSub.includes("animal") || rawSub.includes("farm") || rawSub.includes("dino") ||
               tags.some((t: string) => t.includes("animal") || t.includes("farm") || t.includes("dino"));

      case "fine-motor-activities":
        return rawCat.includes("cut") || rawCat.includes("scissor") || rawCat.includes("motor") ||
               rawSub.includes("cut") || rawSub.includes("scissor") || rawSub.includes("motor") ||
               tags.some((t: string) => t.includes("scissor") || t.includes("cut") || t.includes("motor"));

      case "alphabet-and-numbers":
        return rawCat.includes("number") || rawCat.includes("count") || rawCat.includes("alpha") ||
               rawSub.includes("number") || rawSub.includes("count") || rawSub.includes("alpha") ||
               rawSlug.includes("count") || rawSlug.includes("number") ||
               tags.some((t: string) => t.includes("number") || t.includes("count") || t.includes("math"));

      case "preschool-worksheets":
        // All worksheets on Wondoodle are preschool worksheets
        return true;

      case "coloring-and-crafts":
        return rawCat.includes("color") || rawCat.includes("craft") || 
               rawSub.includes("color") || rawSub.includes("craft") ||
               rawSlug.includes("cut-and-paste") || rawSlug.includes("scissor") ||
               tags.some((t: string) => t.includes("color") || t.includes("craft"));

      case "seasonal-activities":
        return rawCat.includes("season") || rawCat.includes("holiday") ||
               rawSub.includes("season") || rawSub.includes("holiday") ||
               tags.some((t: string) => t.includes("season") || t.includes("holiday") || t.includes("spring"));

      default:
        return false;
    }
  });
}
