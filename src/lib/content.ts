import { type CollectionEntry, getCollection } from "astro:content";

export type Article = CollectionEntry<"articles"> & { publishedAt: Date };
export type Note = CollectionEntry<"notes">;

/** Zenn の published_at（JST）を Date にする */
const parsePublishedAt = (id: string, value: string | Date): Date => {
  // YAML が Date にした日付だけの値は UTC 0:00 なので、年月日を取り出して JST 0:00 に組み直す
  const text =
    typeof value === "string" ? value : value.toISOString().slice(0, 10);
  const [date, time = "00:00"] = text.split(" ");
  const parsed = new Date(`${date}T${time}:00+09:00`);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error(`articles/${id}: published_at が不正な日付 (${text})`);
  }
  return parsed;
};

/**
 * 公開済みの記事を新しい順で返す。
 * Zenn の予約投稿に合わせ、published_at が未来の記事はビルド時点では出さない
 */
export const getPublishedArticles = async (): Promise<Article[]> => {
  const now = Date.now();
  const entries = await getCollection("articles", ({ data }) => data.published);
  return entries
    .flatMap((entry) =>
      entry.data.published_at === undefined
        ? []
        : [
            {
              ...entry,
              publishedAt: parsePublishedAt(entry.id, entry.data.published_at),
            },
          ],
    )
    .filter((article) => article.publishedAt.getTime() <= now)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
};

/** 公開するメモを新しい順で返す */
export const getPublishedNotes = async (): Promise<Note[]> => {
  const entries = await getCollection("notes", ({ data }) => data.published);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
};

const DATE_FORMATTER = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** 2026.12.01 形式 */
export const formatDate = (date: Date): string =>
  DATE_FORMATTER.format(date).replaceAll("/", ".");
