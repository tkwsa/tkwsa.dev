import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { PROFILE } from "../data/profile";
import { getBlogPosts } from "../lib/content";

export const GET: APIRoute = async ({ site }) => {
  if (site === undefined) {
    throw new Error("astro.config の site が未設定");
  }
  // トップページの Blog と同じ一覧（Zenn と DEV）を流す
  const posts = await getBlogPosts();
  return rss({
    title: "tkwsa.dev",
    description: PROFILE.bio,
    site,
    items: posts.map((post) => ({
      title: post.title,
      link: post.url,
      pubDate: post.publishedAt,
      categories: [...post.tags],
    })),
  });
};
