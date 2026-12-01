export type SocialLink = {
  label: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  links: readonly SocialLink[];
};

export const PROFILE: Profile = {
  name: "tkwsa",
  bio: "Software engineer.",
  links: [{ label: "GitHub", url: "https://github.com/tkwsa" }],
};
