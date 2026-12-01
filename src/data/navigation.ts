export type NavItem = {
  label: string;
  href: string;
};

export const HEADER_NAV: readonly NavItem[] = [
  { label: "Blog", href: "/blog/" },
  { label: "Notes", href: "/notes/" },
  { label: "Projects", href: "/projects/" },
  { label: "About", href: "/about/" },
];

export const FOOTER_NAV: readonly NavItem[] = [
  { label: "Talks", href: "/talks/" },
  { label: "Uses", href: "/uses/" },
  { label: "RSS", href: "/rss.xml" },
];
