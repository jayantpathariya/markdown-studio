"use client";

import { forwardRef, useCallback } from "react";
import { useEditorStore } from "@/store/editor-store";

interface EditorProps {
  onScroll?: (scrollPercentage: number) => void;
}

export const Editor = forwardRef<HTMLTextAreaElement, EditorProps>(
  function Editor({ onScroll }, ref) {
    const { content, setContent, scrollSync } = useEditorStore();

    const handleScroll = useCallback(
      (e: React.UIEvent<HTMLTextAreaElement>) => {
        if (!scrollSync) return;

        const target = e.currentTarget;
        const { scrollTop, scrollHeight, clientHeight } = target;
        const scrollPercentage = scrollTop / (scrollHeight - clientHeight);
        onScroll?.(scrollPercentage);
      },
      [scrollSync, onScroll]
    );

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(e.target.value);
      },
      [setContent]
    );

    return (
      <textarea
        ref={ref}
        value={content}
        onChange={handleChange}
        onScroll={handleScroll}
        className="w-full h-full resize-none border-none outline-none bg-bg-primary text-text-primary font-mono text-base leading-relaxed p-4 md:p-8 placeholder:text-text-muted selection:bg-accent/20 selection:text-text-primary overflow-y-auto overflow-x-hidden"
        style={{ tabSize: 2 }}
        placeholder="Start writing your markdown..."
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
      />
    );
  }
);
