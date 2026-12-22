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
  badgeColor?: string;
  showInNav?: boolean;
  subcategories: Subcategory[];
  curriculumFocus: CurriculumPoint[];
  upcomingPacks?: UpcomingPack[];
  faqs: { question: string; answer: string }[];
}

export const CATEGORIES: Record<string, CategoryConfig> = {
  "toilet-roll-crafts": {
    slug: "toilet-roll-crafts",
    url: "/toilet-roll-crafts/",
    name: "Toilet Roll Crafts",
    shortDescription: "Build-a-character animals, dinosaurs & holiday cardboard tube crafts.",
    description: "Turn everyday cardboard tubes into adorable animals, dinosaurs, and festive characters! Each free printable template includes cut-and-wrap pieces sized for standard toilet paper rolls—perfect for rainy afternoons, preschool centers, and earth-friendly crafting.",
    tagline: "36+ build-your-own animal, dinosaur & holiday tube crafts.",
    featuredImage: "/images/content/build-a-brontosaurus-dinosaur-toilet-roll-craft/featured.webp",
    illustration: "/images/content/build-a-brontosaurus-dinosaur-toilet-roll-craft/featured.webp",
    seoTitle: "Free Toilet Paper Roll Crafts & Printable Templates | Wondoodle",
    metaDescription: "Download 35+ free printable toilet roll craft templates for kids. Build farm animals, dinosaurs, safari creatures, and holiday characters.",
    icon: "tube",
    accentColor: "#EFF4FF",
    borderColor: "#BFDBFE",
    badgeColor: "#1D4ED8",
    showInNav: true,
    subcategories: [
      {
        name: "Animal Toilet Roll Crafts",
        slug: "animal-toilet-roll-crafts",
        description: "Farm, woodland, arctic, and jungle animals including frogs, cows, lions, and owls.",
        icon: "farm",
        status: "available",
      },
      {
        name: "Dinosaur Toilet Roll Crafts",
        slug: "dinosaur-toilet-roll-crafts",
        description: "T-Rex, Triceratops, Stegosaurus, and Brontosaurus cut-and-wrap craft templates.",
        icon: "dinosaur",
        status: "available",
      },
      {
        name: "Christmas & Winter Crafts",
        slug: "christmas-winter-toilet-roll-crafts",
        description: "Santa, Elf, Reindeer, Nutcracker, Snowman, and Winter Penguin cardboard tube crafts.",
        icon: "gift",
        status: "available",
      },
      {
        name: "Valentine Toilet Roll Crafts",
        slug: "valentine-toilet-roll-crafts",
        description: "Sweet heart wraps and friendly love-bug crafts for preschool celebrations.",
        icon: "gift",
        status: "available",
      },
    ],
    curriculumFocus: [
      {
        title: "Recycled Everyday Materials",
        description: "Teaches children creative reuse by turning empty cardboard tubes into imaginative toys.",
        icon: "leaf",
      },
      {
        title: "Scissor & Wrapping Precision",
        description: "Cutting shapes and wrapping paper around a 3D cylinder develops bilateral hand control.",
        icon: "scissors",
      },
      {
        title: "Sequential Craft Assembly",
        description: "Following step-by-step body, ear, eye, and tail placement strengthens multi-step planning.",
        icon: "puzzle",
      },
      {
        title: "Imaginative Storytelling",
        description: "Completed animal and dinosaur figures become puppets for dramatic play and vocabulary.",
        icon: "family",
      },
    ],
    faqs: [
      {
        question: "What size cardboard tube works with these templates?",
        answer: "Every wrap is sized for a standard US/EU toilet paper roll (about 4 inches tall). You can also trim paper towel tubes to match.",
      },
      {
        question: "Do these crafts include both full-color and black-and-white versions?",
        answer: "Yes! Most packs include pre-colored cut-and-glue templates plus ink-friendly outline versions kids can color themselves.",
      },
    ],
  },

  "paper-crafts": {
    slug: "paper-crafts",
    url: "/paper-crafts/",
    name: "Paper & Cut-Paste",
    shortDescription: "Paper plate animals, cut-and-paste characters, squishies & spiral crafts.",
    description: "Spark hands-on creativity with simple paper plate animals, cut-and-paste characters, and interactive 3D paper crafts. Every printable requires only printer paper or a standard paper plate, child-safe scissors, and a glue stick.",
    tagline: "Paper plate animals, cut-and-paste templates & 5-minute prep fun.",
    featuredImage: "/images/content/paper-plate-cat-craft/featured.webp",
    illustration: "/images/content/paper-plate-cat-craft/featured.webp",
    seoTitle: "Free Paper Plate & Cut-and-Paste Crafts for Kids | Wondoodle",
    metaDescription: "Download free printable paper plate crafts and cut-and-paste craft templates for preschoolers and kindergarteners.",
    icon: "scissors",
    accentColor: "#FFF0EE",
    borderColor: "#FFC2BC",
    badgeColor: "#FF5C4D",
    showInNav: true,
    subcategories: [
      {
        name: "Paper Plate Crafts",
        slug: "paper-plate-crafts",
        description: "Cute cat, cow, frog, polar bear, and sloth face templates made for 9-inch paper plates.",
        icon: "palette",
        status: "available",
      },
      {
        name: "Cut and Paste Crafts",
        slug: "cut-and-paste-crafts",
        description: "Baby penguin, snow globe, stocking, toy train, and gingerbread man build-a-craft packs.",
        icon: "scissors",
        status: "available",
      },
      {
        name: "Easy Paper Crafts",
        slug: "easy-paper-crafts",
        description: "Spiral snowmen, countdown crafts, mosaic hearts, binoculars, and paper squishies.",
        icon: "file",
        status: "available",
      },
    ],
    curriculumFocus: [
      {
        title: "Bilateral Scissor Control",
        description: "Rotating paper while snipping curved ears, scarves, and plates builds hand-eye precision.",
        icon: "scissors",
      },
      {
        title: "Glue Stick Moderation",
        description: "Attaching eyes, noses, and layered accessories teaches spatial placement and neatness.",
        icon: "puzzle",
      },
      {
        title: "Zero-Stress Prep",
        description: "Uses ordinary paper plates, printer paper, crayons, and glue—no specialty craft kits needed.",
        icon: "home",
      },
      {
        title: "Creative Pride",
        description: "Children finish a tangible character craft in 15 minutes they can proudly display.",
        icon: "gift",
      },
    ],
    faqs: [
      {
        question: "What paper weight works best for cut-and-paste crafts?",
        answer: "Standard 20lb printer paper works great for gluing onto paper plates, while 65lb cardstock gives stand-alone crafts extra durability.",
      },
      {
        question: "What ages are paper plate crafts designed for?",
        answer: "Preschoolers ages 3 to 6 love them! Toddlers ages 2–3 can also join in with pre-cut pieces.",
      },
    ],
  },

  "coloring-pages": {
    slug: "coloring-pages",
    url: "/coloring-pages/",
    name: "Coloring & Color By #",
    shortDescription: "Bold-line animal coloring sheets, holiday scenes & color-by-number.",
    description: "Give little artists joyful, stress-free coloring time with extra-bold black outlines and kid-friendly Color By Number worksheets. Designed to prevent visual overwhelm while strengthening crayon grip and number recognition.",
    tagline: "Thick outlines, farm animals, holiday scenes & color-by-number.",
    featuredImage: "/images/content/christmas-ornament-color-by-number-printable/featured.webp",
    illustration: "/images/content/christmas-ornament-color-by-number-printable/featured.webp",
    seoTitle: "Free Printable Coloring Pages & Color By Number | Wondoodle",
    metaDescription: "Download free bold-line coloring pages and color-by-number printables for toddlers, preschoolers, and kindergarteners.",
    icon: "palette",
    accentColor: "#FFFBEB",
    borderColor: "#FDE68A",
    badgeColor: "#D97706",
    showInNav: true,
    subcategories: [
      {
        name: "Color By Number",
        slug: "color-by-number",
        description: "Number-coded ornaments, gingerbread houses, and winter mittens for early math fluency.",
        icon: "numbers",
        status: "available",
      },
      {
        name: "Animal Coloring Pages",
        slug: "animal-coloring-pages",
        description: "Friendly farm animals with thick lines sized for chubby crayons and washable markers.",
        icon: "farm",
        status: "available",
      },
      {
        name: "Holiday Coloring Pages",
        slug: "holiday-coloring-pages",
        description: "Cozy fireplace stockings, Christmas angels, and Santa sleigh coloring packs.",
        icon: "gift",
        status: "available",
      },
    ],
    curriculumFocus: [
      {
        title: "Tripod Grasp Endurance",
        description: "Filling bold shapes builds finger stamina and control before formal handwriting.",
        icon: "pencil",
      },
      {
        title: "Color & Number Matching",
        description: "Color-by-number keys connect numeral recognition with purposeful artistic choices.",
        icon: "numbers",
      },
      {
        title: "Screen-Free Calm",
        description: "Generous open coloring zones support relaxed focus at home or in quiet classroom centers.",
        icon: "palette",
      },
      {
        title: "Ink-Friendly Crisp Outlines",
        description: "Pure white backgrounds with clean black line art print sharply while saving printer ink.",
        icon: "printer",
      },
    ],
    faqs: [
      {
        question: "Are the coloring pages suitable for toddlers and preschoolers?",
        answer: "Yes! All outlines are extra bold with large coloring spaces so children ages 2–6 can color comfortably without tiny cramped details.",
      },
    ],
  },

  "preschool-worksheets": {
    slug: "preschool-worksheets",
    url: "/preschool-worksheets/",
    name: "Preschool Worksheets",
    shortDescription: "Matching, size sorting, patterns, shapes, mazes & farm learning packs.",
    description: "Support holistic preschool development with clean, ink-friendly worksheets designed around essential early childhood milestones. From shadow matching and size sorting to mazes and geometric pattern completion, our activities keep little minds engaged and curious.",
    tagline: "Sorting, matching, patterns, shapes & problem solving.",
    featuredImage: "/images/articles/farm-animal-cut-and-paste-worksheets/hero.webp",
    illustration: "/images/articles/farm-animal-cut-and-paste-worksheets/hero.webp",
    seoTitle: "Free Preschool Worksheets & Learning Packs | Wondoodle",
    metaDescription: "Download free preschool learning worksheets. Develop visual discrimination, pattern recognition, matching skills, mazes, and shape sorting.",
    icon: "puzzle",
    accentColor: "#ECFDF5",
    borderColor: "#A7F3D0",
    badgeColor: "#059669",
    showInNav: true,
    subcategories: [
      {
        name: "Matching Worksheets",
        slug: "matching-worksheets",
        description: "Shadow silhouettes, identical pairs, and farm animal matching activities.",
        icon: "puzzle",
        status: "available",
      },
      {
        name: "Sorting Activities",
        slug: "sorting-activities",
        description: "Big vs. small size sorting, categorization, and cut-and-paste sorting mats.",
        icon: "puzzle",
        status: "available",
      },
      {
        name: "Shapes & Patterns",
        slug: "shapes-and-patterns",
        description: "Circle, square, triangle recognition, and AB/AAB pattern sequence puzzles.",
        icon: "palette",
        status: "available",
      },
      {
        name: "Visual Recognition",
        slug: "visual-recognition",
        description: "Mazes, spot-the-difference, and visual discrimination sheets.",
        icon: "eye",
        status: "available",
      },
      {
        name: "Early Learning Activities",
        slug: "early-learning-activities",
        description: "Multi-skill themed packs blending matching, mazes, and creative observation.",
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
        description: "Scanning rows of similar items and navigating mazes sharpens visual acuity and concentration.",
        icon: "eye",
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

  "alphabet-and-numbers": {
    slug: "alphabet-and-numbers",
    url: "/alphabet-and-numbers/",
    name: "Tracing, ABC & 123",
    shortDescription: "Alphabet tracing, phonics sounds, counting, number formation & pre-writing.",
    description: "Lay strong early literacy, pre-writing, and math foundations with playful, screen-free alphabet, tracing, and number worksheets. Our materials focus on uppercase letter tracing, phonics picture cues, one-to-one number correspondence, and steady pre-writing paths.",
    tagline: "ABC letter adventures, 1-10 counting & pre-writing paths.",
    featuredImage: "/images/content/alphabet-tracing/featured.webp",
    illustration: "/images/content/alphabet-tracing/featured.webp",
    seoTitle: "Free Alphabet, Tracing & Numbers Worksheets | Wondoodle",
    metaDescription: "Download free alphabet tracing, pre-writing, and number worksheets for preschool and kindergarten.",
    icon: "numbers",
    accentColor: "#EFF4FF",
    borderColor: "#BFDBFE",
    badgeColor: "#1D4ED8",
    showInNav: true,
    subcategories: [
      {
        name: "Alphabet & Phonics",
        slug: "alphabet-worksheets",
        description: "A–Z letter recognition, initial beginning sounds, and alphabet discovery.",
        icon: "letters",
        status: "available",
      },
      {
        name: "Letter Tracing",
        slug: "letter-tracing",
        description: "Dotted letter paths with numbered stroke guides for neat handwriting foundations.",
        icon: "pencil",
        status: "available",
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
        description: "One-to-one touch counting, farm animal counting, and early graphing games.",
        icon: "numbers",
        status: "available",
      },
      {
        name: "Pre-Writing & Fine Motor",
        slug: "pre-writing-activities",
        description: "Straight, wavy, and zigzag dotted paths that prepare little hands for writing.",
        icon: "scissors",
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
        title: "Pre-Writing Line Control",
        description: "Tracing straight, curved, and zigzag trails prepares wrists and fingers for fluid letter formation.",
        icon: "pencil",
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
    faqs: [
      {
        question: "Should children learn uppercase or lowercase letters first?",
        answer: "Most early learning specialists recommend starting with uppercase letters because their straight lines and clear corners are easier for small hands to form before advancing to curved lowercase letters.",
      },
      {
        question: "How do pre-writing worksheets prepare kids for writing?",
        answer: "Tracing straight, wavy, and zigzag paths builds visual-motor tracking and steady pencil pressure before children tackle curved alphabet letters.",
      },
    ],
  },

  "seasonal-activities": {
    slug: "seasonal-activities",
    url: "/seasonal-activities/",
    name: "Holidays & Seasons",
    shortDescription: "Christmas, winter crafts, Valentine printables & festive classroom packs.",
    description: "Celebrate the joy of changing seasons and beloved holidays with 25+ themed crafts, coloring pages, and learning printables. From Christmas toilet roll characters and winter snow globes to Valentine heart crafts, our seasonal packs bring cheer to morning routines and rainy afternoons.",
    tagline: "Christmas, winter, Valentine's Day & seasonal classroom packs.",
    featuredImage: "/images/content/winter-snow-globe-cut-and-paste-craft/featured.webp",
    illustration: "/images/content/winter-snow-globe-cut-and-paste-craft/featured.webp",
    seoTitle: "Free Seasonal & Holiday Printables for Kids | Wondoodle",
    metaDescription: "Celebrate Christmas, winter, Valentine's Day, and changing seasons with 25+ free holiday-themed educational printables and crafts.",
    icon: "gift",
    accentColor: "#FFF0EE",
    borderColor: "#FFC2BC",
    badgeColor: "#FF5C4D",
    showInNav: true,
    subcategories: [
      {
        name: "Christmas Printables",
        slug: "christmas-printables",
        description: "Santa, Elf, Reindeer, stockings, toy trains, color-by-number ornaments, and coloring pages.",
        icon: "gift",
        status: "available",
      },
      {
        name: "Winter Activities",
        slug: "winter-activities",
        description: "Snow globes, melted snowmen, winter mittens color-by-number, penguins, and polar bears.",
        icon: "leaf",
        status: "available",
      },
      {
        name: "Valentine's Day Printables",
        slug: "valentines-day-printables",
        description: "Mosaic heart crafts, love-bug toilet roll wraps, and sweet heart printables.",
        icon: "gift",
        status: "available",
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
        description: "Seasonal excitement naturally boosts motivation for counting, coloring, and scissor practice.",
        icon: "leaf",
      },
      {
        title: "Classroom-Friendly Traditions",
        description: "Friendly secular themes (snowmen, mittens, hearts, reindeer) suit all preschool classrooms.",
        icon: "family",
      },
      {
        title: "Multi-Skill Holiday Packs",
        description: "Combines crafts, coloring, and worksheets so teachers can build complete holiday centers.",
        icon: "eye",
      },
    ],
    faqs: [
      {
        question: "Are holiday activities classroom friendly?",
        answer: "Yes, our seasonal packs focus on friendly classroom-ready motifs (snowmen, mittens, reindeer, stockings, hearts, and winter animals) suitable for public and private preschools.",
      },
    ],
  },

  /* ==================== LEGACY COMPATIBILITY HUBS (Routable, Hidden from Primary 6-Slot Nav) ==================== */
  "animal-printables": {
    slug: "animal-printables",
    url: "/animal-printables/",
    name: "Animal Printables",
    shortDescription: "Delightful farm, dinosaur & creature activities for early learners.",
    description: "Explore free printable animal worksheets, toilet roll animal crafts, and coloring activities for young children.",
    tagline: "Explore farm animals, dinosaurs & wildlife through hands-on learning.",
    featuredImage: "/images/ui/cat-animals.svg",
    illustration: "/images/ui/cat-animals.svg",
    seoTitle: "Free Animal Printables & Worksheets for Kids | Wondoodle",
    metaDescription: "Download free animal printables for preschool, kindergarten, and homeschool.",
    icon: "farm",
    accentColor: "#ECFDF5",
    borderColor: "#A7F3D0",
    badgeColor: "#059669",
    showInNav: false,
    subcategories: [
      { name: "Farm Animal Worksheets", slug: "farm-animal-worksheets", description: "Shadow matching, habitats, and farm counting.", icon: "farm", status: "available" },
      { name: "Dinosaur Worksheets", slug: "dinosaur-worksheets", description: "Prehistoric crafts and dinosaur activities.", icon: "dinosaur", status: "available" },
      { name: "Animal Coloring Pages", slug: "animal-coloring-pages", description: "Bold-line animal coloring sheets.", icon: "palette", status: "available" },
      { name: "Animal Matching Activities", slug: "animal-matching-activities", description: "Visual discrimination matching games.", icon: "puzzle", status: "available" },
    ],
    curriculumFocus: [
      { title: "Visual Discrimination", description: "Comparing animal shapes and silhouettes builds observation skills.", icon: "eye" },
      { title: "Animal Vocabulary", description: "Identifying animal names and sounds expands early language.", icon: "pencil" },
    ],
    faqs: [
      { question: "What age groups are these animal worksheets best suited for?", answer: "Designed for children ages 2 to 6 across toddler, preschool, and kindergarten levels." },
    ],
  },

  "fine-motor-activities": {
    slug: "fine-motor-activities",
    url: "/fine-motor-activities/",
    name: "Fine Motor Activities",
    shortDescription: "Scissor skills, cutting strips & pre-writing coordination sheets.",
    description: "Build scissor confidence, finger dexterity, and pencil grip with developmentally sequenced fine motor worksheets.",
    tagline: "Scissor confidence, steady lines & hands-on coordination.",
    featuredImage: "/images/ui/cat-fine-motor.webp",
    illustration: "/images/ui/cat-fine-motor.webp",
    seoTitle: "Fine Motor & Cutting Practice Worksheets | Wondoodle",
    metaDescription: "Download free fine motor worksheets for preschool and kindergarten.",
    icon: "scissors",
    accentColor: "#FFF0EE",
    borderColor: "#FFC2BC",
    badgeColor: "#FF5C4D",
    showInNav: false,
    subcategories: [
      { name: "Cutting Practice Worksheets", slug: "cutting-practice-worksheets", description: "Progressive cutting strips and craft templates.", icon: "scissors", status: "available" },
      { name: "Pre-Writing Activities", slug: "pre-writing-activities", description: "Connecting lines, loops, and zigzags.", icon: "pencil", status: "available" },
      { name: "Cut and Paste Worksheets", slug: "cut-and-paste-worksheets", description: "Hands-on cut-and-glue projects.", icon: "puzzle", status: "available" },
    ],
    curriculumFocus: [
      { title: "Bilateral Coordination", description: "Using scissors while guiding paper builds hand coordination.", icon: "scissors" },
      { title: "Visual-Motor Integration", description: "Tracing dotted paths strengthens eye-hand tracking.", icon: "eye" },
    ],
    faqs: [
      { question: "When should toddlers start using scissors?", answer: "Most children can begin supervised snipping between ages 2 and 3 with child safety scissors." },
    ],
  },

  "coloring-and-crafts": {
    slug: "coloring-and-crafts",
    url: "/coloring-and-crafts/",
    name: "Coloring & Crafts",
    shortDescription: "Preschool coloring sheets, toilet roll crafts & cut-and-paste fun.",
    description: "Spark creativity with screen-free coloring pages, toilet roll animals, paper plate crafts, and simple cut-and-paste projects.",
    tagline: "Bold coloring outlines, simple crafts & hands-on art.",
    featuredImage: "/images/ui/cat-coloring.svg",
    illustration: "/images/ui/cat-coloring.svg",
    seoTitle: "Free Coloring Pages & Kids Printable Crafts | Wondoodle",
    metaDescription: "Discover free printable coloring sheets and simple cut-and-paste crafts for kids.",
    icon: "palette",
    accentColor: "#FFFBEB",
    borderColor: "#FDE68A",
    badgeColor: "#D97706",
    showInNav: false,
    subcategories: [
      { name: "Preschool Coloring Pages", slug: "preschool-coloring-pages", description: "Extra-thick outlines featuring friendly animals and holiday scenes.", icon: "palette", status: "available" },
      { name: "Cut and Paste Crafts", slug: "cut-and-paste-crafts", description: "Multi-piece character crafts to assemble.", icon: "puzzle", status: "available" },
      { name: "Easy Paper Crafts", slug: "easy-paper-crafts", description: "Toilet roll and paper plate templates.", icon: "file", status: "available" },
    ],
    curriculumFocus: [
      { title: "Artistic Self-Expression", description: "Choosing colors and assembling crafts builds creative confidence.", icon: "palette" },
      { title: "Multi-Step Project Planning", description: "Coloring, cutting, and gluing teaches sequential thinking.", icon: "puzzle" },
    ],
    faqs: [
      { question: "Do your crafts require specialty supplies?", answer: "No! Only printer paper, safety scissors, glue sticks, crayons, and occasional toilet rolls or paper plates." },
    ],
  },
};

/**
 * Returns all defined categories (primary + legacy compatibility hubs).
 */
export function getAllCategories(): CategoryConfig[] {
  return Object.values(CATEGORIES);
}

/**
 * Returns the 6 primary categories displayed in main navigation and homepage grids.
 */
export function getPrimaryCategories(): CategoryConfig[] {
  return Object.values(CATEGORIES).filter((cat) => cat.showInNav !== false);
}

/**
 * Looks up a category configuration by its slug.
 */
export function getCategoryBySlug(slug: string): CategoryConfig | undefined {
  if (!slug) return undefined;
  const cleanSlug = slug.toLowerCase().trim().replace(/^\/|\/$/g, "");

  if (CATEGORIES[cleanSlug]) {
    return CATEGORIES[cleanSlug];
  }

  if (cleanSlug.includes("toilet-roll")) return CATEGORIES["toilet-roll-crafts"];
  if (cleanSlug.includes("paper-plate") || cleanSlug === "paper-crafts") return CATEGORIES["paper-crafts"];
  if (cleanSlug === "coloring-pages" || cleanSlug.includes("color-by-number")) return CATEGORIES["coloring-pages"];
  if (cleanSlug.includes("farm") || cleanSlug.includes("dino") || cleanSlug.includes("animal")) return CATEGORIES["animal-printables"];
  if (cleanSlug.includes("cut") || cleanSlug.includes("scissor") || cleanSlug.includes("motor") || cleanSlug.includes("trace")) return CATEGORIES["fine-motor-activities"];
  if (cleanSlug.includes("alpha") || cleanSlug.includes("number") || cleanSlug.includes("letter") || cleanSlug.includes("count")) return CATEGORIES["alphabet-and-numbers"];
  if (cleanSlug.includes("preschool") || cleanSlug.includes("match") || cleanSlug.includes("sort")) return CATEGORIES["preschool-worksheets"];
  if (cleanSlug.includes("color") || cleanSlug.includes("craft")) return CATEGORIES["coloring-and-crafts"];
  if (cleanSlug.includes("season") || cleanSlug.includes("holiday") || cleanSlug.includes("christmas") || cleanSlug.includes("winter")) return CATEGORIES["seasonal-activities"];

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

const SEASONAL_KEYWORDS = [
  "season", "holiday", "christmas", "winter", "valentine", "gingerbread",
  "snowman", "santa", "elf", "reindeer", "nutcracker", "snow-globe",
  "stocking", "sleigh", "fireplace", "mittens", "icicle", "halloween", "easter",
];

/**
 * Returns articles belonging to a specific category (supports both new primary categories and legacy slugs).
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
      case "toilet-roll-crafts":
        return rawSlug.includes("toilet-roll") || rawSub.includes("toilet-roll") || tags.some((t: string) => t.includes("toilet roll") || t.includes("toilet-roll"));

      case "paper-crafts":
        return (
          rawSlug.includes("paper-plate") ||
          rawSlug.includes("cut-and-paste-craft") ||
          rawSlug.includes("melted-snowman") ||
          rawSlug.includes("mosaic-heart") ||
          rawSlug.includes("spiral-snowman") ||
          rawSlug.includes("countdown-snowman") ||
          rawSlug.includes("paper-squishy") ||
          rawSlug.includes("binoculars-craft")
        );

      case "coloring-pages":
        return rawSlug.includes("coloring") || rawSlug.includes("color-by-number") || rawSub.includes("coloring");

      case "preschool-worksheets":
        return (
          rawCat === "preschool-worksheets" ||
          rawSlug.includes("preschool") ||
          rawSlug.includes("matching") ||
          rawSlug.includes("patterns") ||
          rawSlug.includes("shape-recognition") ||
          rawSlug.includes("mazes") ||
          rawSlug.includes("size-sorting") ||
          rawSlug.includes("cut-paste-preschool")
        );

      case "alphabet-and-numbers":
        return (
          rawCat === "alphabet-and-numbers" ||
          rawSlug.includes("alphabet") ||
          rawSlug.includes("number-tracing") ||
          rawSlug.includes("counting") ||
          rawSlug.includes("beginning-sounds") ||
          rawSlug.includes("prewriting")
        );

      case "seasonal-activities":
        return (
          rawCat === "seasonal-activities" ||
          SEASONAL_KEYWORDS.some((kw) => rawSlug.includes(kw) || rawSub.includes(kw) || tags.some((t: string) => t.includes(kw)))
        );

      case "animal-printables":
        return (
          rawCat.includes("animal") || rawCat.includes("farm") || rawCat.includes("dino") ||
          rawSub.includes("animal") || rawSub.includes("farm") || rawSub.includes("dino") ||
          rawSlug.includes("farm") || rawSlug.includes("dino") ||
          tags.some((t: string) => t.includes("animal") || t.includes("farm") || t.includes("dino"))
        );

      case "fine-motor-activities":
        return (
          rawCat.includes("cut") || rawCat.includes("scissor") || rawCat.includes("motor") ||
          rawSub.includes("cut") || rawSub.includes("scissor") || rawSub.includes("motor") ||
          rawSlug.includes("prewriting") || rawSlug.includes("cut-and-paste") ||
          tags.some((t: string) => t.includes("scissor") || t.includes("cut") || t.includes("motor"))
        );

      case "coloring-and-crafts":
        return (
          rawCat.includes("color") || rawCat.includes("craft") ||
          rawSub.includes("color") || rawSub.includes("craft") ||
          rawSlug.includes("craft") || rawSlug.includes("coloring") ||
          tags.some((t: string) => t.includes("color") || t.includes("craft"))
        );

      default:
        return false;
    }
  });
}

/**
 * Returns articles matching a subcategory slug within a category.
 */
export function getArticlesForSubcategory(subSlug: string, catArticles: any[]): any[] {
  const cleanSub = (subSlug || "").toLowerCase().trim();
  if (!cleanSub || !catArticles || catArticles.length === 0) return [];

  const norm = (s: string) =>
    (s || "").toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");

  return catArticles.filter((article) => {
    const artSub = norm(article.data.subcategory || "");
    const artSubs = (article.data.subcategories || []).map((s: string) => norm(s));
    const artCat = norm(article.data.category || "");
    const slug = (article.data.slug || "").toLowerCase();

    if (artSub === cleanSub || artSubs.includes(cleanSub) || artCat === cleanSub) {
      return true;
    }

    switch (cleanSub) {
      case "dinosaur-toilet-roll-crafts":
      case "dinosaur-worksheets":
        return slug.includes("dinosaur");
      case "christmas-winter-toilet-roll-crafts":
        return ["christmas", "winter", "santa", "elf", "reindeer", "nutcracker", "gingerbread", "snowman", "polar-bear", "snowy-owl", "penguin", "icicle", "puffin", "walrus"].some((k) => slug.includes(k));
      case "valentine-toilet-roll-crafts":
      case "valentines-day-printables":
        return slug.includes("valentine") || slug.includes("heart");
      case "animal-toilet-roll-crafts":
        return slug.includes("toilet-roll") && !slug.includes("dinosaur") && !["christmas", "santa", "elf", "nutcracker", "gingerbread", "valentine", "snowman", "icicle", "gnome"].some((k) => slug.includes(k));
      case "paper-plate-crafts":
        return slug.includes("paper-plate");
      case "cut-and-paste-crafts":
        return slug.includes("cut-and-paste") || slug.includes("cut-paste");
      case "easy-paper-crafts":
        return slug.includes("melted-snowman") || slug.includes("mosaic") || slug.includes("spiral") || slug.includes("countdown") || slug.includes("squishy") || slug.includes("binoculars");
      case "color-by-number":
        return slug.includes("color-by-number");
      case "animal-coloring-pages":
      case "preschool-coloring-pages":
        return slug.includes("coloring") && !slug.includes("christmas") && !slug.includes("fireplace");
      case "holiday-coloring-pages":
        return slug.includes("coloring") && (slug.includes("christmas") || slug.includes("fireplace"));
      case "matching-worksheets":
        return slug.includes("matching");
      case "sorting-activities":
        return slug.includes("sorting");
      case "shapes-and-patterns":
        return slug.includes("shape") || slug.includes("pattern");
      case "visual-recognition":
        return slug.includes("maze") || slug.includes("matching") || slug.includes("shape");
      case "early-learning-activities":
        return slug.includes("preschool") || slug.includes("farm-animal");
      case "alphabet-worksheets":
      case "letter-tracing":
        return slug.includes("alphabet") || slug.includes("beginning-sounds");
      case "number-tracing":
        return slug.includes("number-tracing");
      case "counting-worksheets":
      case "number-recognition":
        return slug.includes("counting") || slug.includes("number");
      case "pre-writing-activities":
      case "cutting-practice-worksheets":
        return slug.includes("prewriting") || slug.includes("cut-paste");
      case "christmas-printables":
        return slug.includes("christmas") || slug.includes("santa") || slug.includes("elf") || slug.includes("reindeer") || slug.includes("nutcracker") || slug.includes("gingerbread") || slug.includes("fireplace");
      case "winter-activities":
        return slug.includes("winter") || slug.includes("snowman") || slug.includes("snow-globe") || slug.includes("polar-bear") || slug.includes("penguin");
      default:
        return false;
    }
  });
}
