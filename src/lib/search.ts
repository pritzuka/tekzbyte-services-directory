import { entries, type Entry } from "../data/services";

/**
 * Filters the directory. Every word of the query must appear in a service's name, keywords,
 * summary or category. Unnamed slots have nothing to match, so any query hides them.
 */
export function filterEntries(query: string, categoryId?: string): Entry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return entries.filter((entry) => {
    if (categoryId && entry.category.id !== categoryId) return false;
    if (words.length === 0) return true;
    if (!entry.service) return false;
    const haystack = [
      entry.service.name,
      entry.service.summary,
      entry.category.name,
      ...(entry.service.keywords ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}
