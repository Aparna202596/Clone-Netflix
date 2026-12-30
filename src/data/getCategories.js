import { titles, categories } from './movies'

export function getCategories(type) {
  return categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => item.type === type),
    }))
    .filter((category) => category.items.length > 0)
}

export const newest = titles.filter((item) => item.year === 2026)