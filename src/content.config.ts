import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** engineering-blog の取得先。scripts/fetch-content.mjs と揃える */
const CONTENT_DIR =
  process.env["CONTENT_DIR"]?.trim() || ".content/engineering-blog";

/**
 * Zenn の GitHub 連携と同じ frontmatter をそのまま読む。
 * Zenn 側で解釈できなくなるため、独自フィールドは足さないこと。
 */
const articles = defineCollection({
  loader: glob({ pattern: "*.{md,mdx}", base: `${CONTENT_DIR}/articles` }),
  schema: z
    .object({
      title: z.string(),
      emoji: z.string(),
      type: z.enum(["tech", "idea"]),
      topics: z.array(z.string()).default([]),
      published: z.boolean(),
      /**
       * "YYYY-MM-DD" または "YYYY-MM-DD HH:mm"（JST）。
       * 引用符なしの日付だけは YAML が Date として読むので両方受ける
       */
      published_at: z
        .union([
          z.string().regex(/^\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?$/),
          z.date(),
        ])
        .optional(),
    })
    // Zenn は published_at 省略時に公開時刻を使うが、サイト側では日付が決められないので必須にする
    .refine((data) => !data.published || data.published_at !== undefined, {
      message: "published: true の記事には published_at を書くこと",
      path: ["published_at"],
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
