import { type CollectionEntry, getCollection } from "astro:content";
import { PROFILE } from "../data/profile";
import { getDevArticles } from "./devto";

export type Article = CollectionEntry<"articles"> & {
  publishedAt: Date;
  /** Zenn の記事 URL（GitHub 連携ではファイル名が slug になる） */
  url: string;
};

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
              url: `${PROFILE.zenn.url}/articles/${entry.id}`,
            },
          ],
    )
    .filter((article) => article.publishedAt.getTime() <= now)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
};

export type BlogPost = {
  title: string;
  url: string;
  publishedAt: Date;
  /** 掲載先。一覧のラベルに出す */
  source: "Zenn" | "DEV";
  /** 記事の言語（Zenn は日本語、DEV は英語） */
  lang: "ja" | "en";
  tag: string | undefined;
};

/** Zenn と DEV の公開済み記事を新しい順で返す */
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  const [articles, devArticles] = await Promise.all([
    getPublishedArticles(),
    getDevArticles(),
  ]);
  const zennPosts = articles.map(
    (article): BlogPost => ({
      title: article.data.title,
      url: article.url,
      publishedAt: article.publishedAt,
      source: "Zenn",
      lang: "ja",
      tag: article.data.topics[0],
    }),
  );
  const devPosts = devArticles.map(
    (article): BlogPost => ({
      title: article.title,
      url: article.url,
      publishedAt: article.publishedAt,
      source: "DEV",
      lang: "en",
      tag: article.tags[0],
    }),
  );
  return [...zennPosts, ...devPosts].sort(
    (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime(),
  );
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
