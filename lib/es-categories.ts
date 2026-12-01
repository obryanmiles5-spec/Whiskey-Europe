import { EsCategorySilo } from './es-types';
import { ES_CATEGORIES_PART1 } from './es-categories-part1';
import { ES_CATEGORIES_PART2 } from './es-categories-part2';

export const ES_CATEGORIES: EsCategorySilo[] = [
  ...ES_CATEGORIES_PART1,
  ...ES_CATEGORIES_PART2,
];

export function getEsCategoryBySlug(slug: string): EsCategorySilo | undefined {
  return ES_CATEGORIES.find((c) => c.slug === slug);
}
