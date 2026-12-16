export type Project = {
  name: string;
  description: string;
  url: string;
};

export const PROJECTS: readonly Project[] = [
  {
    name: "dotfiles",
    description: "Cross-platform development environment",
    url: "https://github.com/tkwsa/dotfiles",
  },
  {
    name: "task-system",
    description: "Personal task management",
    url: "https://github.com/tkwsa/task-system",
  },
  {
    name: "wanoiro",
    description: "A palette of traditional Japanese colors",
    url: "https://github.com/tkwsa/wanoiro",
  },
  {
    name: "tasuki",
    description: "Slack workflows defined in YAML, with a web UI",
    url: "https://github.com/tkwsa/tasuki",
  },
  {
    name: "hotaru",
    description:
      "Service-to-service communication as flowing particles of light",
    url: "https://github.com/tkwsa/hotaru",
  },
];
