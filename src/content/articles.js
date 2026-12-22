import { PART_ONE } from './articles-part1.js';
import { PART_TWO } from './articles-part2.js';
import { PART_GOLD } from './articles-gold.js';

// gold first: it is the writing most people arrive for
export const ARTICLES = [...PART_GOLD, ...PART_ONE, ...PART_TWO];

export const bySlug = (slug) => ARTICLES.find((a) => a.slug === slug);
