export type Talk = {
  title: string;
  event: string;
  /** YYYY-MM-DD */
  date: string;
  /** Speaker Deck などのスライド URL */
  url: string;
};

/** 登壇・LT。新しいものを配列に追加する */
export const TALKS: readonly Talk[] = [];
