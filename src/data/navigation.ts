export type NavItem = {
  label: string;
  href: string;
};

export type HomeSectionMeta = {
  /** トップページ内の見出しの id。ヘッダーのアンカー（/#id）の飛び先 */
  id: string;
  title: string;
  description: string;
};

/** トップページのセクション。並び順がヘッダーの並び順になる（ページ内の並びは index.astro 側で揃える） */
export const SECTIONS = {
  blog: {
    id: "blog",
    title: "Blog",
    description: "Technical articles on Zenn (Japanese) and DEV (English)",
  },
  projects: {
    id: "projects",
    title: "Projects",
    description: "Side projects, OSS, and developer tools",
  },
  services: {
    id: "services",
    title: "Services",
    description: "Things I run that you can open in a browser",
  },
  talks: {
    id: "talks",
    title: "Talks",
    description: "Talks, lightning talks, and slides",
  },
  uses: {
    id: "uses",
    title: "Uses",
    description: "Development environment and tools",
  },
} as const satisfies Record<string, HomeSectionMeta>;

export const HEADER_NAV: readonly NavItem[] = Object.values(SECTIONS).map(
  (section) => ({ label: section.title, href: `/#${section.id}` }),
);
