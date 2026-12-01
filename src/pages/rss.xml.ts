import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { PROFILE } from "../data/profile";
import { getPublishedArticles } from "../lib/content";

export const GET: APIRoute = async ({ site }) => {
  if (site === undefined) {
    throw new Error("astro.config の site が未設定");
  }
  const articles = await getPublishedArticles();
  return rss({
    title: "tkwsa.dev",
    description: PROFILE.bio,
    site,
    items: articles.map((article) => ({
      title: article.data.title,
      link: `/blog/${article.id}/`,
      pubDate: article.publishedAt,
      categories: article.data.topics,
    })),
  });
};
