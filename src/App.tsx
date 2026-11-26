
import { useState } from "react";

import type { Note, Folder } from "./types";

import { useNotes } from "./context/NotesContext";
import { useFolders } from "./context/FolderContext";
import { useUI } from "./context/UIContext";
import { useFilteredNotes } from "./hooks/useFilteredNotes";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import NoteCard from "./components/NoteCard";
import NoteEditor from "./components/NoteEditor";
import FolderModal from "./components/FolderModal";

import "./App.css";

function App() {
  const {
    notes,
    addNote,
    updateNote,
    deleteNote,
    restoreNote,
    permanentDeleteNote,
    toggleFavorite,
    toggleArchive,
  } = useNotes();

  const { addFolder } = useFolders();

  const {
    activeView,
    selectedFolderId,
    theme,
  } = useUI();

  const filteredNotes = useFilteredNotes();

  const [showNoteEditor, setShowNoteEditor] = useState(false);
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  function handleCreateNote() {
    setEditingNote(null);
    setShowNoteEditor(true);
  }

  function handleEditNote(note: Note) {
    setEditingNote(note);
    setShowNoteEditor(true);
  }

  function handleSaveNote(note: Note) {
    if (editingNote) {
      updateNote(note);
    } else {
      addNote(note);
    }

    setShowNoteEditor(false);
    setEditingNote(null);
  }

  function handleDeleteNote(id: string) {
    deleteNote(id);
  }

  function handleRestoreNote(note: Note) {
    restoreNote(note);
  }

  function handleCreateFolder(folder: Folder) {
    addFolder(folder);
    setShowFolderModal(false);
  }

  const pageTitle =
    activeView === "favorites"
      ? "Favorite Notes"
      : activeView === "archive"
        ? "Archived Notes"
        : activeView === "trash"
          ? "Trash"
          : "All Notes";

  const activeNotes = notes.filter(
    (note) => !note.isDeleted && !note.isArchived
  );

  const favoriteCount = activeNotes.filter(
    (note) => note.isFavorite
  ).length;

  const archivedCount = notes.filter(
    (note) => note.isArchived && !note.isDeleted
  ).length;

  const trashCount = notes.filter(
    (note) => note.isDeleted
  ).length;

  return (
    <div className={`app-container ${theme}`}>
      <Sidebar onCreateFolder={() => setShowFolderModal(true)} />

      <main className="main-content">
        <Header onCreateNote={handleCreateNote} />

        <section className="dashboard-content">
          <div className="welcome-section">
            <div>
              <p className="welcome-subtitle">YOUR WORKSPACE</p>
              <h1>Welcome to NoteNest 👋</h1>
              <p className="welcome-description">
                Capture your thoughts, organize your ideas, and stay productive.
              </p>
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon">📝</span>
              <div>
                <p>Total Notes</p>
                <h2>{activeNotes.length}</h2>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon">⭐</span>
              <div>
                <p>Favorites</p>
                <h2>{favoriteCount}</h2>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon">📦</span>
              <div>
                <p>Archived</p>
                <h2>{archivedCount}</h2>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon">🗑️</span>
              <div>
                <p>Trash</p>
                <h2>{trashCount}</h2>
              </div>
            </div>
          </div>

          <div className="notes-heading">
            <div>
              <h2>{pageTitle}</h2>
              <p>
                {filteredNotes.length}{" "}
                {filteredNotes.length === 1 ? "note" : "notes"} found
              </p>
            </div>

            {activeView !== "trash" && (
              <button
                className="primary-button"
                onClick={handleCreateNote}
              >
                + Create Note
              </button>
            )}
          </div>

          {filteredNotes.length > 0 ? (
            <div className="notes-grid">
              {filteredNotes.map((note) =>
                activeView === "trash" ? (
                  <article
                    className="note-card trash-note"
                    key={note.id}
                    style={{ borderTop: `4px solid ${note.color}` }}
                  >
                    <h3>{note.title || "Untitled Note"}</h3>
                    <p>{note.content || "No content yet..."}</p>

                    <div className="trash-actions">
                      <button
                        className="secondary-button"
                        onClick={() => handleRestoreNote(note)}
                      >
                        ↩ Restore
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => {
                          if (
                            window.confirm(
                              "Are you sure you want to permanently delete this note?"
                            )
                          ) {
                            permanentDeleteNote(note.id);
                          }
                        }}
                      >
                        Delete Forever
                      </button>
                    </div>
                  </article>
                ) : (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={handleEditNote}
                    onDelete={handleDeleteNote}
                    onFavorite={toggleFavorite}
                    onArchive={toggleArchive}
                  />
                )
              )}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                {activeView === "trash" ? "🗑️" : "📒"}
              </div>

              <h3>No notes found</h3>

              <p>
                {activeView === "trash"
                  ? "Your trash is empty. Deleted notes will appear here."
                  : "Start organizing your thoughts by creating your first note."}
              </p>

              {activeView !== "trash" && (
                <button
                  className="primary-button"
                  onClick={handleCreateNote}
                >
                  + Create Your First Note
                </button>
              )}
            </div>
          )}
        </section>
      </main>

      {showNoteEditor && (
        <NoteEditor
          key={editingNote?.id ?? "new-note"}
          note={editingNote}
          folderId={
            selectedFolderId === "all" ? "folder-1" : selectedFolderId
          }
          onSave={handleSaveNote}
          onClose={() => {
            setShowNoteEditor(false);
            setEditingNote(null);
          }}
        />
      )}

      {showFolderModal && (
        <FolderModal
          onSave={handleCreateFolder}
          onClose={() => setShowFolderModal(false)}
        />
      )}
    </div>
  );
}

export default App;
