"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ViewMode = "split" | "editor" | "preview";
export type Theme = "dark" | "light";

interface EditorState {
  content: string;
  theme: Theme;
  viewMode: ViewMode;
  scrollSync: boolean;
  scrollPosition: number;

  // Actions
  setContent: (content: string) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setViewMode: (mode: ViewMode) => void;
  setScrollSync: (enabled: boolean) => void;
  setScrollPosition: (position: number) => void;
}

const DEFAULT_CONTENT = `# Welcome to Markdown Studio

Start typing your markdown here...

## Features

- **Live Preview** - See your changes in real-time
- **Dark/Light Theme** - Toggle between themes
- **View Modes** - Editor, Preview, or Split view
- **Export** - Download as HTML
- **Scroll Sync** - Editor and preview scroll together
- **Math (KaTeX)** - Write beautiful equations
- **Diagrams (Mermaid)** - Create flowcharts and diagrams

## Code Block

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Math with KaTeX

Inline math: $E = mc^2$

Block math:

$$
\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}
$$

The quadratic formula:

$$
x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}
$$

## Mermaid Diagram

\`\`\`mermaid
graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> B
\`\`\`

## Task List

- [x] Create markdown editor
- [x] Add live preview
- [x] Add KaTeX support
- [x] Add Mermaid diagrams
- [ ] Share with the world

> "The only way to do great work is to love what you do." - Steve Jobs

---

Happy writing! ✨
`;

export const useEditorStore = create<EditorState>()(
  persist(
    (set) => ({
      content: DEFAULT_CONTENT,
      theme: "dark",
      viewMode: "split",
      scrollSync: true,
      scrollPosition: 0,

      setContent: (content) => set({ content }),
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "dark" ? "light" : "dark",
        })),
      setViewMode: (viewMode) => set({ viewMode }),
      setScrollSync: (scrollSync) => set({ scrollSync }),
      setScrollPosition: (scrollPosition) => set({ scrollPosition }),
    }),
    {
      name: "markdown-studio-storage",
      partialize: (state) => ({
        content: state.content,
        theme: state.theme,
        viewMode: state.viewMode,
        scrollSync: state.scrollSync,
      }),
    }
  )
);
