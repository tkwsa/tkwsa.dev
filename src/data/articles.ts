export type ArticlePlatform = "Zenn" | "DEV Community" | "Speaker Deck";

export type Article = {
  title: string;
  url: string;
  platform: ArticlePlatform;
  /** ISO 8601 date (YYYY-MM-DD) */
  publishedAt: string;
};

/** 外部プラットフォームで公開した記事。新しい記事は配列に追加する */
const ARTICLES: readonly Article[] = [];

export const getSortedArticles = (): Article[] =>
  [...ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
