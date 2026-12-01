export type UseItem = {
  name: string;
  url: string;
};

export type UseCategory = {
  category: string;
  items: readonly UseItem[];
};

export const USES: readonly UseCategory[] = [
  {
    category: "Terminal",
    items: [
      { name: "WezTerm", url: "https://wezterm.org/" },
      { name: "Zsh", url: "https://www.zsh.org/" },
    ],
  },
  {
    category: "Editor",
    items: [{ name: "Neovim", url: "https://neovim.io/" }],
  },
  {
    category: "Tooling",
    items: [
      { name: "mise", url: "https://mise.jdx.dev/" },
      { name: "Claude Code", url: "https://claude.com/claude-code" },
    ],
  },
];
