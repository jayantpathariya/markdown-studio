"use client";

import {
  Sun,
  Moon,
  Columns2,
  PanelLeft,
  PanelRight,
  Download,
  Link2,
  Link2Off,
} from "lucide-react";
import { useEditorStore, type ViewMode } from "@/store/editor-store";
import { exportToHTML } from "@/lib/export";
import { cn } from "@/lib/utils";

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
      { mode: "editor", icon: <PanelLeft size={18} />, label: "Editor only" },
      { mode: "split", icon: <Columns2 size={18} />, label: "Split view" },
      {
        mode: "preview",
        icon: <PanelRight size={18} />,
        label: "Preview only",
      },
    ];

  const handleExportHTML = () => {
    exportToHTML(content);
  };

  return (
    <header className="flex items-center justify-between h-12 px-4 bg-bg-secondary border-b border-border">
      <div className="flex items-center gap-1">
        <span className="text-sm font-medium text-text-primary mr-4">
          Markdown Studio
        </span>
      </div>

      <div className="flex items-center gap-1">
        {/* View Mode Toggle */}
        <div className="flex items-center bg-bg-tertiary rounded-lg p-0.5 mr-2">
          {viewModes.map(({ mode, icon, label }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={cn(
                "flex items-center justify-center w-9 h-9 rounded-md transition-all duration-150",
                "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary",
                viewMode === mode &&
                  "bg-accent text-white hover:bg-accent-hover hover:text-white"
              )}
              title={label}
              aria-label={label}
            >
              {icon}
            </button>
          ))}
        </div>

        {/* Scroll Sync Toggle */}
        <button
          onClick={() => setScrollSync(!scrollSync)}
          className={cn(
            "flex items-center justify-center w-9 h-9 rounded-md transition-all duration-150",
            "text-text-secondary hover:text-text-primary hover:bg-bg-tertiary",
            scrollSync &&
              "bg-accent text-white hover:bg-accent-hover hover:text-white"
          )}
          title={scrollSync ? "Disable scroll sync" : "Enable scroll sync"}
          aria-label="Toggle scroll sync"
        >
          {scrollSync ? <Link2 size={18} /> : <Link2Off size={18} />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center justify-center w-9 h-9 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-all duration-150"
          title={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Export HTML Button */}
        <button
          onClick={handleExportHTML}
          className="flex items-center justify-center w-9 h-9 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-all duration-150"
          title="Export HTML"
          aria-label="Export HTML"
        >
          <Download size={18} />
        </button>
      </div>
    </header>
  );
}
