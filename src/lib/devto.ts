import { z } from "astro/zod";

/** DEV Community のユーザー名。PROFILE.dev の URL と揃える */
const DEV_USERNAME = "tkwsa";

/** 公開 API の上限（1 ページ 1000 件）。それを超える数の記事は想定しない */
const API_URL = `https://dev.to/api/articles?username=${DEV_USERNAME}&per_page=1000`;

const FETCH_TIMEOUT_MS = 10_000;

const devArticleSchema = z.object({
  title: z.string(),
  url: z.string().url(),
  /** ISO 8601（UTC） */
  published_at: z.string().datetime(),
  tag_list: z.array(z.string()),
});

export type DevArticle = {
  title: string;
  url: string;
  publishedAt: Date;
  tags: readonly string[];
};

const fetchDevArticles = async (): Promise<DevArticle[]> => {
  try {
    const response = await fetch(API_URL, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const articles = z.array(devArticleSchema).parse(await response.json());
    return articles.map((article) => ({
      title: article.title,
      url: article.url,
      publishedAt: new Date(article.published_at),
      tags: article.tag_list,
    }));
  } catch (error) {
    // DEV が落ちていてもサイトの更新は止めない。DEV の記事は次のビルドで戻る
    console.warn(
      `[devto] 記事一覧を取得できなかったので DEV の記事なしで続行する: ${String(error)}`,
    );
    return [];
  }
};

let cache: Promise<DevArticle[]> | undefined;

/** 公開済みの DEV の記事。1 回のビルドで API を叩くのは 1 回だけにする */
export const getDevArticles = (): Promise<DevArticle[]> => {
  cache ??= fetchDevArticles();
  return cache;
};
