import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** engineering-blog の取得先。scripts/fetch-content.mjs と揃える */
const CONTENT_DIR = process.env["CONTENT_DIR"] ?? ".content/engineering-blog";

/**
 * Zenn の GitHub 連携と同じ frontmatter をそのまま読む。
 * Zenn 側で解釈できなくなるため、独自フィールドは足さないこと。
 */
const articles = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: `${CONTENT_DIR}/articles` }),
  schema: z.object({
    title: z.string(),
    emoji: z.string(),
    type: z.enum(["tech", "idea"]),
    topics: z.array(z.string()).default([]),
    published: z.boolean(),
    /** "YYYY-MM-DD" または "YYYY-MM-DD HH:mm"（JST） */
    published_at: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?$/)
      .optional(),
  }),
});

/** tkwsa.dev だけに載せる短い技術メモ・TIL */
const notes = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: `${CONTENT_DIR}/notes` }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    published: z.boolean().default(true),
  }),
});

export const collections = { articles, notes };
