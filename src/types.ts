
export type Note = {
  id: string;
  title: string;
  content: string;
  folderId: string;
  color: string;
  isFavorite: boolean;
  isArchived: boolean;
  isDeleted?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Folder = {
  id: string;
  name: string;
  color: string;
  createdAt: string;
};

export type Theme = "light" | "dark";

export type NotesAction =
  | { type: "ADD_NOTE"; payload: Note }
  | { type: "UPDATE_NOTE"; payload: Note }
  | { type: "DELETE_NOTE"; payload: string }
  | { type: "PERMANENT_DELETE_NOTE"; payload: string }
  | { type: "TOGGLE_FAVORITE"; payload: string }
  | { type: "TOGGLE_ARCHIVE"; payload: string }
  | { type: "RESTORE_NOTE"; payload: Note }
  | { type: "RESTORE_NOTES"; payload: Note[] };

export type FolderAction =
  | { type: "ADD_FOLDER"; payload: Folder }
  | { type: "UPDATE_FOLDER"; payload: Folder }
  | { type: "DELETE_FOLDER"; payload: string }
  | { type: "RESTORE_FOLDERS"; payload: Folder[] };
