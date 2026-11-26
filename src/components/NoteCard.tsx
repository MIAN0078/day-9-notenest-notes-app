
import type { Note } from "../types";
import { useFolders } from "../context/FolderContext";

type NoteCardProps = {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onFavorite: (id: string) => void;
  onArchive: (id: string) => void;
};

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  onFavorite,
  onArchive,
}: NoteCardProps) {
  const { folders } = useFolders();

  const folder = folders.find(
    (item) => item.id === note.folderId
  );

  return (
    <article
      className="note-card"
      style={{ borderTop: `4px solid ${note.color}` }}
    >
      <div className="note-card-top">
        <span
          className="note-folder"
          style={{
            backgroundColor: folder?.color || "#E5E7EB",
          }}
        >
          {folder?.name || "No Folder"}
        </span>

        <button
          className="favorite-button"
          onClick={() => onFavorite(note.id)}
          title="Toggle favorite"
        >
          {note.isFavorite ? "⭐" : "☆"}
        </button>
      </div>

      <div
        className="note-card-content"
        onClick={() => onEdit(note)}
      >
        <h3>{note.title || "Untitled Note"}</h3>

        <p>{note.content || "No content yet..."}</p>
      </div>

      <div className="note-card-footer">
        <span>
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>

        <div className="note-actions">
          <button
            onClick={() => onEdit(note)}
            title="Edit note"
          >
            ✏️
          </button>

          <button
            onClick={() => onArchive(note.id)}
            title={note.isArchived ? "Unarchive" : "Archive"}
          >
            📦
          </button>

          <button
            onClick={() => onDelete(note.id)}
            title="Delete note"
          >
            🗑️
          </button>
        </div>
      </div>
    </article>
  );
}
