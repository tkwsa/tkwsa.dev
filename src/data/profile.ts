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
};

export const PROFILE: Profile = {
  name: "tkwsa",
  role: "Software Engineer / Site Reliability Engineer",
  bio: "Interested in reliability, platform engineering, developer experience, and AI automation.",
  skills: ["GCP", "SRE", "AI Agents", "Astro"],
  github: { label: "GitHub", url: "https://github.com/tkwsa" },
};
