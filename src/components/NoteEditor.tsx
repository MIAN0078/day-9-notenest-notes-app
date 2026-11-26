
import { useState } from "react";
import type { Note } from "../types";
import { useFolders } from "../context/FolderContext";

type NoteEditorProps = {
  note: Note | null;
  folderId: string;
  onSave: (note: Note) => void;
  onClose: () => void;
};

const noteColors = [
  "#F3E8FF",
  "#DBEAFE",
  "#D1FAE5",
  "#FEF3C7",
  "#FCE7F3",
  "#E0F2FE",
];

export default function NoteEditor({
  note,
  folderId,
  onSave,
  onClose,
}: NoteEditorProps) {
  const { folders } = useFolders();

  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [selectedFolder, setSelectedFolder] = useState(
    note?.folderId || folderId
  );
  const [color, setColor] = useState(
    note?.color || noteColors[0]
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    const now = new Date().toISOString();

    const savedNote: Note = {
      id: note?.id || crypto.randomUUID(),
      title: title.trim(),
      content: content.trim(),
      folderId: selectedFolder,
      color,
      isFavorite: note?.isFavorite || false,
      isArchived: note?.isArchived || false,
      createdAt: note?.createdAt || now,
      updatedAt: now,
    };

    onSave(savedNote);
  }

  return (
    <div className="editor-overlay" onClick={onClose}>
      <form
        className="note-editor"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="editor-header">
          <h2>{note ? "Edit Note" : "Create New Note"}</h2>

          <button type="button" onClick={onClose}>
            ✕
          </button>
        </div>

        <label>Note Title</label>

        <input
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Folder</label>

        <select
          value={selectedFolder}
          onChange={(e) => setSelectedFolder(e.target.value)}
          required
        >
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>

        <label>Note Content</label>

        <textarea
          placeholder="Write your thoughts here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={7}
          required
        />

        <label>Choose Note Color</label>

        <div className="color-options">
          {noteColors.map((item) => (
            <button
              key={item}
              type="button"
              className={`color-option ${
                color === item ? "selected" : ""
              }`}
              style={{ backgroundColor: item }}
              onClick={() => setColor(item)}
              aria-label={`Choose ${item}`}
            />
          ))}
        </div>

        <div className="editor-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={onClose}
          >
            Cancel
          </button>

          <button type="submit" className="primary-button">
            {note ? "Save Changes" : "Create Note"}
          </button>
        </div>
      </form>
    </div>
  );
}
