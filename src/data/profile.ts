export type SocialLink = {
  label: string;
  url: string;
};

export type Profile = {
  name: string;
  role: string;
  bio: string;
  skills: readonly string[];
  github: SocialLink;
  zenn: SocialLink;
  dev: SocialLink;
};

export const PROFILE: Profile = {
  name: "tkwsa",
  role: "Software Engineer / Site Reliability Engineer",
  bio: "I build and run web products end to end: Next.js, Astro, and GraphQL on GCP, analytics with dbt and BigQuery, and lately SRE work with Terraform, SLOs, and AI agents. I like building tools that make people's lives even 1% better.",
  skills: [
    "TypeScript",
    "Next.js",
    "React",
    "Astro",
    "GraphQL",
    "Prisma",
    "PostgreSQL",
    "GCP",
    "Terraform",
    "BigQuery",
    "dbt",
    "Grafana",
    "Cloudflare",
    "Vercel",
    "SRE",
    "AI Agents",
  ],
  github: { label: "GitHub", url: "https://github.com/tkwsa" },
  zenn: { label: "Zenn", url: "https://zenn.dev/tkwsa" },
  dev: { label: "DEV", url: "https://dev.to/tkwsa" },
};

/** トップページ冒頭に並べる外部リンク */
export const PROFILE_LINKS: readonly SocialLink[] = [
  PROFILE.github,
  PROFILE.zenn,
  PROFILE.dev,
  { label: "RSS", url: "/rss.xml" },
];
