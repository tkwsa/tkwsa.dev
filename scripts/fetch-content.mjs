// engineering-blog リポジトリ（Zenn 記事の原稿）をビルド前に取得する。記事一覧の frontmatter だけ読む。
// CONTENT_DIR が指定されていればそのディレクトリをそのまま使う（ローカルの clone で執筆中の確認用）。
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const REPO_URL = "https://github.com/tkwsa/engineering-blog.git";
const DEFAULT_DIR = ".content/engineering-blog";

const git = (args) => execFileSync("git", args, { stdio: "inherit" });

const contentDirEnv = process.env.CONTENT_DIR?.trim();
const contentDir = contentDirEnv ? resolve(contentDirEnv) : DEFAULT_DIR;

if (contentDirEnv) {
  if (!existsSync(contentDir)) {
    throw new Error(`CONTENT_DIR が存在しない: ${contentDir}`);
  }
  console.log(`[fetch-content] CONTENT_DIR を使用: ${contentDir}`);
} else if (existsSync(`${DEFAULT_DIR}/.git`)) {
  try {
    git(["-C", DEFAULT_DIR, "pull", "--ff-only", "--quiet"]);
  } catch {
    console.warn(
      "[fetch-content] pull に失敗。手元のコンテンツでビルドを続行する",
    );
  }
} else {
  // サイトが読むのは articles/ の frontmatter だけなので、画像などは取らない
  git([
    "clone",
    "--depth",
    "1",
    "--filter=blob:none",
    "--sparse",
    "--quiet",
    REPO_URL,
    DEFAULT_DIR,
  ]);
  git(["-C", DEFAULT_DIR, "sparse-checkout", "set", "articles"]);
}
