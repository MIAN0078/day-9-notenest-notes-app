
import { useFolders } from "../context/FolderContext";
import { useNotes } from "../context/NotesContext";
import { useUI } from "../context/UIContext";

type SidebarProps = {
  onCreateFolder: () => void;
};

export default function Sidebar({ onCreateFolder }: SidebarProps) {
  const { folders } = useFolders();
  const { notes } = useNotes();

  const {
    activeView,
    setActiveView,
    selectedFolderId,
    setSelectedFolderId,
  } = useUI();

  const activeNotes = notes.filter(
  (note) => !note.isArchived && !note.isDeleted
);

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">N</div>
        <h2>NoteNest</h2>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">WORKSPACE</p>

        <button
          className={`sidebar-link ${activeView === "all" ? "active" : ""}`}
          onClick={() => {
            setActiveView("all");
            setSelectedFolderId("all");
          }}
        >
          <span>📝</span>
          <span>All Notes</span>
          <span className="sidebar-count">{activeNotes.length}</span>
        </button>

        <button
          className={`sidebar-link ${activeView === "favorites" ? "active" : ""}`}
          onClick={() => {
            setActiveView("favorites");
            setSelectedFolderId("all");
          }}
        >
          <span>⭐</span>
          <span>Favorites</span>
          <span className="sidebar-count">
            {activeNotes.filter((note) => note.isFavorite).length}
          </span>
        </button>

        <button
          className={`sidebar-link ${activeView === "archive" ? "active" : ""}`}
          onClick={() => {
            setActiveView("archive");
            setSelectedFolderId("all");
          }}
        >
          <span>📦</span>
          <span>Archive</span>
        </button>

        <button
          className={`sidebar-link ${activeView === "trash" ? "active" : ""}`}
          onClick={() => {
            setActiveView("trash");
            setSelectedFolderId("all");
          }}
        >
          <span>🗑️</span>
          <span>Trash</span>
        </button>
      </div>

      <div className="sidebar-section">
        <div className="folder-heading">
          <p className="sidebar-label">MY FOLDERS</p>

          <button
            className="add-folder-button"
            onClick={onCreateFolder}
            title="Create folder"
          >
            +
          </button>
        </div>

        {folders.map((folder) => (
          <button
            key={folder.id}
            className={`sidebar-link ${
              selectedFolderId === folder.id && activeView === "all"
                ? "active"
                : ""
            }`}
            onClick={() => {
              setSelectedFolderId(folder.id);
              setActiveView("all");
            }}
          >
            <span
              className="folder-dot"
              style={{ backgroundColor: folder.color }}
            />
            <span>{folder.name}</span>
            <span className="sidebar-count">
              {activeNotes.filter((note) => note.folderId === folder.id).length}
            </span>
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="profile-avatar">A</div>
        <div>
          <strong>Admin User</strong>
          <span>Personal Workspace</span>
        </div>
      </div>
    </aside>
  );
}
