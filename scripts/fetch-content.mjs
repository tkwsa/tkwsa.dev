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

// 途中で失敗した clone や CONTENT_DIR の指定ミスで articles/ が無いと、記事 0 件のままビルドが通ってしまう
if (!existsSync(`${contentDir}/articles`)) {
  throw new Error(
    `${contentDir}/articles が無い。${DEFAULT_DIR} を消して取り直すか CONTENT_DIR を確認する`,
  );
}
