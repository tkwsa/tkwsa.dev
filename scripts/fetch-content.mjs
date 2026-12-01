// engineering-blog リポジトリ（記事の実体）をビルド前に取得する。
// CONTENT_DIR が指定されていればそのディレクトリをそのまま使う（ローカルの clone で執筆中の確認用）。
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const REPO_URL = "https://github.com/tkwsa/engineering-blog.git";
const DEFAULT_DIR = ".content/engineering-blog";

const git = (args) => execFileSync("git", args, { stdio: "inherit" });

if (process.env.CONTENT_DIR) {
  const dir = resolve(process.env.CONTENT_DIR);
  if (!existsSync(dir)) {
    throw new Error(`CONTENT_DIR が存在しない: ${dir}`);
  }
  console.log(`[fetch-content] CONTENT_DIR を使用: ${dir}`);
} else if (existsSync(`${DEFAULT_DIR}/.git`)) {
  try {
    git(["-C", DEFAULT_DIR, "pull", "--ff-only", "--quiet"]);
  } catch {
    console.warn(
      "[fetch-content] pull に失敗。手元のコンテンツでビルドを続行する",
    );
  }
} else {
  git(["clone", "--depth", "1", "--quiet", REPO_URL, DEFAULT_DIR]);
}
