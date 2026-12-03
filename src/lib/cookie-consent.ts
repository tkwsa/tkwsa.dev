// Cookie 同意の状態を localStorage に持つ。ブラウザ側（<script>）からだけ使う
export type CookieConsent = "granted" | "denied";

const STORAGE_KEY = "cookie-consent";
const CHANGE_EVENT = "cookie-consent-change";
const OPEN_EVENT = "cookie-consent-open";

declare global {
  interface WindowEventMap {
    [CHANGE_EVENT]: CustomEvent<CookieConsent | null>;
    [OPEN_EVENT]: CustomEvent<HTMLElement | null>;
  }
}

export const isCookieConsent = (
  value: string | null | undefined,
): value is CookieConsent => value === "granted" || value === "denied";

/** 未選択なら null。localStorage が使えない環境（ストレージ無効化など）も未選択扱い */
const getCookieConsent = (): CookieConsent | null => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isCookieConsent(value) ? value : null;
  } catch {
    return null;
  }
};

const notify = (consent: CookieConsent | null): void => {
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: consent }));
};

export const setCookieConsent = (consent: CookieConsent): void => {
  try {
    localStorage.setItem(STORAGE_KEY, consent);
  } catch {
    // 保存できなくても、このページ内では選択を反映する
  }
  notify(consent);
};

/**
 * 同意バナーを開き直す（プラポリの「Cookie settings」用）。
 * 保存済みの選択は Accept / Decline が押されるまで変えない
 */
export const openCookieSettings = (opener: HTMLElement | null): void => {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: opener }));
};

/** opener は開いた側の要素。閉じたときのフォーカスの戻り先に使う */
export const onOpenCookieSettings = (
  listener: (opener: HTMLElement | null) => void,
): void => {
  window.addEventListener(OPEN_EVENT, (event) => listener(event.detail));
};

/** 現在の同意状態で即座に 1 回呼び、以降は変わるたびに呼ぶ */
export const subscribeCookieConsent = (
  listener: (consent: CookieConsent | null) => void,
): void => {
  listener(getCookieConsent());
  window.addEventListener(CHANGE_EVENT, (event) => listener(event.detail));
};
