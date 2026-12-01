import { type CollectionEntry, getCollection } from "astro:content";

export type Article = CollectionEntry<"articles"> & { publishedAt: Date };
export type Note = CollectionEntry<"notes">;

/** Zenn の published_at（JST）を Date にする */
const parsePublishedAt = (value: string): Date => {
  const [date, time = "00:00"] = value.split(" ");
  return new Date(`${date}T${time}:00+09:00`);
};

/** 公開済みかつ公開日のある記事を新しい順で返す */
export const getPublishedArticles = async (): Promise<Article[]> => {
  const entries = await getCollection(
    "articles",
    ({ data }) => data.published && data.published_at !== undefined,
  );
  return entries
    .flatMap((entry) =>
      entry.data.published_at === undefined
        ? []
        : [
            {
              ...entry,
              publishedAt: parsePublishedAt(entry.data.published_at),
            },
          ],
    )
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
