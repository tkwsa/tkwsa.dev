// Cookie 同意の状態を localStorage に持つ。ブラウザ側（<script>）からだけ使う
export type CookieConsent = "granted" | "denied";

const STORAGE_KEY = "cookie-consent";
const CHANGE_EVENT = "cookie-consent-change";

declare global {
  interface WindowEventMap {
    [CHANGE_EVENT]: CustomEvent<CookieConsent | null>;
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

/** 選択を取り消してバナーを出し直す（プラポリの「Cookie settings」用） */
export const resetCookieConsent = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 何もしない
  }
  notify(null);
};

/** 現在の同意状態で即座に 1 回呼び、以降は変わるたびに呼ぶ */
export const subscribeCookieConsent = (
  listener: (consent: CookieConsent | null) => void,
): void => {
  listener(getCookieConsent());
  window.addEventListener(CHANGE_EVENT, (event) => listener(event.detail));
};
