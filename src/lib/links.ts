type ExternalLinkAttrs = {
  target?: "_blank";
  rel?: "noopener noreferrer";
};

/** 外部サイトへのリンクだけ新しいタブで開く属性を返す。<a {...externalLinkAttrs(href)}> で使う */
export const externalLinkAttrs = (href: string): ExternalLinkAttrs =>
  /^https?:\/\//.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
