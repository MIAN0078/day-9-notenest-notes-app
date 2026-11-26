
import { useUI } from "../context/UIContext";

type HeaderProps = {
  onCreateNote: () => void;
};

export default function Header({ onCreateNote }: HeaderProps) {
  const { searchQuery, setSearchQuery, theme, toggleTheme } = useUI();

  return (
    <header className="top-header">
      <div className="header-search">
        <span>🔍</span>
        <input
          type="text"
          placeholder="Search your notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="header-actions">
        <button
          className="theme-button"
          onClick={toggleTheme}
          title="Toggle theme"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <button
          className="primary-button"
          onClick={onCreateNote}
        >
          + New Note
        </button>
      </div>
    </header>
  );
}
