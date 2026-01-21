"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useEditorStore } from "@/store/editor-store";
import { Editor } from "@/components/editor";
import { Preview } from "@/components/preview";
import { Toolbar } from "@/components/toolbar";

export default function Home() {
  const { viewMode, theme, scrollSync } = useEditorStore();
  const [mounted, setMounted] = useState(false);
  const isScrollingRef = useRef<"editor" | "preview" | null>(null);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Handle hydration mismatch
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  // Apply theme class to document
  useEffect(() => {
    if (!mounted) return;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme, mounted]);

  const handleScroll = useCallback(
    (source: "editor" | "preview", percentage: number) => {
      if (!scrollSync) return;

      // Prevent feedback loop
      if (isScrollingRef.current && isScrollingRef.current !== source) return;

      isScrollingRef.current = source;

      // Clear previous timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      // Sync to the other pane
      const targetRef = source === "editor" ? previewRef : editorRef;
      if (targetRef.current) {
        const { scrollHeight, clientHeight } = targetRef.current;
        targetRef.current.scrollTop =
          percentage * (scrollHeight - clientHeight);
      }

      // Reset after scroll settles
      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingRef.current = null;
      }, 50);
    },
    [scrollSync]
  );

  const editorRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Prevent hydration mismatch by showing loading state
  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen bg-bg-primary">
        <div className="text-text-muted">Loading...</div>
      </div>
    );
  }

  const showEditor = viewMode === "editor" || viewMode === "split";
  const showPreview = viewMode === "preview" || viewMode === "split";

  // Dynamic grid columns based on view mode
  const gridTemplateColumns = viewMode === "split" ? "1fr 1px 1fr" : "1fr";

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Toolbar />

      <main
        style={{
          display: "grid",
          gridTemplateColumns,
          flex: 1,
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        {showEditor && (
          <Editor
            ref={editorRef}
            onScroll={(pct) => handleScroll("editor", pct)}
          />
        )}

        {viewMode === "split" && (
          <div style={{ background: "var(--border-color)" }} />
        )}

        {showPreview && (
          <Preview
            ref={previewRef}
            onScroll={(pct) => handleScroll("preview", pct)}
          />
        )}
      </main>
    </div>
  );
}
