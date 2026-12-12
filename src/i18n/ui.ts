import type { Locale } from "./locales";

export interface UIStrings {
  meta: {
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    searchTitle: string;
    searchDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  header: {
    barDesktop: string;
    barTablet: string;
    barMobile: string;
    barRight: string;
    search: string;
    searchAria: string;
    searchPlaceholder: string;
    browseAllPrefix: string;
    view: string;
    aboutLink: string;
    contactLink: string;
    languageLabel: string;
  };
  footer: {
    newsletterHeading: string;
    newsletterSub: string;
    privacyPrefix: string;
    privacyLink: string;
    privacySuffix: string;
    brandDesc: string;
    colCategories: string;
    colExplore: string;
    colLegal: string;
    aboutLink: string;
    searchLink: string;
    browseCategoriesLink: string;
    popularLink: string;
    contactLink: string;
    copyrightSuffix: string;
    privacyShort: string;
    termsShort: string;
    disclaimerShort: string;
    top: string;
    legalLabels: Record<string, string>;
  };
  newsletter: {
    placeholder: string;
    ariaLabel: string;
    subscribeBtn: string;
  };
  popup: {
    badge: string;
    title: string;
    subtitle: string;
    freeBullets: string[];
    firstNameLabel: string;
    firstNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    dismissBtn: string;
    privacyNote: string;
    successTitle: string;
    successBody: string;
    closeBtn: string;
    packLabel: string;
  };
  common: {
    home: string;
    freePrintable: string;
    sheet: string;
    sheets: string;
    page: string;
    pages: string;
    pack: string;
    packs: string;
    viewAndPrint: string;
    printReady: string;
    usLetter: string;
    inkFriendly: string;
    defaultAge: string;
  };
  home: {
    badge: string;
    heroTitleBefore: string;
    heroTitleHighlight: string;
    heroTitleAfter: string;
    heroSub: string;
    exploreBtn: string;
    searchBtn: string;
    popularSearches: string;
    tagTracing: string;
    tagNumbers: string;
    tagAnimals: string;
    tagColoring: string;
    tagShapes: string;
    favKicker: string;
    favHeading: string;
    favSub: string;
    packsLive: string;
    searchAll: string;
    browseAllPacks: (n: number) => string;
    catKicker: string;
    catHeading: string;
    catSub: string;
    aboutKicker: string;
    aboutHeading: string;
    aboutBody: string;
    readStory: string;
    pillars: { title: string; desc: string }[];
  };
  category: {
    featuredResource: string;
    viewAndPrintPack: string;
    morePublished: string;
    collectionHeading: string;
    allPacks: (n: number) => string;
    popularInCategory: string;
    exploreSubcategories: string;
    noSubcategoryPacks: string;
    popularAcrossSite: string;
    comingSoonBadge: string;
    comingSoonSub: string;
    otherCategories: string;
    viewAll: string;
    faqTitle: string;
  };
  article: {
    freePrintablePack: string;
    getFreePrintable: string;
    ctaUnlockedLine: string;
    goToDownload: string;
    updatedLabel: string;
    activitiesBadge: (n: number) => string;
    whatsIncluded: string;
    whoIsThisFor: string;
    howToUse: string;
    learningSkillsTitle: string;
    learningSkillsSub: string;
    materialsNeeded: string;
    faqTitle: string;
    relatedTitle: string;
    zoom: string;
    sheetPreview: string;
    closePreview: string;
    prevSheet: string;
    nextSheet: string;
    modalClose: string;
    modalTitle: string;
    modalEmailLabel: string;
    modalEmailPlaceholder: string;
    modalSubmit: string;
    modalNote: string;
    modalInvalidEmail: string;
    modalError: string;
    countdownBadge: string;
    countdownHeading: string;
    countdownSub: string;
    countdownReadyHeading: string;
    countdownBtn: string;
    printSheetAlt: string;
  };
  search: {
    breadcrumb: string;
    heading: string;
    sub: string;
    placeholder: string;
    clear: string;
    showingResults: (n: number, q: string) => string;
    quickTopics: string;
    noResultsTitle: string;
    noResultsBody: (q: string) => string;
    resetSearch: string;
    browsePopular: string;
    quickTerms: string[];
  };
  about: {
    breadcrumb: string;
    badge: string;
    heading: string;
    intro: string;
    s1Title: string;
    s1Body1: string;
    s1Body2: string;
    s2Title: string;
    s2Body: string;
    s2Cards: { title: string; desc: string }[];
    s3Title: string;
    s3Body: string;
    s3Bullets: { lead: string; text: string }[];
    ctaTitle: string;
    ctaSub: string;
    ctaBrowse: string;
    ctaSearch: string;
  };
  contact: {
    breadcrumb: string;
    badge: string;
    heading: string;
    intro: string;
    directEmailTitle: string;
    directEmailDesc: string;
    topicsTitle: string;
    topics: string[];
    formTitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitBtn: string;
  };
}

export const UI_STRINGS: Record<Locale, UIStrings> = {
  en: {
    meta: {
      homeTitle: "Free Preschool Worksheets & Printables | Wondoodle",
      homeDescription: "Discover free printable preschool worksheets, number tracing, farm animal coloring, and early learning activities for parents, teachers, and homeschoolers.",
      aboutTitle: "About Wondoodle | Little Printables. Big Imaginations.",
      aboutDescription: "Learn about Wondoodle's mission to provide free, ink-friendly, screen-free printable preschool worksheets and educational activities.",
      searchTitle: "Search Free Printables | Wondoodle",
      searchDescription: "Search Wondoodle's collection of free educational worksheets and hands-on preschool activities.",
      contactTitle: "Contact Us | Wondoodle",
      contactDescription: "Get in touch with the Wondoodle team with questions, classroom feedback, or printable suggestions.",
    },
    header: {
      barDesktop: "Free printable worksheets for preschool, kindergarten & homeschool learners",
      barTablet: "Free preschool & kindergarten worksheets",
      barMobile: "Free Preschool & Kindergarten Printables",
      barRight: "100% Free Print-Ready Worksheets",
      search: "Search",
      searchAria: "Search printables",
      searchPlaceholder: "Search preschool worksheets...",
      browseAllPrefix: "Browse All",
      view: "View",
      aboutLink: "About Wondoodle",
      contactLink: "Contact",
      languageLabel: "Select language",
    },
    footer: {
      newsletterHeading: "Get Fresh Printable Ideas Delivered to Your Inbox",
      newsletterSub: "Free worksheets, early childhood activity packs, and creative printables for home and classroom. No spam, ever.",
      privacyPrefix: "By subscribing, you agree to our ",
      privacyLink: "Privacy Policy",
      privacySuffix: ". Intended for parents & educators.",
      brandDesc: "Wondoodle is a creative educational destination providing 100% free, ink-friendly preschool printables, scissor cutting practice, and hands-on activities for parents, teachers, and homeschool families.",
      colCategories: "Main Categories",
      colExplore: "About & Explore",
      colLegal: "Trust & Legal",
      aboutLink: "About Wondoodle",
      searchLink: "Search Printables",
      browseCategoriesLink: "Browse Categories",
      popularLink: "Popular Printables",
      contactLink: "Contact",
      copyrightSuffix: "All educational printables are provided for personal and classroom educational use.",
      privacyShort: "Privacy",
      termsShort: "Terms",
      disclaimerShort: "Disclaimer",
      top: "Top",
      legalLabels: {
        "/privacy-policy/": "Privacy Policy",
        "/terms-of-use/": "Terms of Use",
        "/disclaimer/": "Disclaimer",
        "/affiliate-disclosure/": "Affiliate Disclosure",
        "/copyright-and-dmca/": "Copyright & DMCA",
      },
    },
    newsletter: {
      placeholder: "Enter your email address",
      ariaLabel: "Email address for printable updates",
      subscribeBtn: "Subscribe Free",
    },
    popup: {
      badge: "100% Free Printable Club",
      title: "Get Free Preschool Printables Every Week!",
      subtitle: "Unlock free tracing sheets, coloring pages, and hands-on preschool activity packs straight to your inbox.",
      freeBullets: [
        "Free ink-friendly black & white PDFs",
        "New tracing, counting & coloring packs",
        "Always 100% free — unsubscribe anytime",
      ],
      firstNameLabel: "First Name (Optional)",
      firstNamePlaceholder: "e.g. Sarah",
      emailLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      submitBtn: "Send Me Free Printables",
      submittingBtn: "Sending...",
      dismissBtn: "No thanks, maybe later",
      privacyNote: "100% free forever. No spam.",
      successTitle: "You're In! Enjoy Your Free Printables",
      successBody: "Welcome to Wondoodle! Watch your inbox for weekly free printable worksheet packs.",
      closeBtn: "Start Exploring",
      packLabel: "100% FREE",
    },
    common: {
      home: "Home",
      freePrintable: "Free Printable",
      sheet: "Sheet",
      sheets: "Sheets",
      page: "Page",
      pages: "Pages",
      pack: "Pack",
      packs: "Packs",
      viewAndPrint: "View & Print",
      printReady: "Print Ready",
      usLetter: "✓ US Letter (8.5 × 11 in)",
      inkFriendly: "✓ Ink-Friendly",
      defaultAge: "Ages 3–6",
    },
    home: {
      badge: "Free Preschool Printables",
      heroTitleBefore: "Free ",
      heroTitleHighlight: "Printable Worksheets",
      heroTitleAfter: " for Joyful Early Learning",
      heroSub: "Screen-free coloring pages, number tracing, scissor skills, and matching activities designed for parents, preschool teachers, and homeschoolers.",
      exploreBtn: "Explore Printables",
      searchBtn: "Search Worksheets",
      popularSearches: "Popular:",
      tagTracing: "Tracing",
      tagNumbers: "Number 1–20",
      tagAnimals: "Farm Animals",
      tagColoring: "Coloring Pages",
      tagShapes: "Shapes & Matching",
      favKicker: "Parent & Teacher Favorites",
      favHeading: "Free Printable Packs",
      favSub: "Ready-to-print preschool activity packs with worksheet previews and step-by-step guides.",
      packsLive: "Packs Live",
      searchAll: "Search All",
      browseAllPacks: (n) => `Browse All ${n} Printable Packs`,
      catKicker: "Explore Categories",
      catHeading: "Browse by Category",
      catSub: "Structured printable worksheet collections designed to develop foundational early learning skills.",
      aboutKicker: "Our Purpose & Mission",
      aboutHeading: "Little Printables. Big Imaginations.",
      aboutBody: "Welcome to Wondoodle. We create joyful, screen-free educational printables designed to make learning approachable and fun at home and in the preschool classroom.",
      readStory: "Read Our Story",
      pillars: [
        { title: "100% Free Educational Access", desc: "Free print-ready worksheet packs with zero paywalls or subscription traps." },
        { title: "Ink-Friendly Outline Design", desc: "Clean, crisp black-and-white line art that saves printer ink while looking sharp at home or school." },
        { title: "US Letter Formatted (8.5 × 11 in)", desc: "Proportioned for standard North American paper with generous margins that print cleanly." },
        { title: "Developmentally Grounded (Ages 2–6)", desc: "Crafted specifically for toddler, preschool, and kindergarten early learning milestones." },
      ],
    },
    category: {
      featuredResource: "Featured Resource",
      viewAndPrintPack: "View & Print Free Pack",
      morePublished: "More Published Printables",
      collectionHeading: "Collection",
      allPacks: (n) => `All ${n} Printable Packs`,
      popularInCategory: "Explore Subtopics",
      exploreSubcategories: "Explore Topics in This Category",
      noSubcategoryPacks: "We are preparing focused printable packs for this topic. Meanwhile, enjoy these popular packs:",
      popularAcrossSite: "Popular Printables",
      comingSoonBadge: "New Packs Coming Soon",
      comingSoonSub: "Fresh print-ready worksheets are being illustrated for this category.",
      otherCategories: "Explore Other Categories",
      viewAll: "View All",
      faqTitle: "Frequently Asked Questions",
    },
    article: {
      freePrintablePack: "Free Printable Pack",
      getFreePrintable: "Get Your Free Printable",
      ctaUnlockedLine: "You're all set! Scroll down to the download section. Your printable will be ready shortly.",
      goToDownload: "Go to Download Section",
      updatedLabel: "Updated",
      activitiesBadge: (n) => `${n} Activities`,
      whatsIncluded: "What's Included",
      whoIsThisFor: "Who Is This Printable For?",
      howToUse: "How to Use These Worksheets",
      learningSkillsTitle: "Learning Skills Practiced",
      learningSkillsSub: "Every Wondoodle activity targets developmentally appropriate early childhood milestones:",
      materialsNeeded: "Materials Needed",
      faqTitle: "Frequently Asked Questions",
      relatedTitle: "More Free Preschool Printables",
      zoom: "Zoom",
      sheetPreview: "Sheet Preview",
      closePreview: "Close Preview",
      prevSheet: "Previous sheet",
      nextSheet: "Next sheet",
      modalClose: "Close modal",
      modalTitle: "Get Your Free Printable",
      modalEmailLabel: "Email Address",
      modalEmailPlaceholder: "you@example.com",
      modalSubmit: "Unlock Free Printable",
      modalNote: "Free for personal and classroom use. Unsubscribe anytime.",
      modalInvalidEmail: "Please enter a valid email address.",
      modalError: "Unable to save your email right now. Please try again.",
      countdownBadge: "Unlocked Printable Access",
      countdownHeading: "Preparing your free printable...",
      countdownSub: "Your download becomes available in 30 seconds.",
      countdownReadyHeading: "Your printable pack is ready!",
      countdownBtn: "Download Your Free Printable",
      printSheetAlt: "Printable worksheet sheet",
    },
    search: {
      breadcrumb: "Search Printables",
      heading: "Search Educational Printables",
      sub: "Quickly find worksheets, scissor skills strips, and hands-on activities for little learners.",
      placeholder: "Search worksheets (e.g., farm animals, tracing, matching)...",
      clear: "Clear",
      showingResults: (n, q) => `Showing ${n} result${n === 1 ? "" : "s"} for "${q}"`,
      quickTopics: "Quick Topics:",
      noResultsTitle: "No Printables Found",
      noResultsBody: (q) => `We couldn't find worksheets matching "${q}". Try searching for broader terms like "farm", "tracing", or "counting".`,
      resetSearch: "Reset Search",
      browsePopular: "Browse Popular",
      quickTerms: ["Farm Animals", "Counting", "Tracing", "Matching", "Patterns", "Christmas"],
    },
    about: {
      breadcrumb: "About Us",
      badge: "About Wondoodle",
      heading: "Little Printables. Big Imaginations.",
      intro: "A creative educational destination providing free, screen-free printable worksheets, preschool activities, and learning resources designed to nurture curiosity at home and in the classroom.",
      s1Title: "What We Provide",
      s1Body1: "Wondoodle is an independent educational publishing resource dedicated to creating high-quality, instant printable activities for young children. We design thoughtful worksheets covering cutting practice, visual matching, early counting, handwriting tracing, and thematic animal explorations.",
      s1Body2: "Every pack on our site is organized with simple preview galleries, clear step-by-step teaching tips, and print-friendly layouts formatted for standard US Letter paper.",
      s2Title: "Our Educational Philosophy",
      s2Body: "Early childhood learning thrives when hands-on curiosity meets thoughtful structure. Rather than relying on screen apps, our printables encourage physical dexterity, quiet focus, and real-world conversation.",
      s2Cards: [
        { title: "Screen-Free Focus", desc: "Tactile coloring, cutting, and tracing strengthen pencil grip and hand-eye coordination." },
        { title: "Ink-Friendly Design", desc: "Clean black-and-white outlines save ink while keeping instructions crystal clear for kids." },
      ],
      s3Title: "Who Uses Wondoodle?",
      s3Body: "Our printables are used daily by parents, preschool and kindergarten teachers, homeschooling families, and pediatric occupational therapists looking for simple, reliable worksheets.",
      s3Bullets: [
        { lead: "Parents & Caregivers:", text: "Quick, mess-free rainy day and morning table activities." },
        { lead: "Preschool & Kindergarten Teachers:", text: "Morning work bins, literacy centers, and take-home practice sheets." },
        { lead: "Homeschool Families:", text: "Structured early math, alphabet tracing, and seasonal packs ready in seconds." },
      ],
      ctaTitle: "Ready to explore our free printables?",
      ctaSub: "Browse all categories or search by early learning skill.",
      ctaBrowse: "Browse Categories",
      ctaSearch: "Search Printables",
    },
    contact: {
      breadcrumb: "Contact",
      badge: "Get in Touch",
      heading: "Contact Wondoodle",
      intro: "Have a question about our printables, classroom licensing, or an activity request? Send us a message anytime.",
      directEmailTitle: "Direct Email",
      directEmailDesc: "We typically respond within 1–2 business days.",
      topicsTitle: "Helpful For:",
      topics: ["Classroom & school district permissions", "Reporting broken links or print formatting issues", "Requesting new preschool worksheet themes"],
      formTitle: "Send a Message",
      nameLabel: "Your Name",
      emailLabel: "Email Address",
      subjectLabel: "Subject",
      messageLabel: "Message",
      submitBtn: "Open Email Client",
    },
  },

  fr: {
    meta: {
      homeTitle: "Fiches Maternelle Gratuites à Imprimer | Wondoodle",
      homeDescription: "Découvrez des fiches d'activités gratuites à imprimer pour la maternelle : graphisme, écriture des chiffres, coloriages d'animaux et jeux éducatifs.",
      aboutTitle: "À Propos de Wondoodle | Petites Fiches. Grandes Idées.",
      aboutDescription: "Découvrez la mission de Wondoodle : des fiches éducatives gratuites, économes en encre et sans écran pour la maternelle.",
      searchTitle: "Rechercher des Fiches Gratuites | Wondoodle",
      searchDescription: "Recherchez parmi les fiches d'activités gratuites, coloriages et exercices de graphisme Wondoodle pour la maternelle.",
      contactTitle: "Contact | Wondoodle",
      contactDescription: "Contactez l'équipe Wondoodle pour toute question ou suggestion de fiches éducatives pour la classe ou la maison.",
    },
    header: {
      barDesktop: "Fiches éducatives gratuites à imprimer pour la maternelle, l'école et la maison",
      barTablet: "Fiches gratuites pour la maternelle",
      barMobile: "Fiches Maternelle Gratuites",
      barRight: "100 % Gratuit & Prêt à Imprimer",
      search: "Rechercher",
      searchAria: "Rechercher des fiches",
      searchPlaceholder: "Rechercher une fiche maternelle...",
      browseAllPrefix: "Tout voir :",
      view: "Voir",
      aboutLink: "À propos",
      contactLink: "Contact",
      languageLabel: "Choisir la langue",
    },
    footer: {
      newsletterHeading: "Recevez de Nouvelles Fiches à Imprimer par E-mail",
      newsletterSub: "Fiches gratuites, cahiers d'activités pour la maternelle et ressources créatives pour la maison et la classe.",
      privacyPrefix: "En vous inscrivant, vous acceptez notre ",
      privacyLink: "Politique de confidentialité",
      privacySuffix: ". Destiné aux parents et enseignants.",
      brandDesc: "Wondoodle propose des fiches éducatives gratuites et économes en encre : graphisme, découpage, dénombrement et coloriages pour les parents, enseignants et familles.",
      colCategories: "Catégories Principales",
      colExplore: "À Propos & Explorer",
      colLegal: "Informations Légales",
      aboutLink: "À propos de Wondoodle",
      searchLink: "Rechercher des fiches",
      browseCategoriesLink: "Parcourir les catégories",
      popularLink: "Fiches populaires",
      contactLink: "Contact",
      copyrightSuffix: "Toutes les fiches éducatives sont gratuites pour un usage personnel et scolaire.",
      privacyShort: "Confidentialité",
      termsShort: "Conditions",
      disclaimerShort: "Mentions",
      top: "Haut",
      legalLabels: {
        "/privacy-policy/": "Politique de confidentialité",
        "/terms-of-use/": "Conditions d'utilisation",
        "/disclaimer/": "Avertissement",
        "/affiliate-disclosure/": "Affiliation",
        "/copyright-and-dmca/": "Droits d'auteur & DMCA",
      },
    },
    newsletter: {
      placeholder: "Entrez votre adresse e-mail",
      ariaLabel: "Adresse e-mail pour recevoir les fiches",
      subscribeBtn: "S'inscrire gratuitement",
    },
    popup: {
      badge: "Club 100 % Gratuit",
      title: "Recevez des Fiches Maternelle Gratuites Chaque Semaine !",
      subtitle: "Recevez gratuitement nos fiches de graphisme, coloriages et cahiers d'activités maternelle directement par e-mail.",
      freeBullets: [
        "Fiches gratuites économes en encre",
        "Nouveaux cahiers de tracés, chiffres et coloriage",
        "Toujours 100 % gratuit — sans spam",
      ],
      firstNameLabel: "Prénom (Optionnel)",
      firstNamePlaceholder: "ex. Camille",
      emailLabel: "Adresse e-mail",
      emailPlaceholder: "vous@exemple.com",
      submitBtn: "Recevoir Mes Fiches Gratuites",
      submittingBtn: "Envoi...",
      dismissBtn: "Non merci, continuer",
      privacyNote: "100 % gratuit. Désinscription en un clic.",
      successTitle: "Bienvenue ! Vos Fiches Gratuites Arrivent",
      successBody: "Merci ! Surveillez votre boîte e-mail pour recevoir vos prochains cahiers gratuits à imprimer.",
      closeBtn: "Explorer les Fiches",
      packLabel: "100 % GRATUIT",
    },
    common: {
      home: "Accueil",
      freePrintable: "Gratuit à Imprimer",
      sheet: "Fiche",
      sheets: "Fiches",
      page: "Page",
      pages: "Pages",
      pack: "Cahier",
      packs: "Cahiers",
      viewAndPrint: "Voir & Imprimer",
      printReady: "Prêt à imprimer",
      usLetter: "✓ Format Lettre / A4",
      inkFriendly: "✓ Économe en encre",
      defaultAge: "3 à 6 ans",
    },
    home: {
      badge: "Fiches Maternelle Gratuites",
      heroTitleBefore: "Des ",
      heroTitleHighlight: "Fiches à Imprimer",
      heroTitleAfter: " Gratuites pour Apprendre en S'amusant",
      heroSub: "Coloriages, tracés des chiffres et des lettres, découpage et jeux d'observation sans écran conçus pour les parents, enseignants de maternelle et IEF.",
      exploreBtn: "Explorer les fiches",
      searchBtn: "Rechercher une fiche",
      popularSearches: "Populaires :",
      tagTracing: "Graphisme",
      tagNumbers: "Chiffres 1–20",
      tagAnimals: "Animaux de la ferme",
      tagColoring: "Coloriages",
      tagShapes: "Formes & Associations",
      favKicker: "Favoris des Parents & Enseignants",
      favHeading: "Cahiers d'Activités Gratuits",
      favSub: "Cahiers de maternelle prêts à imprimer avec aperçus des pages et conseils d'utilisation.",
      packsLive: "Cahiers disponibles",
      searchAll: "Tout rechercher",
      browseAllPacks: (n) => `Voir les ${n} cahiers à imprimer`,
      catKicker: "Explorer par Thème",
      catHeading: "Parcourir par Catégorie",
      catSub: "Des séries de fiches progressives conçues pour développer les compétences fondamentales de la petite enfance.",
      aboutKicker: "Notre Mission",
      aboutHeading: "Petites Fiches. Grandes Idées.",
      aboutBody: "Bienvenue sur Wondoodle. Nous créons des activités imprimables sans écran pour rendre l'apprentissage joyeux et accessible à la maison comme en classe de maternelle.",
      readStory: "Découvrir notre histoire",
      pillars: [
        { title: "Accès 100 % Gratuit", desc: "Tous les cahiers sont imprimables gratuitement sans abonnement ni mur payant." },
        { title: "Traits Économes en Encre", desc: "Des contours noir et blanc nets qui préservent vos cartouches d'encre." },
        { title: "Mise en Page Prête à Imprimer", desc: "Proportions soignées avec marges propres pour une impression nette en un clic." },
        { title: "Adapté aux 2–6 ans", desc: "Conçu selon les étapes du développement moteur et cognitif en maternelle." },
      ],
    },
    category: {
      featuredResource: "Ressource à la Une",
      viewAndPrintPack: "Voir & Imprimer ce Cahier",
      morePublished: "Autres Fiches Publiées",
      collectionHeading: "Collection",
      allPacks: (n) => `Les ${n} Cahiers à Imprimer`,
      popularInCategory: "Sous-thèmes",
      exploreSubcategories: "Explorer les Thèmes de cette Catégorie",
      noSubcategoryPacks: "De nouveaux cahiers ciblés arrivent bientôt pour ce thème. En attendant, découvrez ces fiches :",
      popularAcrossSite: "Fiches Populaires",
      comingSoonBadge: "Nouveaux Cahiers Bientôt",
      comingSoonSub: "De nouvelles fiches sont en cours de préparation pour cette catégorie.",
      otherCategories: "Explorer d'Autres Catégories",
      viewAll: "Tout voir",
      faqTitle: "Questions Fréquentes",
    },
    article: {
      freePrintablePack: "Cahier Gratuit à Imprimer",
      getFreePrintable: "Télécharger la Fiche Gratuite",
      ctaUnlockedLine: "C'est prêt ! Descendez jusqu'à la section de téléchargement ci-dessous.",
      goToDownload: "Aller au téléchargement",
      updatedLabel: "Mis à jour",
      activitiesBadge: (n) => `${n} Activités`,
      whatsIncluded: "Contenu du Cahier",
      whoIsThisFor: "Pour Qui Sont Ces Fiches ?",
      howToUse: "Comment Utiliser Ces Activités",
      learningSkillsTitle: "Compétences Travaillées",
      learningSkillsSub: "Chaque activité Wondoodle développe des aptitudes clés de la maternelle :",
      materialsNeeded: "Matériel Nécessaire",
      faqTitle: "Questions Fréquentes",
      relatedTitle: "Autres Fiches Gratuites pour la Maternelle",
      zoom: "Zoom",
      sheetPreview: "Aperçu de la fiche",
      closePreview: "Fermer l'aperçu",
      prevSheet: "Fiche précédente",
      nextSheet: "Fiche suivante",
      modalClose: "Fermer la fenêtre",
      modalTitle: "Accéder aux Fiches Gratuites",
      modalEmailLabel: "Adresse e-mail",
      modalEmailPlaceholder: "vous@exemple.com",
      modalSubmit: "Débloquer les Fiches",
      modalNote: "Gratuit pour un usage familial et scolaire. Désinscription à tout moment.",
      modalInvalidEmail: "Veuillez saisir une adresse e-mail valide.",
      modalError: "Impossible d'enregistrer votre e-mail pour le moment. Veuillez réessayer.",
      countdownBadge: "Accès Débloqué",
      countdownHeading: "Préparation de vos fiches gratuites...",
      countdownSub: "Votre lien d'impression sera prêt dans 30 secondes.",
      countdownReadyHeading: "Vos fiches sont prêtes !",
      countdownBtn: "Ouvrir & Imprimer le Cahier",
      printSheetAlt: "Fiche d'activité à imprimer",
    },
    search: {
      breadcrumb: "Rechercher",
      heading: "Rechercher des Fiches Éducatives",
      sub: "Trouvez rapidement des fiches de graphisme, coloriages et jeux éducatifs pour enfants.",
      placeholder: "Rechercher (ex : ferme, graphisme, chiffres, Noël)...",
      clear: "Effacer",
      showingResults: (n, q) => `${n} résultat${n > 1 ? "s" : ""} pour « ${q} »`,
      quickTopics: "Thèmes rapides :",
      noResultsTitle: "Aucune Fiche Trouvée",
      noResultsBody: (q) => `Aucune fiche trouvée pour « ${q} ». Essayez un mot-clé plus simple comme « ferme », « tracer » ou « compter ».`,
      resetSearch: "Réinitialiser",
      browsePopular: "Voir les populaires",
      quickTerms: ["Animaux de la ferme", "Compter", "Graphisme", "Associer", "Suites logiques", "Noël"],
    },
    about: {
      breadcrumb: "À propos",
      badge: "À propos de Wondoodle",
      heading: "Petites Fiches. Grandes Idées.",
      intro: "Une plateforme éducative indépendante proposant des fiches gratuites et sans écran pour éveiller la curiosité des enfants à la maison et en maternelle.",
      s1Title: "Ce Que Nous Proposons",
      s1Body1: "Wondoodle crée des cahiers d'activités prêts à imprimer couvrant le découpage, l'association visuelle, le dénombrement, le tracé des lettres et chiffres et les découvertes animalières.",
      s1Body2: "Chaque cahier inclut un aperçu clair des pages, des conseils pédagogiques simples et une mise en page économe en encre.",
      s2Title: "Notre Approche Pédagogique",
      s2Body: "Les jeunes enfants apprennent mieux par la manipulation concrète : tenir un crayon, découper, colorier et observer sans distraction numérique.",
      s2Cards: [
        { title: "Apprentissage Sans Écran", desc: "Le coloriage, le découpage et le tracé renforcent la motricité fine et la concentration." },
        { title: "Impression Économique", desc: "Des dessins en noir et blanc nets qui limitent la consommation d'encre." },
      ],
      s3Title: "À Qui S'adresse Wondoodle ?",
      s3Body: "Nos fiches accompagnent chaque jour parents, professeurs des écoles maternelles, familles en instruction en famille et ergothérapeutes.",
      s3Bullets: [
        { lead: "Parents :", text: "Activités calmes et rapides pour les matins ou jours de pluie." },
        { lead: "Enseignants :", text: "Ateliers autonomes de maternelle et fiches de révision." },
        { lead: "Familles IEF :", text: "Supports progressifs de mathématiques, lecture et motricité fine." },
      ],
      ctaTitle: "Prêt à explorer nos fiches gratuites ?",
      ctaSub: "Parcourez toutes les catégories ou recherchez par compétence.",
      ctaBrowse: "Voir les catégories",
      ctaSearch: "Rechercher",
    },
    contact: {
      breadcrumb: "Contact",
      badge: "Écrire à l'équipe",
      heading: "Contacter Wondoodle",
      intro: "Une question sur nos fiches, une suggestion de thème ou une demande scolaire ? Écrivez-nous.",
      directEmailTitle: "E-mail direct",
      directEmailDesc: "Nous répondons généralement sous 1 à 2 jours ouvrés.",
      topicsTitle: "Utile pour :",
      topics: ["Autorisations d'utilisation pour écoles", "Signaler un lien cassé ou un souci d'impression", "Proposer de nouveaux thèmes de fiches"],
      formTitle: "Envoyer un message",
      nameLabel: "Votre nom",
      emailLabel: "Adresse e-mail",
      subjectLabel: "Sujet",
      messageLabel: "Message",
      submitBtn: "Ouvrir l'e-mail",
    },
  },

  de: {
    meta: {
      homeTitle: "Kostenlose Vorschul-Arbeitsblätter zum Ausdrucken | Wondoodle",
      homeDescription: "Kostenlose Arbeitsblätter für Kindergarten und Vorschule: Schwungübungen, Zahlen nachspuren, Ausmalbilder und Lernspiele zum Ausdrucken.",
      aboutTitle: "Über Wondoodle | Kleine Arbeitsblätter. Große Ideen.",
      aboutDescription: "Erfahren Sie mehr über Wondoodles Mission für kostenlose, tintensparende und bildschirmfreie Vorschul-Arbeitsblätter.",
      searchTitle: "Arbeitsblätter Suchen | Wondoodle",
      searchDescription: "Durchsuchen Sie kostenlose Wondoodle-Arbeitsblätter, Ausmalbilder und Vorschulübungen zum Ausdrucken.",
      contactTitle: "Kontakt | Wondoodle",
      contactDescription: "Kontaktieren Sie das Wondoodle-Team bei Fragen, Feedback oder Themenwünschen für Kindergarten und Zuhause.",
    },
    header: {
      barDesktop: "Kostenlose Arbeitsblätter zum Ausdrucken für Kindergarten, Vorschule & Zuhause",
      barTablet: "Kostenlose Vorschul-Arbeitsblätter",
      barMobile: "Kostenlose Vorschul-Arbeitsblätter",
      barRight: "100 % Kostenlos & Druckfertig",
      search: "Suche",
      searchAria: "Arbeitsblätter suchen",
      searchPlaceholder: "Arbeitsblätter suchen...",
      browseAllPrefix: "Alle ansehen:",
      view: "Ansehen",
      aboutLink: "Über uns",
      contactLink: "Kontakt",
      languageLabel: "Sprache wählen",
    },
    footer: {
      newsletterHeading: "Neue Kostenlose Arbeitsblätter Direkt per E-Mail",
      newsletterSub: "Kostenlose Übungsblätter, Ausmalbilder und kreative Vorschulmaterialien für Zuhause und Kindergarten.",
      privacyPrefix: "Mit der Anmeldung akzeptieren Sie unsere ",
      privacyLink: "Datenschutzerklärung",
      privacySuffix: ". Für Eltern und Pädagogen.",
      brandDesc: "Wondoodle bietet 100 % kostenlose, tintensparende Arbeitsblätter, Schwungübungen, Zählspiele und Ausmalbilder für Eltern, Erzieher und Lehrkräfte.",
      colCategories: "Hauptkategorien",
      colExplore: "Entdecken & Info",
      colLegal: "Rechtliches",
      aboutLink: "Über Wondoodle",
      searchLink: "Arbeitsblätter suchen",
      browseCategoriesLink: "Kategorien ansehen",
      popularLink: "Beliebte Arbeitsblätter",
      contactLink: "Kontakt",
      copyrightSuffix: "Alle Lernmaterialien sind für den privaten Gebrauch und den Unterricht kostenlos.",
      privacyShort: "Datenschutz",
      termsShort: "Nutzungsbedingungen",
      disclaimerShort: "Hinweis",
      top: "Nach oben",
      legalLabels: {
        "/privacy-policy/": "Datenschutzerklärung",
        "/terms-of-use/": "Nutzungsbedingungen",
        "/disclaimer/": "Haftungsausschluss",
        "/affiliate-disclosure/": "Affiliate-Hinweis",
        "/copyright-and-dmca/": "Urheberrecht & DMCA",
      },
    },
    newsletter: {
      placeholder: "E-Mail-Adresse eingeben",
      ariaLabel: "E-Mail-Adresse für neue Arbeitsblätter",
      subscribeBtn: "Kostenlos abonnieren",
    },
    popup: {
      badge: "100 % Kostenloser Club",
      title: "Jede Woche Kostenlose Vorschul-Arbeitsblätter!",
      subtitle: "Sichern Sie sich kostenlose Schwungübungen, Ausmalbilder und Lernpakete für Kita und Zuhause direkt per E-Mail.",
      freeBullets: [
        "Kostenlose tintensparende Druckvorlagen",
        "Neue Zähl-, Nachspur- und Malpakete",
        "Dauerhaft 100 % kostenlos — kein Spam",
      ],
      firstNameLabel: "Vorname (Optional)",
      firstNamePlaceholder: "z. B. Anna",
      emailLabel: "E-Mail-Adresse",
      emailPlaceholder: "sie@beispiel.de",
      submitBtn: "Kostenlose Vorlagen Senden",
      submittingBtn: "Wird gesendet...",
      dismissBtn: "Nein danke, später vielleicht",
      privacyNote: "100 % kostenlos. Jederzeit abbestellbar.",
      successTitle: "Willkommen! Ihre Vorlagen sind Unterwegs",
      successBody: "Schön, dass Sie dabei sind! Freuen Sie sich auf neue kostenlose Vorschul-Vorlagen im Postfach.",
      closeBtn: "Vorlagen Entdecken",
      packLabel: "100 % KOSTENLOS",
    },
    common: {
      home: "Startseite",
      freePrintable: "Kostenlos drucken",
      sheet: "Blatt",
      sheets: "Blätter",
      page: "Seite",
      pages: "Seiten",
      pack: "Paket",
      packs: "Pakete",
      viewAndPrint: "Ansehen & Drucken",
      printReady: "Druckfertig",
      usLetter: "✓ Druckoptimiert (Hochformat)",
      inkFriendly: "✓ Tintensparend",
      defaultAge: "3–6 Jahre",
    },
    home: {
      badge: "Kostenlose Vorschul-Vorlagen",
      heroTitleBefore: "Kostenlose ",
      heroTitleHighlight: "Arbeitsblätter",
      heroTitleAfter: " für Spielerisches Lernen",
      heroSub: "Bildschirmfreie Ausmalbilder, Zahlen nachspuren, Schneideübungen und Zuordnungsspiele für Eltern, Kita, Kindergarten und Vorschule.",
      exploreBtn: "Vorlagen entdecken",
      searchBtn: "Vorlagen suchen",
      popularSearches: "Beliebt:",
      tagTracing: "Nachspuren",
      tagNumbers: "Zahlen 1–20",
      tagAnimals: "Bauernhoftiere",
      tagColoring: "Ausmalbilder",
      tagShapes: "Formen & Zuordnen",
      favKicker: "Favoriten für Eltern & Kita",
      favHeading: "Kostenlose Lernpakete",
      favSub: "Druckfertige Vorschulpakete mit Seitenvorschau und klaren Praxistipps.",
      packsLive: "Pakete online",
      searchAll: "Alle suchen",
      browseAllPacks: (n) => `Alle ${n} Lernpakete entdecken`,
      catKicker: "Themen Entdecken",
      catHeading: "Nach Kategorie Stöbern",
      catSub: "Strukturierte Arbeitsblattsammlungen zur gezielten Förderung wichtiger Basiskompetenzen.",
      aboutKicker: "Unsere Mission",
      aboutHeading: "Kleine Arbeitsblätter. Große Ideen.",
      aboutBody: "Willkommen bei Wondoodle. Wir gestalten bildschirmfreie, kostenlose Lernvorlagen, die Kindern im Vorschulalter spielerisch Freude am Entdecken schenken.",
      readStory: "Mehr über uns",
      pillars: [
        { title: "100 % Kostenloser Zugang", desc: "Alle Übungspakete lassen sich sofort ohne Bezahlschranke drucken." },
        { title: "Tintensparendes Design", desc: "Klare Schwarz-Weiß-Konturen schonen Druckerpatronen zu Hause und in der Kita." },
        { title: "Sauberes Drucklayout", desc: "Hochwertige Seiten mit großzügigen Rändern für stressfreies Ausdrucken." },
        { title: "Für Kinder von 2–6 Jahren", desc: "Abgestimmt auf Feinmotorik, Zählen, Buchstaben und Konzentration." },
      ],
    },
    category: {
      featuredResource: "Empfohlenes Paket",
      viewAndPrintPack: "Paket Ansehen & Drucken",
      morePublished: "Weitere Arbeitsblätter",
      collectionHeading: "Sammlung",
      allPacks: (n) => `Alle ${n} Lernpakete`,
      popularInCategory: "Unterthemen",
      exploreSubcategories: "Themen in Dieser Kategorie",
      noSubcategoryPacks: "Für dieses Thema bereiten wir gerade neue Blätter vor. Entdecken Sie inzwischen diese Vorlagen:",
      popularAcrossSite: "Beliebte Vorlagen",
      comingSoonBadge: "Neue Vorlagen Bald Verfügbar",
      comingSoonSub: "Neue druckfertige Arbeitsblätter werden gerade für diese Kategorie illustriert.",
      otherCategories: "Weitere Kategorien",
      viewAll: "Alle ansehen",
      faqTitle: "Häufig Gestellte Fragen",
    },
    article: {
      freePrintablePack: "Kostenloses Lernpaket",
      getFreePrintable: "Kostenlose Vorlage Holen",
      ctaUnlockedLine: "Alles bereit! Scrollen Sie nach unten zum Druck- und Downloadbereich.",
      goToDownload: "Zum Downloadbereich",
      updatedLabel: "Aktualisiert",
      activitiesBadge: (n) => `${n} Übungen`,
      whatsIncluded: "Das ist Enthalten",
      whoIsThisFor: "Für Wen ist Dieses Material?",
      howToUse: "So Nutzen Sie die Arbeitsblätter",
      learningSkillsTitle: "Geförderte Lernkompetenzen",
      learningSkillsSub: "Jede Wondoodle-Vorlage stärkt zentrale Entwicklungsbereiche im Vorschulalter:",
      materialsNeeded: "Benötigtes Material",
      faqTitle: "Häufig Gestellte Fragen",
      relatedTitle: "Weitere Kostenlose Vorschul-Vorlagen",
      zoom: "Zoom",
      sheetPreview: "Seitenvorschau",
      closePreview: "Vorschau schließen",
      prevSheet: "Vorherige Seite",
      nextSheet: "Nächste Seite",
      modalClose: "Fenster schließen",
      modalTitle: "Kostenlose Vorlage Freischalten",
      modalEmailLabel: "E-Mail-Adresse",
      modalEmailPlaceholder: "sie@beispiel.de",
      modalSubmit: "Vorlage Freischalten",
      modalNote: "Kostenlos für Zuhause und Unterricht. Jederzeit abbestellbar.",
      modalInvalidEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      modalError: "Deine E-Mail konnte gerade nicht gespeichert werden. Bitte versuche es erneut.",
      countdownBadge: "Zugriff Freigeschaltet",
      countdownHeading: "Ihre Druckvorlage wird vorbereitet...",
      countdownSub: "Der Download ist in 30 Sekunden verfügbar.",
      countdownReadyHeading: "Ihre Vorlage ist bereit!",
      countdownBtn: "Vorlage Jetzt Öffnen & Drucken",
      printSheetAlt: "Druckbares Arbeitsblatt",
    },
    search: {
      breadcrumb: "Suche",
      heading: "Lernvorlagen Durchsuchen",
      sub: "Finden Sie schnell Arbeitsblätter, Schwungübungen und Ausmalbilder für Kinder.",
      placeholder: "Suchen (z. B. Bauernhof, Zahlen, Nachspuren, Weihnachten)...",
      clear: "Leeren",
      showingResults: (n, q) => `${n} Ergebnis${n === 1 ? "" : "se"} für „${q}“`,
      quickTopics: "Schnellsuche:",
      noResultsTitle: "Keine Vorlagen Gefunden",
      noResultsBody: (q) => `Keine Treffer für „${q}“. Versuchen Sie Begriffe wie „Bauernhof“, „Zahlen“ oder „Muster“.`,
      resetSearch: "Suche zurücksetzen",
      browsePopular: "Beliebte ansehen",
      quickTerms: ["Bauernhoftiere", "Zählen", "Nachspuren", "Zuordnen", "Muster", "Weihnachten"],
    },
    about: {
      breadcrumb: "Über uns",
      badge: "Über Wondoodle",
      heading: "Kleine Arbeitsblätter. Große Ideen.",
      intro: "Eine unabhängige Bildungsplattform für kostenlose, bildschirmfreie Arbeitsblätter und kreative Lernspiele im Kindergarten und Zuhause.",
      s1Title: "Unser Angebot",
      s1Body1: "Wondoodle erstellt liebevoll gestaltete Druckvorlagen zu Schneideübungen, visueller Zuordnung, erstem Zählen, Buchstaben- und Zahlentraining sowie Tierthemen.",
      s1Body2: "Jedes Paket bietet übersichtliche Seitenvorschauen, hilfreiche Tipps für Eltern und Lehrkräfte sowie ein tintensparendes Layout.",
      s2Title: "Unsere Lernphilosophie",
      s2Body: "Kinder lernen am besten mit den Händen: Malen, Schneiden, Nachspuren und gemeinsames Entdecken fördern Konzentration und Feinmotorik nachhaltiger als Bildschirm-Apps.",
      s2Cards: [
        { title: "Bildschirmfrei Lernen", desc: "Haptisches Arbeiten stärkt Stifthaltung und Auge-Hand-Koordination." },
        { title: "Tintensparend", desc: "Klare Linien sparen Tinte und bleiben gut lesbar." },
      ],
      s3Title: "Wer Nutzt Wondoodle?",
      s3Body: "Eltern, Kita-Fachkräfte, Grundschullehrkräfte und Ergotherapeuten nutzen unsere Vorlagen täglich für schnelle, verlässliche Lernimpulse.",
      s3Bullets: [
        { lead: "Eltern:", text: "Ruhige, sinnvolle Beschäftigung für zu Hause." },
        { lead: "Kita & Vorschule:", text: "Morgenkreis, Freiarbeit und Feinmotorik-Stationen." },
        { lead: "Lernförderung:", text: "Strukturierte Übungen zu Zahlen, Buchstaben und Formen." },
      ],
      ctaTitle: "Bereit zum Entdecken?",
      ctaSub: "Stöbern Sie durch alle Kategorien oder suchen Sie gezielt.",
      ctaBrowse: "Kategorien ansehen",
      ctaSearch: "Vorlagen suchen",
    },
    contact: {
      breadcrumb: "Kontakt",
      badge: "Nachricht senden",
      heading: "Wondoodle Kontaktieren",
      intro: "Fragen zu unseren Vorlagen, Kita-Nutzung oder neue Themenwünsche? Schreiben Sie uns jederzeit.",
      directEmailTitle: "Direkte E-Mail",
      directEmailDesc: "Antwort meist innerhalb von 1–2 Werktagen.",
      topicsTitle: "Hilfreich für:",
      topics: ["Freigaben für Schulen und Kitas", "Hinweise auf defekte Links oder Druckprobleme", "Wünsche für neue Vorschulthemen"],
      formTitle: "Nachricht Schreiben",
      nameLabel: "Ihr Name",
      emailLabel: "E-Mail-Adresse",
      subjectLabel: "Betreff",
      messageLabel: "Nachricht",
      submitBtn: "E-Mail-Programm öffnen",
    },
  },

  es: {
    meta: {
      homeTitle: "Fichas Preescolares Gratis para Imprimir | Wondoodle",
      homeDescription: "Descarga gratis fichas educativas para preescolar e infantil: trazos, números, dibujos de animales para colorear y juegos para imprimir.",
      aboutTitle: "Sobre Wondoodle | Pequeñas Fichas. Grandes Ideas.",
      aboutDescription: "Conoce la misión de Wondoodle: ofrecer fichas educativas gratuitas, sin pantallas y económicas en tinta para niños de 2 a 6 años.",
      searchTitle: "Buscar Fichas Gratis | Wondoodle",
      searchDescription: "Busca fichas imprimibles gratuitas de grafomotricidad, números, animales y actividades infantiles en Wondoodle.",
      contactTitle: "Contacto | Wondoodle",
      contactDescription: "Contacta con el equipo de Wondoodle para dudas, sugerencias educativas o permisos escolares.",
    },
    header: {
      barDesktop: "Fichas educativas gratis para imprimir en infantil, preescolar y casa",
      barTablet: "Fichas gratis para preescolar e infantil",
      barMobile: "Fichas Preescolares Gratis",
      barRight: "100 % Gratis Listo para Imprimir",
      search: "Buscar",
      searchAria: "Buscar fichas",
      searchPlaceholder: "Buscar fichas infantiles...",
      browseAllPrefix: "Ver todo:",
      view: "Ver",
      aboutLink: "Sobre nosotros",
      contactLink: "Contacto",
      languageLabel: "Elegir idioma",
    },
    footer: {
      newsletterHeading: "Recibe Nuevas Fichas Gratis en tu Correo",
      newsletterSub: "Láminas imprimibles, cuadernos de preescolar y actividades creativas para casa y aula. Sin spam.",
      privacyPrefix: "Al suscribirte aceptas nuestra ",
      privacyLink: "Política de privacidad",
      privacySuffix: ". Para padres y docentes.",
      brandDesc: "Wondoodle ofrece fichas educativas 100 % gratuitas y ahorradoras de tinta: grafomotricidad, recorte, conteo y dibujos para colorear para familias y docentes.",
      colCategories: "Categorías Principales",
      colExplore: "Explorar",
      colLegal: "Información Legal",
      aboutLink: "Sobre Wondoodle",
      searchLink: "Buscar fichas",
      browseCategoriesLink: "Ver categorías",
      popularLink: "Fichas populares",
      contactLink: "Contacto",
      copyrightSuffix: "Todas las fichas son gratuitas para uso personal y educativo en el aula.",
      privacyShort: "Privacidad",
      termsShort: "Términos",
      disclaimerShort: "Aviso",
      top: "Subir",
      legalLabels: {
        "/privacy-policy/": "Política de privacidad",
        "/terms-of-use/": "Términos de uso",
        "/disclaimer/": "Aviso legal",
        "/affiliate-disclosure/": "Divulgación de afiliados",
        "/copyright-and-dmca/": "Derechos de autor y DMCA",
      },
    },
    newsletter: {
      placeholder: "Introduce tu correo electrónico",
      ariaLabel: "Correo electrónico para recibir fichas",
      subscribeBtn: "Suscribirse gratis",
    },
    popup: {
      badge: "Club 100 % Gratis",
      title: "¡Recibe Fichas Preescolares Gratis Cada Semana!",
      subtitle: "Consigue gratis láminas de trazos, dibujos para colorear y cuadernos infantiles directamente en tu correo.",
      freeBullets: [
        "Fichas gratis ahorradoras de tinta",
        "Nuevos cuadernos de conteo, letras y coloreo",
        "Siempre 100 % gratis — sin spam",
      ],
      firstNameLabel: "Nombre (Opcional)",
      firstNamePlaceholder: "ej. Laura",
      emailLabel: "Correo electrónico",
      emailPlaceholder: "tu@ejemplo.com",
      submitBtn: "Quiero Mis Fichas Gratis",
      submittingBtn: "Enviando...",
      dismissBtn: "No gracias, seguir viendo",
      privacyNote: "100 % gratis siempre. Cancela cuando quieras.",
      successTitle: "¡Listo! Ya Eres Parte del Club Gratis",
      successBody: "¡Bienvenido a Wondoodle! Revisa tu correo para recibir nuevas fichas imprimibles gratis.",
      closeBtn: "Explorar Fichas",
      packLabel: "100 % GRATIS",
    },
    common: {
      home: "Inicio",
      freePrintable: "Gratis para Imprimir",
      sheet: "Ficha",
      sheets: "Fichas",
      page: "Página",
      pages: "Páginas",
      pack: "Cuaderno",
      packs: "Cuadernos",
      viewAndPrint: "Ver e Imprimir",
      printReady: "Listo para imprimir",
      usLetter: "✓ Formato Carta / A4",
      inkFriendly: "✓ Ahorro de tinta",
      defaultAge: "3 a 6 años",
    },
    home: {
      badge: "Fichas Preescolares Gratis",
      heroTitleBefore: "Fichas ",
      heroTitleHighlight: "Imprimibles Gratis",
      heroTitleAfter: " para Aprender Jugando",
      heroSub: "Dibujos para colorear, trazo de números, recorte con tijeras y juegos visuales sin pantallas para familias, maestras de infantil y educación en casa.",
      exploreBtn: "Explorar fichas",
      searchBtn: "Buscar actividades",
      popularSearches: "Popular:",
      tagTracing: "Trazos",
      tagNumbers: "Números 1–20",
      tagAnimals: "Animales de granja",
      tagColoring: "Colorear",
      tagShapes: "Formas y Parejas",
      favKicker: "Favoritos de Familias y Docentes",
      favHeading: "Cuadernos Imprimibles Gratis",
      favSub: "Packs listos para imprimir con vista previa de cada página y consejos prácticos.",
      packsLive: "Cuadernos activos",
      searchAll: "Buscar todo",
      browseAllPacks: (n) => `Explorar los ${n} cuadernos gratis`,
      catKicker: "Explorar Temas",
      catHeading: "Explorar por Categoría",
      catSub: "Colecciones estructuradas para reforzar las habilidades básicas de la etapa infantil.",
      aboutKicker: "Nuestra Misión",
      aboutHeading: "Pequeñas Fichas. Grandes Ideas.",
      aboutBody: "Bienvenido a Wondoodle. Creamos recursos educativos imprimibles y sin pantallas para hacer del aprendizaje un momento divertido en casa y en el aula.",
      readStory: "Conoce nuestra historia",
      pillars: [
        { title: "Acceso 100 % Gratuito", desc: "Cuadernos listos para imprimir sin registros de pago ni suscripciones ocultas." },
        { title: "Diseño Amigo de tu Impresora", desc: "Contornos en blanco y negro nítidos para ahorrar tinta al imprimir." },
        { title: "Formato Claro de Impresión", desc: "Márgenes limpios y proporciones pensadas para imprimir en segundos." },
        { title: "Enfoque Infantil (2–6 años)", desc: "Actividades adaptadas al ritmo de motricidad y aprendizaje preescolar." },
      ],
    },
    category: {
      featuredResource: "Recurso Destacado",
      viewAndPrintPack: "Ver e Imprimir Cuaderno",
      morePublished: "Más Fichas Publicadas",
      collectionHeading: "Colección",
      allPacks: (n) => `Los ${n} Cuadernos Gratis`,
      popularInCategory: "Subtemas",
      exploreSubcategories: "Explorar Temas de Esta Categoría",
      noSubcategoryPacks: "Estamos preparando nuevos cuadernos para este tema. Mientras tanto, prueba estas fichas:",
      popularAcrossSite: "Fichas Populares",
      comingSoonBadge: "Nuevas Fichas Muy Pronto",
      comingSoonSub: "Estamos ilustrando nuevas actividades listas para imprimir en esta categoría.",
      otherCategories: "Explorar Otras Categorías",
      viewAll: "Ver todo",
      faqTitle: "Preguntas Frecuentes",
    },
    article: {
      freePrintablePack: "Cuaderno Gratis para Imprimir",
      getFreePrintable: "Descargar Ficha Gratis",
      ctaUnlockedLine: "¡Listo! Baja hasta la sección de descarga para imprimir tu cuaderno.",
      goToDownload: "Ir a la descarga",
      updatedLabel: "Actualizado",
      activitiesBadge: (n) => `${n} Actividades`,
      whatsIncluded: "Qué Incluye",
      whoIsThisFor: "¿Para Quién Es Este Cuaderno?",
      howToUse: "Cómo Usar Estas Fichas",
      learningSkillsTitle: "Habilidades que Desarrolla",
      learningSkillsSub: "Cada ficha de Wondoodle trabaja objetivos clave de la educación infantil:",
      materialsNeeded: "Materiales Necesarios",
      faqTitle: "Preguntas Frecuentes",
      relatedTitle: "Más Fichas Gratis para Preescolar",
      zoom: "Ampliar",
      sheetPreview: "Vista previa",
      closePreview: "Cerrar vista previa",
      prevSheet: "Ficha anterior",
      nextSheet: "Ficha siguiente",
      modalClose: "Cerrar ventana",
      modalTitle: "Desbloquear Fichas Gratis",
      modalEmailLabel: "Correo electrónico",
      modalEmailPlaceholder: "tu@ejemplo.com",
      modalSubmit: "Desbloquear Fichas",
      modalNote: "Gratis para uso familiar y escolar. Cancela cuando quieras.",
      modalInvalidEmail: "Por favor, introduce una dirección de correo válida.",
      modalError: "No se pudo guardar tu correo en este momento. Inténtalo de nuevo.",
      countdownBadge: "Acceso Desbloqueado",
      countdownHeading: "Preparando tus fichas gratis...",
      countdownSub: "Tu enlace de impresión estará listo en 30 segundos.",
      countdownReadyHeading: "¡Tus fichas ya están listas!",
      countdownBtn: "Abrir e Imprimir Cuaderno",
      printSheetAlt: "Ficha imprimible para niños",
    },
    search: {
      breadcrumb: "Buscar",
      heading: "Buscar Fichas Educativas",
      sub: "Encuentra rápido fichas de trazos, animales, conteo y juegos visuales para infantil.",
      placeholder: "Buscar fichas (ej.: granja, números, trazos, Navidad)...",
      clear: "Limpiar",
      showingResults: (n, q) => `Mostrando ${n} resultado${n === 1 ? "" : "s"} para «${q}»`,
      quickTopics: "Temas rápidos:",
      noResultsTitle: "Sin Resultados",
      noResultsBody: (q) => `No encontramos fichas para «${q}». Prueba términos como «granja», «contar» o «trazos».`,
      resetSearch: "Reiniciar búsqueda",
      browsePopular: "Ver populares",
      quickTerms: ["Animales de granja", "Contar", "Trazos", "Emparejar", "Series", "Navidad"],
    },
    about: {
      breadcrumb: "Sobre nosotros",
      badge: "Sobre Wondoodle",
      heading: "Pequeñas Fichas. Grandes Ideas.",
      intro: "Un espacio educativo independiente dedicado a ofrecer fichas imprimibles gratuitas y sin pantallas para despertar la curiosidad en casa y en clase.",
      s1Title: "Qué Ofrecemos",
      s1Body1: "Diseñamos cuadernos imprimibles centrados en recorte, emparejamiento visual, conteo, trazos de letras y números y temáticas de animales.",
      s1Body2: "Cada cuaderno incluye vista previa completa, consejos sencillos para adultos y láminas claras de bajo consumo de tinta.",
      s2Title: "Nuestra Filosofía",
      s2Body: "El aprendizaje infantil florece con actividades manipulativas reales: colorear, recortar, trazar y conversar lejos de las pantallas.",
      s2Cards: [
        { title: "Aprendizaje Sin Pantallas", desc: "Fortalece la pinza del lápiz y la coordinación ojo-mano." },
        { title: "Ahorro de Tinta", desc: "Líneas limpias en blanco y negro listas para imprimir en casa." },
      ],
      s3Title: "¿Quién Usa Wondoodle?",
      s3Body: "Familias, docentes de infantil, familias homeschool y terapeutas ocupacionales utilizan nuestras fichas a diario.",
      s3Bullets: [
        { lead: "Familias:", text: "Actividades tranquilas para tardes en casa o fines de semana." },
        { lead: "Maestros de Infantil:", text: "Rincones de aprendizaje y fichas rápidas para clase." },
        { lead: "Educación en Casa:", text: "Cuadernos de matemáticas iniciales, letras y estaciones." },
      ],
      ctaTitle: "¿Listo para explorar nuestras fichas gratis?",
      ctaSub: "Explora todas las categorías o busca por habilidad.",
      ctaBrowse: "Ver categorías",
      ctaSearch: "Buscar fichas",
    },
    contact: {
      breadcrumb: "Contacto",
      badge: "Escríbenos",
      heading: "Contactar con Wondoodle",
      intro: "¿Tienes dudas sobre las fichas, uso en colegios o quieres sugerir un tema? Escríbenos cuando quieras.",
      directEmailTitle: "Correo Directo",
      directEmailDesc: "Normalmente respondemos en 1–2 días laborables.",
      topicsTitle: "Útil para:",
      topics: ["Consultas de colegios y escuelas infantiles", "Avisar de enlaces rotos o ajustes de impresión", "Sugerir nuevos temas de fichas preescolares"],
      formTitle: "Enviar Mensaje",
      nameLabel: "Tu nombre",
      emailLabel: "Correo electrónico",
      subjectLabel: "Asunto",
      messageLabel: "Mensaje",
      submitBtn: "Abrir correo",
    },
  },
};

export function getUI(locale: Locale): UIStrings {
  return UI_STRINGS[locale] || UI_STRINGS.en;
}
