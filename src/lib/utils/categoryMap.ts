export function getCategoryUrl(category: string): string {
  if (!category) return '/';
  const c = category.toLowerCase();
  
  if (c.includes('blanket')) return '/crochet-baby-blankets';
  if (c.includes('clothes') || c.includes('cardigan') || c.includes('sweater')) return '/crochet-baby-clothes';
  if (c.includes('shoe') || c.includes('bootie')) return '/crochet-baby-shoes';
  if (c.includes('hat') || c.includes('beanie')) return '/crochet-baby-hats';
  
  // Default to homepage for unknown categories
  return '/';
}

export function getCategoryName(category: string): string {
  if (!category) return 'Patterns';
  const c = category.toLowerCase();
  
  if (c.includes('blanket')) return 'Baby Blankets';
  if (c.includes('clothes') || c.includes('cardigan') || c.includes('sweater')) return 'Baby Clothes';
  if (c.includes('shoe') || c.includes('bootie')) return 'Baby Shoes';
  if (c.includes('hat') || c.includes('beanie')) return 'Baby Hats';
  
  return 'Patterns';
}
