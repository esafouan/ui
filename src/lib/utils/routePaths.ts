import { getCollection } from "astro:content";
import { getArticlesForCategory, getArticlesForSubcategory } from "@/config/categories";
import { getLocalizedCategories } from "@/i18n/categories";
import type { Locale } from "@/i18n/locales";
import { isPrintableForLocale, isPrintablePublished } from "@/lib/utils/contentFilters";
import { getCategorySlug } from "@/lib/utils/categoryMap";

/**
 * Generates static route definitions for articles, print views, and subcategories for a locale.
 */
export async function buildCategorySlugProps(locale: Locale, isDev: boolean) {
  const printables = await getCollection("printables", ({ data }) =>
    (data.lang || "en") === locale && (isDev || isPrintablePublished(data))
  );
  const categories = getLocalizedCategories(locale);

  const articlePaths = printables.map((item) => {
    const categorySlug = getCategorySlug(item.data.category);
    return {
      category: categorySlug,
      slug: item.data.slug,
      props: {
        pageType: "article" as const,
        locale,
        item,
      },
    };
  });

  const printPaths = printables.map((item) => {
    const categorySlug = getCategorySlug(item.data.category);
    return {
      category: categorySlug,
      slug: `${item.data.slug}/print`,
      props: {
        pageType: "print" as const,
        locale,
        item,
      },
    };
  });

  const subcategoryPaths: Array<{
    category: string;
    slug: string;
    props: {
      pageType: "subcategory";
      locale: Locale;
      category: ReturnType<typeof getLocalizedCategories>[number];
      subcategory: ReturnType<typeof getLocalizedCategories>[number]["subcategories"][number];
      articles: typeof printables;
      allPrintables: typeof printables;
      otherSubcategories: ReturnType<typeof getLocalizedCategories>[number]["subcategories"];
    };
  }> = [];

  for (const cat of categories) {
    const catArticles = getArticlesForCategory(cat.slug, printables);
    for (const sub of cat.subcategories) {
      const subArticles = getArticlesForSubcategory(sub.slug, catArticles);

      subcategoryPaths.push({
        category: cat.slug,
        slug: sub.slug,
        props: {
          pageType: "subcategory",
          locale,
          category: cat,
          subcategory: sub,
          articles: subArticles,
          allPrintables: printables,
          otherSubcategories: cat.subcategories.filter((s) => s.slug !== sub.slug),
        },
      });
    }
  }

  return [...articlePaths, ...printPaths, ...subcategoryPaths];
}

/**
 * Generates static props for localized category index pages.
 */
export async function buildCategoryIndexProps(locale: Locale, isDev: boolean) {
  const categories = getLocalizedCategories(locale);
  const allPrintables = await getCollection("printables", ({ data }) =>
    isDev ? (data.lang || "en") === locale : isPrintableForLocale(data, locale)
  );

  return categories.map((cat) => ({
    categorySlug: cat.slug,
    props: {
      locale,
      category: cat,
      articles: getArticlesForCategory(cat.slug, allPrintables),
      allPrintables,
    },
  }));
}
