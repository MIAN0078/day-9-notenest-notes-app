
import type { Folder, Note } from "../types";

export const initialFolders: Folder[] = [
  {
    id: "folder-1",
    name: "Personal",
    color: "#8B5CF6",
    createdAt: new Date().toISOString(),
  },
  {
    id: "folder-2",
    name: "Work",
    color: "#0EA5E9",
    createdAt: new Date().toISOString(),
  },
  {
    id: "folder-3",
    name: "Study",
    color: "#10B981",
    createdAt: new Date().toISOString(),
  },
  {
    id: "folder-4",
    name: "Ideas",
    color: "#F59E0B",
    createdAt: new Date().toISOString(),
  },
];

export const initialNotes: Note[] = [
  {
    id: "note-1",
    title: "Welcome to NoteNest",
    content: "Welcome! Organize your thoughts and ideas in one beautiful workspace.",
    folderId: "folder-1",
    color: "#F3E8FF",
    isFavorite: true,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "note-2",
    title: "Project Planning",
    content: "Plan upcoming tasks, set priorities, and track your progress.",
    folderId: "folder-2",
    color: "#DBEAFE",
    isFavorite: false,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "note-3",
    title: "React Learning",
    content: "Learn Context API, useReducer, state colocation, and derived state.",
    folderId: "folder-3",
    color: "#D1FAE5",
    isFavorite: true,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "note-4",
    title: "New App Ideas",
    content: "Think about useful features for future projects and applications.",
    folderId: "folder-4",
    color: "#FEF3C7",
    isFavorite: false,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
