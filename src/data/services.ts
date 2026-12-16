export type Service = {
  name: string;
  description: string;
  /** 公開しているサイト。GitHub のリポジトリではなく、動いているものを置く */
  url: string;
};

export const SERVICES: readonly Service[] = [
  {
    name: "tasuki",
    description: "Slack workflows defined in YAML, with a browser demo",
    url: "https://tasuki.tkwsa.dev",
  },
  {
    name: "wanoiro",
    description: "Color samples for traditional Japanese palettes and themes",
    url: "https://wanoiro.tkwsa.dev",
  },
  {
    name: "hotaru",
    description: "Watch service traffic flow as light in a browser demo",
    url: "https://hotaru.tkwsa.dev",
  },
];
