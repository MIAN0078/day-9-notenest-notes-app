
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Theme } from "../types";

type ActiveView = "all" | "favorites" | "archive" | "trash";

type UIContextType = {
  searchQuery: string;
  setSearchQuery: (value: string) => void;

  selectedFolderId: string;
  setSelectedFolderId: (value: string) => void;

  activeView: ActiveView;
  setActiveView: (value: ActiveView) => void;

  theme: Theme;
  toggleTheme: () => void;
};

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFolderId, setSelectedFolderId] = useState("all");
  const [activeView, setActiveView] = useState<ActiveView>("all");

  const [theme, setTheme] = useState<Theme>(() => {
    return localStorage.getItem("notenest-theme") === "dark"
      ? "dark"
      : "light";
  });

  function toggleTheme() {
    setTheme((previousTheme) => {
      const newTheme = previousTheme === "light" ? "dark" : "light";

      localStorage.setItem("notenest-theme", newTheme);

      return newTheme;
    });
  }

  const value = useMemo(
    () => ({
      searchQuery,
      setSearchQuery,
      selectedFolderId,
      setSelectedFolderId,
      activeView,
      setActiveView,
      theme,
      toggleTheme,
    }),
    [searchQuery, selectedFolderId, activeView, theme]
  );

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);

  if (!context) {
    throw new Error("useUI must be used inside UIProvider");
  }

  return context;
}
