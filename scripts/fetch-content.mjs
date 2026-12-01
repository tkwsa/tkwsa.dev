// engineering-blog リポジトリ（記事の実体）をビルド前に取得する。
// CONTENT_DIR が指定されていればそのディレクトリをそのまま使う（ローカルの clone で執筆中の確認用）。
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const REPO_URL = "https://github.com/tkwsa/engineering-blog.git";
const DEFAULT_DIR = ".content/engineering-blog";
// Zenn の GitHub 連携は記事画像をリポジトリ直下の images/ に置き /images/xxx.png で参照する
const PUBLIC_IMAGES_DIR = "public/images";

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
  git(["clone", "--depth", "1", "--quiet", REPO_URL, DEFAULT_DIR]);
}

rmSync(PUBLIC_IMAGES_DIR, { recursive: true, force: true });
if (existsSync(`${contentDir}/images`)) {
  cpSync(`${contentDir}/images`, PUBLIC_IMAGES_DIR, { recursive: true });
}
