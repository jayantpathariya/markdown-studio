"use client";

import {
  Sun,
  Moon,
  Columns2,
  Pencil,
  Eye,
  Download,
  Link2,
  Link2Off,
} from "lucide-react";
import { useEditorStore, type ViewMode } from "@/store/editor-store";
import { exportToHTML } from "@/lib/export";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function Toolbar() {
  const {
    theme,
    toggleTheme,
    viewMode,
    setViewMode,
    scrollSync,
    setScrollSync,
    content,
  } = useEditorStore();

  const viewModes: { mode: ViewMode; icon: React.ReactNode; label: string }[] =
    [
      { mode: "editor", icon: <Pencil size={16} />, label: "Editor only" },
      { mode: "split", icon: <Columns2 size={16} />, label: "Split view" },
      { mode: "preview", icon: <Eye size={16} />, label: "Preview only" },
    ];

  const handleExportHTML = () => {
    exportToHTML(content);
  };

  return (
    <header className="flex items-center justify-between h-14 px-4 md:px-6 border-b border-border-subtle bg-bg-primary/80 backdrop-blur-md sticky top-0 z-10 transition-colors duration-300 overflow-x-auto scrollbar-hide">
      <div className="flex items-center gap-3">
        <Image
          src={theme === "dark" ? "/logo-light.png" : "/logo-dark.png"}
          width={30}
          height={30}
          alt="Markdown Studio Logo"
        />
        <span className="text-sm font-semibold tracking-wide text-text-primary hidden sm:block">
          Markdown Studio
        </span>
      </div>

      <div className="flex items-center gap-2">
        {/* View Mode Group */}
        <div className="flex items-center bg-bg-secondary rounded-lg p-1 mr-2 border border-border-subtle">
          {viewModes.map(({ mode, icon, label }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={cn(
                "flex items-center justify-center w-8 h-8 rounded-md transition-all duration-200",
                "text-text-secondary hover:text-text-primary",
                viewMode === mode &&
                  "bg-bg-primary text-text-primary shadow-sm ring-1 ring-border-subtle",
                mode === "split" && "hidden sm:flex"
              )}
              title={label}
              aria-label={label}
            >
              {icon}
            </button>
          ))}
        </div>

        <div className="w-px h-6 bg-border-subtle mx-1" />

        {/* Scroll Sync */}
        <button
          onClick={() => setScrollSync(!scrollSync)}
          className={cn(
            "flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-200",
            "text-text-secondary hover:text-text-primary hover:bg-bg-secondary",
            scrollSync && "text-accent bg-accent/10 hover:bg-accent/20"
          )}
          title={scrollSync ? "Disable scroll sync" : "Enable scroll sync"}
          aria-label="Toggle scroll sync"
        >
          {scrollSync ? <Link2 size={18} /> : <Link2Off size={18} />}
        </button>

        {/* Export HTML */}
        <button
          onClick={handleExportHTML}
          className="flex items-center justify-center w-9 h-9 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-all duration-200"
          title="Export HTML"
          aria-label="Export HTML"
        >
          <Download size={18} />
        </button>

        <div className="w-px h-6 bg-border-subtle mx-1" />

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center w-9 h-9 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-all duration-200"
          title={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
