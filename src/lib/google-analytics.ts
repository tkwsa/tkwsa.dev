// GA4 の読み込みと停止。Cookie 同意が granted のときだけ gtag.js を読み込む
import { PUBLIC_GA_MEASUREMENT_ID } from "astro:env/client";

/** 測定 ID はビルド時に埋め込まれる。未設定のビルド（ローカル・Preview）では GA も同意 UI も出さない */
export const GA_MEASUREMENT_ID = PUBLIC_GA_MEASUREMENT_ID;

type GtagCommand = ["js", Date] | ["config", string];

declare global {
  interface Window {
    dataLayer: IArguments[];
  }
}

const GA_COOKIE_PATTERN = /^_ga(_.+)?$/;
const DISABLE_FLAG = `ga-disable-${GA_MEASUREMENT_ID}`;

let loaded = false;

// gtag.js は配列ではなく arguments オブジェクトの push を前提にしているので、公式スニペットどおりに書く
function gtag(..._command: GtagCommand): void {
  // biome-ignore lint/complexity/noArguments: gtag.js が arguments オブジェクトを要求する
  window.dataLayer.push(arguments);
}

export const loadGoogleAnalytics = (): void => {
  if (!GA_MEASUREMENT_ID) return;
  // 一度止めたあとに再同意された場合に備えて、停止フラグを外す
  Reflect.set(window, DISABLE_FLAG, false);
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  gtag("js", new Date());
  gtag("config", GA_MEASUREMENT_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.append(script);
};

/** ドメイン指定なしと、ホスト名の各親ドメイン（a.b.example → .a.b.example, .b.example, .example） */
const cookieDomainCandidates = (hostname: string): (string | null)[] => {
  const labels = hostname.split(".");
  return [null, ...labels.map((_, i) => `.${labels.slice(i).join(".")}`)];
};

/** 同意が撤回されたら以降の送信を止め、GA の Cookie（_ga, _ga_*）を消す */
export const stopGoogleAnalytics = (): void => {
  if (!GA_MEASUREMENT_ID) return;
  Reflect.set(window, DISABLE_FLAG, true);

  const expired = "expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0]?.trim() ?? "")
    .filter((name) => GA_COOKIE_PATTERN.test(name));
  // GA（cookie_domain: auto）がどのドメインに置いたかは分からないので、候補すべてで消す
  for (const name of names) {
    for (const domain of cookieDomainCandidates(location.hostname)) {
      // Cookie Store API は古い Safari / Firefox で使えないため document.cookie で消す
      // biome-ignore lint/suspicious/noDocumentCookie: 互換性のため
      document.cookie = `${name}=; ${expired}${domain ? `; domain=${domain}` : ""}`;
    }
  }
};
