"use client";

import { forwardRef, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { useEditorStore } from "@/store/editor-store";
import { MermaidDiagram } from "./mermaid";
import "katex/dist/katex.min.css";

interface PreviewProps {
  onScroll?: (scrollPercentage: number) => void;
}

// Minimalist One Dark / Github inspired themes tailored for OKLCH palette
const customDarkTheme: { [key: string]: React.CSSProperties } = {
  'code[class*="language-"]': {
    color: "#e6e6e6",
    background: "none",
    fontFamily: "var(--font-mono)",
    fontSize: "0.875rem",
    textAlign: "left",
    whiteSpace: "pre",
    wordSpacing: "normal",
    wordBreak: "normal",
    wordWrap: "normal",
    lineHeight: "1.7",
    tabSize: 2,
  },
  'pre[class*="language-"]': {
    color: "#e6e6e6",
    background: "none",
  },
  comment: { color: "#787878", fontStyle: "italic" },
  punctuation: { color: "#999" },
  property: { color: "#e06c75" }, // Red/Pink
  tag: { color: "#e06c75" },
  boolean: { color: "#d19a66" }, // Orange
  number: { color: "#d19a66" },
  constant: { color: "#d19a66" },
  symbol: { color: "#56b6c2" }, // Cyan
  selector: { color: "#c678dd" }, // Purple
  "attr-name": { color: "#d19a66" },
  string: { color: "#98c379" }, // Green
  char: { color: "#98c379" },
  builtin: { color: "#61afef" }, // Blue
  operator: { color: "#56b6c2" },
  entity: { color: "#d19a66" },
  url: { color: "#56b6c2" },
  variable: { color: "#e06c75" },
  function: { color: "#61afef" },
  keyword: { color: "#c678dd" },
  regex: { color: "#98c379" },
};

const customLightTheme: { [key: string]: React.CSSProperties } = {
  'code[class*="language-"]': {
    color: "#24292f",
    background: "none",
    fontFamily: "var(--font-mono)",
    fontSize: "0.875rem",
    textAlign: "left",
    whiteSpace: "pre",
    wordSpacing: "normal",
    wordBreak: "normal",
    wordWrap: "normal",
    lineHeight: "1.7",
    tabSize: 2,
  },
  'pre[class*="language-"]': {
    color: "#24292f",
    background: "none",
  },
  comment: { color: "#6e7781", fontStyle: "italic" },
  punctuation: { color: "#24292f" },
  property: { color: "#0550ae" },
  tag: { color: "#116329" },
  boolean: { color: "#0550ae" },
  number: { color: "#0550ae" },
  constant: { color: "#0550ae" },
  symbol: { color: "#0550ae" },
  selector: { color: "#116329" },
  "attr-name": { color: "#0550ae" },
  string: { color: "#0a3069" },
  char: { color: "#0a3069" },
  builtin: { color: "#953800" },
  operator: { color: "#cf222e" },
  entity: { color: "#953800" },
  url: { color: "#0a3069" },
  variable: { color: "#953800" },
  function: { color: "#8250df" },
  keyword: { color: "#cf222e" },
  regex: { color: "#0a3069" },
};

export const Preview = forwardRef<HTMLDivElement, PreviewProps>(
  function Preview({ onScroll }, ref) {
    const { content, theme, scrollSync } = useEditorStore();

    const handleScroll = useCallback(
      (e: React.UIEvent<HTMLDivElement>) => {
        if (!scrollSync) return;

        const target = e.currentTarget;
        const { scrollTop, scrollHeight, clientHeight } = target;
        const scrollPercentage = scrollTop / (scrollHeight - clientHeight);
        onScroll?.(scrollPercentage);
      },
      [scrollSync, onScroll]
    );

    const CodeBlock = useCallback(
      ({
        className,
        children,
        ...props
      }: React.ComponentPropsWithoutRef<"code"> & { inline?: boolean }) => {
        const match = /language-(\w+)/.exec(className || "");
        const language = match ? match[1] : "";
        const inline = !match;
        const codeContent = String(children).replace(/\n$/, "");

        // Handle Mermaid diagrams
        if (language === "mermaid") {
          return <MermaidDiagram chart={codeContent} />;
        }

        if (inline) {
          return (
            <code
              className="font-mono text-[0.9em] bg-bg-tertiary px-1.5 py-0.5 rounded text-accent font-medium"
              {...props}
            >
              {children}
            </code>
          );
        }

        return (
          <div className="relative my-6 rounded-md overflow-hidden bg-bg-tertiary w-full">
            <SyntaxHighlighter
              style={theme === "dark" ? customDarkTheme : customLightTheme}
              language={language}
              PreTag="div"
              customStyle={{
                margin: 0,
                padding: "1.25rem",
                background: "transparent",
                fontSize: "0.875rem",
              }}
              codeTagProps={{
                style: {
                  fontFamily: "var(--font-mono)",
                },
              }}
            >
              {codeContent}
            </SyntaxHighlighter>
          </div>
        );
      },
      [theme]
    );

    return (
      <div
        ref={ref}
        onScroll={handleScroll}
        className="h-full overflow-y-auto overflow-x-hidden bg-bg-primary"
      >
        <article className="p-4 md:p-8 max-w-3xl mx-auto text-text-primary text-base leading-relaxed animate-fade-in">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex]}
            components={{
              code: CodeBlock,
              h1: ({ children }) => (
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-8 mb-6 text-text-primary">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight mt-10 mb-4 text-text-primary border-b border-border-subtle pb-2">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-xl font-semibold mt-8 mb-3 text-text-primary">
                  {children}
                </h3>
              ),
              h4: ({ children }) => (
                <h4 className="text-lg font-medium mt-6 mb-3 text-text-primary">
                  {children}
                </h4>
              ),
              p: ({ children }) => (
                <p className="leading-7 my-4 text-text-secondary">{children}</p>
              ),
              a: ({ href, children }) => (
                <a
                  href={href}
                  className="text-accent hover:text-accent-hover underline decoration-2 decoration-accent/30 hover:decoration-accent underline-offset-2 transition-all"
                >
                  {children}
                </a>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-text-primary">
                  {children}
                </strong>
              ),
              em: ({ children }) => (
                <em className="italic text-text-primary">{children}</em>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-accent pl-6 py-1 my-6 text-text-secondary italic bg-bg-secondary/50 rounded-r-lg">
                  {children}
                </blockquote>
              ),
              ul: ({ children }) => (
                <ul className="pl-6 my-4 list-disc marker:text-accent/60 space-y-2">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="pl-6 my-4 list-decimal marker:text-accent/60 space-y-2">
                  {children}
                </ol>
              ),
              li: ({ children }) => <li className="pl-2">{children}</li>,
              hr: () => <hr className="border-none h-px bg-border my-10" />,
              pre: ({ children }) => <pre className="my-6">{children}</pre>,
              table: ({ children }) => (
                <div className="overflow-x-auto my-8 border border-border-subtle rounded-lg">
                  <table className="w-full border-collapse text-sm">
                    {children}
                  </table>
                </div>
              ),
              th: ({ children }) => (
                <th className="border-b border-border-subtle px-4 py-3 text-left bg-bg-secondary/50 font-semibold text-text-primary">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border-b border-border-subtle px-4 py-3 text-left last:border-0">
                  {children}
                </td>
              ),
              img: ({ src, alt }) => (
                <img
                  src={src}
                  alt={alt}
                  className="max-w-full rounded-lg my-8 shadow-md border border-border-subtle"
                />
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </article>
      </div>
    );
  }
);
