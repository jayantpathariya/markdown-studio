"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useEditorStore } from "@/store/editor-store";
import { Editor } from "@/components/editor";
import { Preview } from "@/components/preview";
import { Toolbar } from "@/components/toolbar";
import { cn } from "@/lib/utils";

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
      <div className="flex items-center justify-center h-screen bg-bg-primary animate-pulse">
        <div className="text-text-muted font-medium">Loading Studio...</div>
      </div>
    );
  }

  const showEditor = viewMode === "editor" || viewMode === "split";
  const showPreview = viewMode === "preview" || viewMode === "split";

  return (
    <div className="flex flex-col h-screen text-text-primary bg-bg-primary overflow-hidden transition-colors duration-300">
      <Toolbar />

      <main className="flex-1 relative min-h-0">
        <div
          className={cn(
            "grid h-full",
            viewMode === "split"
              ? "grid-rows-2 grid-cols-1 md:grid-rows-1 md:grid-cols-[1fr_1px_1fr]"
              : "grid-cols-1"
          )}
        >
          {showEditor && (
            <div className="h-full relative overflow-hidden group">
              <Editor
                ref={editorRef}
                onScroll={(pct) => handleScroll("editor", pct)}
              />
            </div>
          )}

          {viewMode === "split" && (
            <div className="bg-border-subtle transition-colors duration-300 w-full h-px md:w-px md:h-full" />
          )}

          {showPreview && (
            <div className="h-full relative overflow-hidden">
              <Preview
                ref={previewRef}
                onScroll={(pct) => handleScroll("preview", pct)}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
