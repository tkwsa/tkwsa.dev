import { z } from "astro/zod";
import { PROFILE } from "../data/profile";

/** DEV Community のユーザー名。プロフィールのリンク（https://dev.to/{ユーザー名}）から取る */
const DEV_USERNAME = new URL(PROFILE.dev.url).pathname.replaceAll("/", "");

/** 公開 API の上限（1 ページ 1000 件）。それを超える数の記事は想定しない */
const API_URL = `https://dev.to/api/articles?username=${DEV_USERNAME}&per_page=1000`;

const FETCH_TIMEOUT_MS = 10_000;

const devArticleSchema = z.object({
  title: z.string(),
  // href にそのまま入れるので、DEV の https の URL だけ受ける
  url: z.url({ protocol: /^https$/, hostname: /^dev\.to$/ }),
  /** ISO 8601 */
  published_at: z.iso.datetime({ offset: true }),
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
    const items = z.array(z.unknown()).parse(await response.json());
    // 形式の合わない記事だけ落とす。1 件のせいで DEV の記事がまとめて消えないようにする
    return items.flatMap((item, index) => {
      const result = devArticleSchema.safeParse(item);
      if (!result.success) {
        console.warn(
          `[devto] ${index} 件目の記事の形式が想定と違うので飛ばす: ${result.error.message}`,
        );
        return [];
      }
      return [
        {
          title: result.data.title,
          url: result.data.url,
          publishedAt: new Date(result.data.published_at),
          tags: result.data.tag_list,
        },
      ];
    });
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
