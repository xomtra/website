// Examples: src/content/examples/<id>.yaml. Drafts show only in `astro dev`.
import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "../config";

export type Example = CollectionEntry<"examples">;
export const TOPICS = ["weekly", "energy", "relations", "anomalies", "history"] as const;
// Home page swaps "Questions people ask" for examples from this many on.
export const HOME_MIN = 3;

export async function allExamples(): Promise<Example[]> {
  const all = await getCollection("examples", (e) => import.meta.env.DEV || !e.data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.taken.getTime() - a.data.taken.getTime() || a.id.localeCompare(b.id));
}

export const imageFor = (e: Example, lang: Lang) => e.data.image_by_lang?.[lang] ?? e.data.image;
