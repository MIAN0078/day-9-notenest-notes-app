
import { useState } from "react";
import type { Folder } from "../types";

type FolderModalProps = {
  onSave: (folder: Folder) => void;
  onClose: () => void;
};

const folderColors = [
  "#8B5CF6",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EC4899",
  "#EF4444",
];

export default function FolderModal({
  onSave,
  onClose,
}: FolderModalProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(folderColors[0]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) return;

    const newFolder: Folder = {
      id: crypto.randomUUID(),
      name: name.trim(),
      color,
      createdAt: new Date().toISOString(),
    };

    onSave(newFolder);
  }

  return (
    <div className="editor-overlay" onClick={onClose}>
      <form
        className="note-editor folder-modal"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="editor-header">
          <h2>Create New Folder</h2>

          <button type="button" onClick={onClose}>
            ✕
          </button>
        </div>

        <label>Folder Name</label>

        <input
          type="text"
          placeholder="Enter folder name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          autoFocus
        />

        <label>Choose Folder Color</label>

        <div className="color-options">
          {folderColors.map((item) => (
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
            Create Folder
          </button>
        </div>
      </form>
    </div>
  );
}
