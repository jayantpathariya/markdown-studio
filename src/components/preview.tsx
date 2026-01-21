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

// Custom theme without background colors on tokens
const customDarkTheme: { [key: string]: React.CSSProperties } = {
  'code[class*="language-"]': {
    color: "#c9d1d9",
    background: "none",
    fontFamily: "var(--font-mono)",
    fontSize: "0.875rem",
    textAlign: "left",
    whiteSpace: "pre",
    wordSpacing: "normal",
    wordBreak: "normal",
    wordWrap: "normal",
    lineHeight: "1.6",
    tabSize: 2,
  },
  'pre[class*="language-"]': {
    color: "#c9d1d9",
    background: "none",
  },
  comment: { color: "#8b949e" },
  prolog: { color: "#8b949e" },
  doctype: { color: "#8b949e" },
  cdata: { color: "#8b949e" },
  punctuation: { color: "#c9d1d9" },
  property: { color: "#79c0ff" },
  tag: { color: "#7ee787" },
  boolean: { color: "#79c0ff" },
  number: { color: "#79c0ff" },
  constant: { color: "#79c0ff" },
  symbol: { color: "#79c0ff" },
  deleted: { color: "#ffa198" },
  selector: { color: "#7ee787" },
  "attr-name": { color: "#79c0ff" },
  string: { color: "#a5d6ff" },
  char: { color: "#a5d6ff" },
  builtin: { color: "#ffa657" },
  inserted: { color: "#7ee787" },
  operator: { color: "#c9d1d9" },
  entity: { color: "#ffa657", cursor: "help" },
  url: { color: "#a5d6ff" },
  variable: { color: "#ffa657" },
  atrule: { color: "#79c0ff" },
  "attr-value": { color: "#a5d6ff" },
  function: { color: "#d2a8ff" },
  "class-name": { color: "#ffa657" },
  keyword: { color: "#ff7b72" },
  regex: { color: "#a5d6ff" },
  important: { color: "#ff7b72", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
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
    lineHeight: "1.6",
    tabSize: 2,
  },
  'pre[class*="language-"]': {
    color: "#24292f",
    background: "none",
  },
  comment: { color: "#6e7781" },
  prolog: { color: "#6e7781" },
  doctype: { color: "#6e7781" },
  cdata: { color: "#6e7781" },
  punctuation: { color: "#24292f" },
  property: { color: "#0550ae" },
  tag: { color: "#116329" },
  boolean: { color: "#0550ae" },
  number: { color: "#0550ae" },
  constant: { color: "#0550ae" },
  symbol: { color: "#0550ae" },
  deleted: { color: "#82071e" },
  selector: { color: "#116329" },
  "attr-name": { color: "#0550ae" },
  string: { color: "#0a3069" },
  char: { color: "#0a3069" },
  builtin: { color: "#953800" },
  inserted: { color: "#116329" },
  operator: { color: "#24292f" },
  entity: { color: "#953800", cursor: "help" },
  url: { color: "#0a3069" },
  variable: { color: "#953800" },
  atrule: { color: "#0550ae" },
  "attr-value": { color: "#0a3069" },
  function: { color: "#8250df" },
  "class-name": { color: "#953800" },
  keyword: { color: "#cf222e" },
  regex: { color: "#0a3069" },
  important: { color: "#cf222e", fontWeight: "bold" },
  bold: { fontWeight: "bold" },
  italic: { fontStyle: "italic" },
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
              className="font-mono text-[0.875em] bg-bg-tertiary px-1.5 py-0.5 rounded text-accent"
              {...props}
            >
              {children}
            </code>
          );
        }

        return (
          <SyntaxHighlighter
            style={theme === "dark" ? customDarkTheme : customLightTheme}
            language={language}
            PreTag="div"
            customStyle={{
              margin: 0,
              padding: "1rem",
              background: "var(--bg-tertiary)",
              borderRadius: "8px",
              overflow: "auto",
            }}
          >
            {codeContent}
          </SyntaxHighlighter>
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
        <article className="p-6 max-w-none text-text-primary text-base leading-7">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex]}
            components={{
              code: CodeBlock,
              h1: ({ children }) => (
                <h1 className="text-3xl font-semibold leading-tight mt-0 mb-3 text-text-primary">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-2xl font-semibold leading-tight mt-8 mb-3 text-text-primary">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-xl font-semibold leading-tight mt-6 mb-3 text-text-primary">
                  {children}
                </h3>
              ),
              h4: ({ children }) => (
                <h4 className="text-lg font-semibold leading-tight mt-6 mb-3 text-text-primary">
                  {children}
                </h4>
              ),
              p: ({ children }) => <p className="my-4">{children}</p>,
              a: ({ href, children }) => (
                <a href={href} className="text-accent hover:underline">
                  {children}
                </a>
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-text-primary">
                  {children}
                </strong>
              ),
              em: ({ children }) => <em className="italic">{children}</em>,
              blockquote: ({ children }) => (
                <blockquote className="border-l-[3px] border-accent pl-4 my-6 text-text-secondary italic">
                  {children}
                </blockquote>
              ),
              ul: ({ children }) => (
                <ul className="pl-6 my-4 list-disc marker:text-text-muted">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="pl-6 my-4 list-decimal marker:text-text-muted">
                  {children}
                </ol>
              ),
              li: ({ children }) => <li className="my-2">{children}</li>,
              hr: () => <hr className="border-none h-px bg-border my-8" />,
              pre: ({ children }) => <pre className="my-6">{children}</pre>,
              table: ({ children }) => (
                <table className="w-full border-collapse my-6">
                  {children}
                </table>
              ),
              th: ({ children }) => (
                <th className="border border-border px-4 py-3 text-left bg-bg-secondary font-semibold">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="border border-border px-4 py-3 text-left">
                  {children}
                </td>
              ),
              img: ({ src, alt }) => (
                <img
                  src={src}
                  alt={alt}
                  className="max-w-full rounded-lg my-6"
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
