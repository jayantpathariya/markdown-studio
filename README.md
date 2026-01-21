# Markdown Studio

A minimalist, high-performance Markdown editor built for the modern web. Experience fluid writing with real-time preview, mathematical typesetting, and diagramming support.

![Markdown Studio Preview](https://placehold.co/1200x600/1e1e1e/ffffff?text=Markdown+Studio)

## Features

- **Distraction-Free Editor**: Clean interface designed for focus, effectively utilizing whitespace and typography.
- **Real-Time Preview**: Instant rendering of your content as you type.
- **Advanced Syntax Support**:
  - **Mathematical Typesetting**: Render complex LaTeX equations via $KaTeX$.
  - **Mermaid Diagrams**: Create flowcharts, sequence diagrams, and more.
  - **Code Highlighting**: Syntax highlighting for multiple programming languages.
- **Modern Tech Stack**: Built with Next.js 16, React 19, Tailwind CSS v4, and Zustand.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Technology Stack

- **Framework**: [Next.js](https://nextjs.org) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) & PostCSS
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev)
- **Markdown Processing**:
  - `react-markdown`
  - `remark-gfm` & `remark-math`
  - `rehype-katex`
  - `mermaid`
