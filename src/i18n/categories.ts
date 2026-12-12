import { getAllCategories, getCategoryBySlug, type CategoryConfig } from "@/config/categories";
import { getCategorySlug } from "@/lib/utils/categoryMap";
import type { Locale } from "./locales";

interface CategoryTranslation {
  name: string;
  seoTitle: string;
  shortDescription: string;
  metaDescription: string;
  heroIntro: string;
  subcategories: Record<string, { name: string; description: string }>;
}

const CATEGORY_TRANSLATIONS: Record<Exclude<Locale, "en">, Record<string, CategoryTranslation>> = {
  fr: {
    "animal-printables": {
      name: "Animaux à Imprimer",
      seoTitle: "Fiches et Coloriages Animaux Maternelle Gratuits | Wondoodle",
      shortDescription: "Activités joyeuses sur les animaux de la ferme et les créatures pour la maternelle.",
      metaDescription: "Téléchargez gratuitement des fiches animaux de la ferme à imprimer : coloriages, découpage, dénombrement et associations pour la maternelle.",
      heroIntro: "Des coloriages d'animaux de la ferme aux jeux de dénombrement et labyrinthes, ces fiches prêtes à imprimer stimulent la curiosité et l'observation en maternelle.",
      subcategories: {
        "farm-animal-worksheets": { name: "Fiches Animaux de la Ferme", description: "Activités imprimables avec vaches, cochons, moutons, poules et tracteurs." },
        "dinosaur-worksheets": { name: "Fiches Dinosaures", description: "Jeux de tri, dénombrement et coloriages de dinosaures pour petits explorateurs." },
        "ocean-animal-worksheets": { name: "Animaux Marins", description: "Baleines, dauphins et créatures marines pour l'éveil préscolaire." },
        "animal-coloring-pages": { name: "Coloriages d'Animaux", description: "Coloriages aux contours épais faciles à remplir pour les petites mains." },
        "animal-matching-activities": { name: "Jeux d'Association Animaux", description: "Associer ombres, bébés animaux, habitats et noms." },
      },
    },
    "fine-motor-activities": {
      name: "Motricité Fine",
      seoTitle: "Fiches Motricité Fine & Graphisme Maternelle | Wondoodle",
      shortDescription: "Découpage aux ciseaux, tracés de lignes et coordination œil-main.",
      metaDescription: "Fiches gratuites de motricité fine et pré-écriture pour la maternelle : lignes droites, vagues, zigzags et découpage.",
      heroIntro: "Renforcez la tenue du crayon et la maîtrise des ciseaux grâce à des tracés progressifs adaptés aux petites mains.",
      subcategories: {
        "cutting-practice-worksheets": { name: "Exercices de Découpage", description: "Bandes guidées droites, courbes et en zigzag pour s'entraîner aux ciseaux." },
        "scissor-skills": { name: "Maîtrise des Ciseaux", description: "Activités progressives adaptées aux débutants dès 3 ans." },
        "tracing-worksheets": { name: "Fiches de Graphisme", description: "Lignes pointillées, boucles et chemins ludiques pour préparer l'écriture." },
        "pre-writing-activities": { name: "Pré-Écriture Maternelle", description: "Tracés dirigés préparant aux lettres et chiffres." },
        "cut-and-paste-worksheets": { name: "Découper et Coller", description: "Fiches tactiles mêlant découpage, classement et collage." },
      },
    },
    "alphabet-and-numbers": {
      name: "Alphabet & Chiffres",
      seoTitle: "Fiches Alphabet et Chiffres Maternelle à Imprimer | Wondoodle",
      shortDescription: "Reconnaissance des lettres, phonétique, dénombrement et tracé des chiffres.",
      metaDescription: "Fiches gratuites d'alphabet A–Z et de chiffres 1–20 à imprimer pour apprendre à tracer et compter en maternelle.",
      heroIntro: "Aidez les enfants à reconnaître les lettres de l'alphabet, associer les sons initiaux et compter jusqu'à 20 pas à pas.",
      subcategories: {
        "alphabet-worksheets": { name: "Fiches Alphabet", description: "Découverte des lettres majuscules de A à Z avec illustrations claires." },
        "letter-tracing": { name: "Tracé des Lettres", description: "Modèles guidés pour s'exercer aux majuscules en douceur." },
        "number-tracing": { name: "Tracé des Chiffres", description: "Fiches guidées de 1 à 20 avec dénombrement d'objets." },
        "counting-worksheets": { name: "Fiches de Dénombrement", description: "Compter, entourer et associer quantités et chiffres de 1 à 10." },
        "number-recognition": { name: "Reconnaissance des Chiffres", description: "Jeux visuels pour identifier les nombres sans erreur." },
      },
    },
    "preschool-worksheets": {
      name: "Fiches Maternelle",
      seoTitle: "Fiches d'Activités Maternelle Gratuites à Imprimer | Wondoodle",
      shortDescription: "Jeux d'association, tri, formes géométriques et suites logiques.",
      metaDescription: "Téléchargez des fiches maternelle gratuites sur les formes, paires identiques, ombres et algorithmes logiques.",
      heroIntro: "Des activités fondamentales de logique, observation et discrimination visuelle prêtes à imprimer pour la classe ou la maison.",
      subcategories: {
        "matching-worksheets": { name: "Fiches d'Association", description: "Relier paires identiques, ombres et catégories simples." },
        "sorting-activities": { name: "Activités de Tri", description: "Classer par taille, forme ou famille visuelle." },
        "shapes-and-patterns": { name: "Formes & Suites Logiques", description: "Identifier formes de base et compléter des algorithmes AB/ABB." },
        "visual-recognition": { name: "Discrimination Visuelle", description: "Repérer similitudes, intrus et détails visuels." },
        "early-learning-activities": { name: "Éveil Préscolaire", description: "Fiches variées d'éveil général pour les 3 à 5 ans." },
      },
    },
    "coloring-and-crafts": {
      name: "Coloriages & Bricolages",
      seoTitle: "Coloriages et Bricolages Maternelle Gratuits | Wondoodle",
      shortDescription: "Coloriages doux, découpages papier et créations faciles pour enfants.",
      metaDescription: "Coloriages gratuits aux contours épais et bricolages papier simples pour les enfants de maternelle.",
      heroIntro: "Stimulez la créativité avec des coloriages simples et activités manuelles à imprimer sans préparation complexe.",
      subcategories: {
        "preschool-coloring-pages": { name: "Coloriages Maternelle", description: "Illustrations simples à gros contours pour les 3–5 ans." },
        "printable-crafts": { name: "Bricolages à Imprimer", description: "Modèles papier faciles à découper et assembler." },
        "cut-and-paste-crafts": { name: "Bricolages Découper-Coller", description: "Projets manuels ludiques à réaliser avec colle et ciseaux." },
        "easy-paper-crafts": { name: "Activités Papier Faciles", description: "Créations rapides idéales en classe ou à la maison." },
      },
    },
    "seasonal-activities": {
      name: "Fiches Saisonnières",
      seoTitle: "Fiches Saisonnières & Noël Maternelle à Imprimer | Wondoodle",
      shortDescription: "Fiches de Noël, fêtes de saison et cahiers thématiques pour la maternelle.",
      metaDescription: "Téléchargez gratuitement des fiches maternelle de Noël et d'activités saisonnières à imprimer pour la maison et l'école.",
      heroIntro: "Célébrez chaque saison avec des fiches festives mêlant graphisme, comptage, découpage et coloriage.",
      subcategories: {
        "christmas-printables": { name: "Fiches de Noël", description: "Sapins, cadeaux et activités festives de graphisme et comptage." },
        "halloween-worksheets": { name: "Fiches d'Halloween", description: "Activités amusantes et douces autour des citrouilles et chauves-souris." },
        "easter-activities": { name: "Activités de Pâques", description: "Œufs, lapins et jeux de logique printaniers." },
        "valentines-day-printables": { name: "Fiches Saint-Valentin", description: "Cœurs, symétrie et cartes à colorier." },
        "spring-and-summer-activities": { name: "Printemps & Été", description: "Fleurs, papillons et thèmes ensoleillés." },
      },
    },
  },

  de: {
    "animal-printables": {
      name: "Tier-Vorlagen",
      seoTitle: "Kostenlose Tier-Arbeitsblätter & Ausmalbilder | Wondoodle",
      shortDescription: "Fröhliche Bauernhof-, Dino- und Tier-Arbeitsblätter für Kinder.",
      metaDescription: "Kostenlose Bauernhoftier-Arbeitsblätter zum Ausdrucken: Ausmalbilder, Zählen, Labyrinthe und Zuordnen für Kita & Vorschule.",
      heroIntro: "Von niedlichen Bauernhoftier-Ausmalbildern bis zu Zähl- und Suchspielen fördern diese Vorlagen spielerisch Beobachtungsgabe und Freude am Lernen.",
      subcategories: {
        "farm-animal-worksheets": { name: "Bauernhoftier-Vorlagen", description: "Arbeitsblätter mit Kühen, Schweinen, Schafen, Hühnern und Scheunen." },
        "dinosaur-worksheets": { name: "Dinosaurier-Vorlagen", description: "Zählen, Sortieren und Malen rund um Dinosaurier." },
        "ocean-animal-worksheets": { name: "Meerestier-Vorlagen", description: "Fische, Wale und Meeresfreunde für kleine Entdecker." },
        "animal-coloring-pages": { name: "Tier-Ausmalbilder", description: "Klare, dicke Konturen für entspanntes Ausmalen ab 3 Jahren." },
        "animal-matching-activities": { name: "Tier-Zuordnungsspiele", description: "Schattenbilder, Tierfamilien und Lebensräume verbinden." },
      },
    },
    "fine-motor-activities": {
      name: "Feinmotorik",
      seoTitle: "Feinmotorik & Schwungübungen Vorschule Kostenlos | Wondoodle",
      shortDescription: "Schneideübungen, Schwunglinien und Stiftführung für Kinder.",
      metaDescription: "Kostenlose Feinmotorik- und Schwungübungen zum Ausdrucken: gerade, geschwungene und Zickzack-Linien für die Vorschule.",
      heroIntro: "Stärken Sie Stifthaltung, Handkraft und Scherenführung mit klaren, kindgerechten Übungsblättern.",
      subcategories: {
        "cutting-practice-worksheets": { name: "Schneideübungen", description: "Geführte Linien und Figuren für sicheres Schneiden." },
        "scissor-skills": { name: "Scherenführerschein", description: "Schrittweise Übungen für erste Schneideerfolge." },
        "tracing-worksheets": { name: "Schwungübungen", description: "Punktierte Linien und Pfade für ruhige Stiftführung." },
        "pre-writing-activities": { name: "Vorschul-Schreibübungen", description: "Vorbereitende Linienformen für Buchstaben und Zahlen." },
        "cut-and-paste-worksheets": { name: "Ausschneiden & Einkleben", description: "Haptische Zuordnungs- und Sortierblätter." },
      },
    },
    "alphabet-and-numbers": {
      name: "Alphabet & Zahlen",
      seoTitle: "Alphabet & Zahlen Nachspuren Kostenlos | Wondoodle",
      shortDescription: "Buchstaben, Anlaute, Zählen 1–10 und Zahlen nachspuren.",
      metaDescription: "Kostenlose Arbeitsblätter für Buchstaben A–Z und Zahlen 1–20 zum Nachspuren und Zählen im Kindergarten.",
      heroIntro: "Unterstützen Sie Vorschulkinder beim Erkennen von Großbuchstaben, ersten Lauten und sicherem Zählen bis 20.",
      subcategories: {
        "alphabet-worksheets": { name: "Alphabet-Arbeitsblätter", description: "Großbuchstaben A–Z mit passenden Bildern." },
        "letter-tracing": { name: "Buchstaben Nachspuren", description: "Geführte Nachspurübungen in kleinen Buchstabengruppen." },
        "number-tracing": { name: "Zahlen Nachspuren", description: "Zahlen 1–20 üben mit klaren Richtungspfeilen." },
        "counting-worksheets": { name: "Zähl-Arbeitsblätter", description: "Objekte zählen und die richtige Zahl einkreisen." },
        "number-recognition": { name: "Zahlenerkennung", description: "Mengen und Ziffern spielerisch sicher zuordnen." },
      },
    },
    "preschool-worksheets": {
      name: "Vorschul-Blätter",
      seoTitle: "Vorschul-Arbeitsblätter Kostenlos zum Ausdrucken | Wondoodle",
      shortDescription: "Zuordnungsspiele, Größen sortieren, Formen und Musterfolgen.",
      metaDescription: "Kostenlose Vorschul-Arbeitsblätter zu Formen, logischen Reihenfolgen, Schattenbildern und visueller Wahrnehmung.",
      heroIntro: "Abwechslungsreiche Denk-, Sortier- und Wahrnehmungsaufgaben für Kinder von 3 bis 6 Jahren.",
      subcategories: {
        "matching-worksheets": { name: "Zuordnungsspiele", description: "Gleiche Bilder, Schatten und Paare verbinden." },
        "sorting-activities": { name: "Sortierübungen", description: "Nach Größe, Kategorie und Merkmalen ordnen." },
        "shapes-and-patterns": { name: "Formen & Muster", description: "Kreise, Dreiecke und AB/ABB-Musterfolgen ergänzen." },
        "visual-recognition": { name: "Visuelle Wahrnehmung", description: "Unterschiede, Paare und Details auf einen Blick erkennen." },
        "early-learning-activities": { name: "Frühförderung", description: "Vielfältige Vorschulblätter für Kita und Zuhause." },
      },
    },
    "coloring-and-crafts": {
      name: "Malen & Basteln",
      seoTitle: "Ausmalbilder & Bastelvorlagen Vorschule Kostenlos | Wondoodle",
      shortDescription: "Kindgerechte Ausmalbilder und einfache Bastelvorlagen aus Papier.",
      metaDescription: "Kostenlose Ausmalbilder mit klaren Linien und einfache Bastelideen zum Ausdrucken für Kindergarten und Zuhause.",
      heroIntro: "Kreative Auszeit ohne Bildschirm mit einfachen Ausmal- und Bastelvorlagen zum sofortigen Ausdrucken.",
      subcategories: {
        "preschool-coloring-pages": { name: "Vorschul-Ausmalbilder", description: "Große Motive mit kräftigen Konturen." },
        "printable-crafts": { name: "Bastelvorlagen", description: "Einfache Papierbasteleien zum Ausschneiden." },
        "cut-and-paste-crafts": { name: "Schneide-Bastelbögen", description: "Kleine Figuren zum Zusammenkleben." },
        "easy-paper-crafts": { name: "Einfache Papierideen", description: "Schnelle Bastelprojekte für Kita-Gruppen." },
      },
    },
    "seasonal-activities": {
      name: "Saisonale Vorlagen",
      seoTitle: "Weihnachts- & Saisonale Arbeitsblätter Vorschule | Wondoodle",
      shortDescription: "Weihnachtliche Schwungübungen, Zählblätter und Festtags-Vorlagen.",
      metaDescription: "Kostenlose Weihnachts-Arbeitsblätter und saisonale Lernvorlagen zum Ausdrucken für Vorschule und Kindergarten.",
      heroIntro: "Passend zu jeder Jahreszeit verbinden unsere saisonalen Pakete Festtagsfreude mit Feinmotorik und Zählen.",
      subcategories: {
        "christmas-printables": { name: "Weihnachts-Vorlagen", description: "Tannenbäume, Geschenke und festliche Vorschulübungen." },
        "halloween-worksheets": { name: "Halloween-Vorlagen", description: "Kinderfreundliche Kürbis- und Herbstmotive." },
        "easter-activities": { name: "Oster-Aktivitäten", description: "Ostereier, Hasen und Frühlingsrätsel." },
        "valentines-day-printables": { name: "Valentinstag-Vorlagen", description: "Herzen nachspuren, zählen und ausmalen." },
        "spring-and-summer-activities": { name: "Frühling & Sommer", description: "Blumen, Schmetterlinge und Sonnenschein." },
      },
    },
  },

  es: {
    "animal-printables": {
      name: "Animales",
      seoTitle: "Fichas y Dibujos de Animales Gratis para Imprimir | Wondoodle",
      shortDescription: "Actividades divertidas de animales de granja y criaturas para infantil.",
      metaDescription: "Descarga gratis fichas de animales de granja: dibujos para colorear, laberintos, conteo y emparejamiento preescolar.",
      heroIntro: "Desde simpáticos animales de granja para colorear hasta laberintos y conteo visual, estas láminas despiertan la curiosidad infantil.",
      subcategories: {
        "farm-animal-worksheets": { name: "Animales de Granja", description: "Fichas educativas con vacas, cerdos, ovejas y gallinas." },
        "dinosaur-worksheets": { name: "Dinosaurios", description: "Juegos de conteo, clasificación y coloreo de dinosaurios." },
        "ocean-animal-worksheets": { name: "Animales del Mar", description: "Ballenas, peces y fauna marina para educación infantil." },
        "animal-coloring-pages": { name: "Dibujos de Animales", description: "Láminas de trazos gruesos fáciles de colorear." },
        "animal-matching-activities": { name: "Emparejar Animales", description: "Relacionar sombras, crías y hábitats." },
      },
    },
    "fine-motor-activities": {
      name: "Motricidad Fina",
      seoTitle: "Fichas de Motricidad Fina y Grafomotricidad Gratis | Wondoodle",
      shortDescription: "Tijeras, líneas de trazado y coordinación mano-ojo para preescolar.",
      metaDescription: "Fichas gratuitas de grafomotricidad y preescritura para infantil: trazos rectos, curvos, zigzag y recorte.",
      heroIntro: "Ayuda a fortalecer la pinza del lápiz y la destreza manual con caminos claros y progresivos.",
      subcategories: {
        "cutting-practice-worksheets": { name: "Práctica de Recorte", description: "Tiras guiadas rectas y onduladas para aprender con tijeras." },
        "scissor-skills": { name: "Destreza con Tijeras", description: "Actividades graduales pensadas desde los 3 años." },
        "tracing-worksheets": { name: "Fichas de Trazos", description: "Líneas discontinuas y caminos lúdicos de preescritura." },
        "pre-writing-activities": { name: "Preescritura Infantil", description: "Movimientos previos a letras y números." },
        "cut-and-paste-worksheets": { name: "Recortar y Pegar", description: "Láminas manipulativas de recorte y clasificación." },
      },
    },
    "alphabet-and-numbers": {
      name: "Letras y Números",
      seoTitle: "Fichas de Abecedario y Números Gratis para Imprimir | Wondoodle",
      shortDescription: "Trazos del abecedario, sonidos iniciales y conteo del 1 al 20.",
      metaDescription: "Fichas gratis de letras A–Z y números 1–20 para trazar, contar y reconocer cantidades en preescolar.",
      heroIntro: "Acompaña los primeros pasos de lectura y matemáticas con trazos claros y ejercicios visuales paso a paso.",
      subcategories: {
        "alphabet-worksheets": { name: "Fichas del Abecedario", description: "Mayúsculas A–Z con dibujos fáciles de identificar." },
        "letter-tracing": { name: "Trazo de Letras", description: "Láminas guiadas en grupos pequeños de letras." },
        "number-tracing": { name: "Trazo de Números", description: "Números 1–20 con flechas y conteo de objetos." },
        "counting-worksheets": { name: "Fichas de Conteo", description: "Contar elementos y rodear el número correcto." },
        "number-recognition": { name: "Reconocimiento Numérico", description: "Asociar cantidades y grafías del 1 al 10." },
      },
    },
    "preschool-worksheets": {
      name: "Preescolar",
      seoTitle: "Fichas Preescolares Gratis Listas para Imprimir | Wondoodle",
      shortDescription: "Emparejamiento, clasificación por tamaños, formas y series lógicas.",
      metaDescription: "Descarga fichas gratuitas de preescolar sobre formas, series AB/ABB, sombras y percepción visual.",
      heroIntro: "Actividades diseñadas para estimular la lógica visual, la atención y la clasificación temprana.",
      subcategories: {
        "matching-worksheets": { name: "Emparejamiento", description: "Unir parejas iguales, sombras y objetos cotidianos." },
        "sorting-activities": { name: "Clasificación y Tamaños", description: "Ordenar por grande, mediano y pequeño." },
        "shapes-and-patterns": { name: "Formas y Series", description: "Reconocer figuras geométricas y completar secuencias." },
        "visual-recognition": { name: "Percepción Visual", description: "Encontrar iguales, intrusos y detalles." },
        "early-learning-activities": { name: "Estimulación Temprana", description: "Cuadernos variados para niños de 3 a 5 años." },
      },
    },
    "coloring-and-crafts": {
      name: "Colorear y Manualidades",
      seoTitle: "Dibujos para Colorear y Manualidades Infantiles | Wondoodle",
      shortDescription: "Láminas para colorear y manualidades en papel fáciles para niños.",
      metaDescription: "Dibujos para colorear gratis de trazos gruesos y manualidades sencillas para imprimir en casa o escuela.",
      heroIntro: "Fomenta la creatividad artística sin pantallas con láminas listas para imprimir en segundos.",
      subcategories: {
        "preschool-coloring-pages": { name: "Dibujos para Colorear", description: "Ilustraciones grandes ideales para ceras y lápices." },
        "printable-crafts": { name: "Manualidades Imprimibles", description: "Plantillas en papel listas para recortar." },
        "cut-and-paste-crafts": { name: "Recortar y Armar", description: "Proyectos creativos con tijeras y pegamento." },
        "easy-paper-crafts": { name: "Manualidades Fáciles", description: "Actividades rápidas para aula infantil." },
      },
    },
    "seasonal-activities": {
      name: "Estaciones y Fiestas",
      seoTitle: "Fichas de Navidad y Estaciones para Infantil | Wondoodle",
      shortDescription: "Actividades navideñas, trazos festivos y cuadernos de temporada.",
      metaDescription: "Descarga fichas preescolares de Navidad y actividades estacionales gratis para imprimir en casa o en clase.",
      heroIntro: "Celebra cada época del año con fichas temáticas de grafomotricidad, conteo y coloreo.",
      subcategories: {
        "christmas-printables": { name: "Fichas de Navidad", description: "Árboles, regalos y actividades navideñas preescolares." },
        "halloween-worksheets": { name: "Fichas de Halloween", description: "Dibujos simpáticos de calabazas y otoño." },
        "easter-activities": { name: "Actividades de Pascua", description: "Conejos, huevos y juegos primaverales." },
        "valentines-day-printables": { name: "San Valentín", description: "Corazones, trazos y tarjetas para colorear." },
        "spring-and-summer-activities": { name: "Primavera y Verano", description: "Flores, insectos y juegos de verano." },
      },
    },
  },
};

export function getLocalizedCategories(locale: Locale): CategoryConfig[] {
  const baseCategories = getAllCategories();
  if (locale === "en") return baseCategories;
  const dict = CATEGORY_TRANSLATIONS[locale];
  return baseCategories.map((cat) => {
    const tr = dict?.[cat.slug];
    if (!tr) return cat;
    return {
      ...cat,
      name: tr.name,
      seoTitle: tr.seoTitle,
      shortDescription: tr.shortDescription,
      metaDescription: tr.metaDescription,
      heroIntro: tr.heroIntro,
      subcategories: cat.subcategories.map((sub) => {
        const subTr = tr.subcategories[sub.slug];
        return subTr ? { ...sub, name: subTr.name, description: subTr.description } : sub;
      }),
    };
  });
}

export function getLocalizedCategoryBySlug(slug: string, locale: Locale): CategoryConfig | undefined {
  const base = getCategoryBySlug(slug);
  if (!base || locale === "en") return base;
  return getLocalizedCategories(locale).find((c) => c.slug === base.slug);
}

export function getLocalizedCategoryName(slugOrLegacy: string, locale: Locale): string {
  const canonical = getCategorySlug(slugOrLegacy);
  const cat = getLocalizedCategoryBySlug(canonical, locale);
  return cat?.name || slugOrLegacy;
}

export function getLocalizedSubcategoryLabel(categorySlug: string, subSlug: string, locale: Locale): string {
  const cat = getLocalizedCategoryBySlug(categorySlug, locale);
  const found = cat?.subcategories.find((s) => s.slug === subSlug);
  return found?.name || subSlug;
}
