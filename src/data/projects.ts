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
];
