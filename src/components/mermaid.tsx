"use client";

import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";
import { useEditorStore } from "@/store/editor-store";

interface MermaidDiagramProps {
  chart: string;
}

// Initialize mermaid with theme support
let mermaidInitialized = false;

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const { theme } = useEditorStore();

  useEffect(() => {
    if (!mermaidInitialized) {
      mermaid.initialize({
        startOnLoad: false,
        theme: theme === "dark" ? "dark" : "default",
        securityLevel: "loose",
      });
      mermaidInitialized = true;
    } else {
      // Update theme when it changes
      mermaid.initialize({
        startOnLoad: false,
        theme: theme === "dark" ? "dark" : "default",
        securityLevel: "loose",
      });
    }
  }, [theme]);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!chart.trim()) return;

      try {
        setError(null);
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg: renderedSvg } = await mermaid.render(id, chart);
        setSvg(renderedSvg);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to render diagram"
        );
        setSvg("");
      }
    };

    renderDiagram();
  }, [chart, theme]);

  if (error) {
    return (
      <div className="my-6 p-4 bg-bg-tertiary rounded-lg border border-red-500/30">
        <p className="text-sm text-red-400 mb-2">Mermaid Error:</p>
        <pre className="text-xs text-text-muted overflow-auto">{error}</pre>
      </div>
    );
  }

  if (!svg) {
    return (
      <div className="my-6 p-4 bg-bg-tertiary rounded-lg animate-pulse">
        <div className="h-32 bg-bg-secondary rounded"></div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="my-6 p-4 bg-bg-tertiary rounded-lg overflow-auto flex justify-center"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
