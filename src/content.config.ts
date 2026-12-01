// Blog posts: src/content/blog/<lang>/<id>.md, edited in Pages CMS (.pages.yml) or by hand.
// The same <id> in several language folders makes those files translations of one post.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    kind: z.enum(["news", "article"]).default("news"),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    image_alt: z.string().optional(),
  }),
});

// Examples: src/content/examples/<id>.yaml, one file with every language (see README.md there).
const perLang = z.object({ en: z.string().min(1), de: z.string().min(1), cs: z.string().min(1), pl: z.string().min(1), nl: z.string().min(1) });
const lang = z.enum(["en", "de", "cs", "pl", "nl"]);
const examples = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/examples" }),
  schema: z.object({
    image: z.string().regex(/^\/media\/examples\/[a-z0-9-]+\.webp$/),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    image_by_lang: z.partialRecord(lang, z.string().regex(/^\/media\/examples\/[a-z0-9-]+\.webp$/)).optional(),
    shot_lang: lang,
    topic: z.enum(["weekly", "energy", "relations", "anomalies", "history"]),
    client: z.enum(["Claude Desktop", "Claude Code", "Claude.ai"]),
    xomtra: z.string().regex(/^\d+\.\d+\.\d+$/),
    tools: z.array(z.string().regex(/^[a-z_]+$/)).min(1),
    taken: z.coerce.date(),
    order: z.number().int().default(100),
    draft: z.boolean().default(false),
    // true when the question text differs from the screenshot (e.g. a brand name replaced)
    question_edited: z.boolean().default(false),
    question: perLang,
    comment: perLang,
    alt: perLang,
  }),
});

export const collections = { blog, examples };
