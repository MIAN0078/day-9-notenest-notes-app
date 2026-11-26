
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

import type { Note } from "../types";
import { initialNotes } from "../data/initialData";
import { notesReducer } from "./notesReducer";

type NotesContextType = {
  notes: Note[];
  addNote: (note: Note) => void;
  updateNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  restoreNote: (note: Note) => void;
  permanentDeleteNote: (id: string) => void;
  toggleFavorite: (id: string) => void;
  toggleArchive: (id: string) => void;
};

const NotesContext = createContext<NotesContextType | undefined>(
  undefined
);

function getSavedNotes(): Note[] {
  try {
    const savedNotes = localStorage.getItem("notenest-notes");
    return savedNotes ? JSON.parse(savedNotes) : initialNotes;
  } catch {
    return initialNotes;
  }
}

export function NotesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [notes, dispatch] = useReducer(
    notesReducer,
    undefined,
    getSavedNotes
  );

  useEffect(() => {
    localStorage.setItem("notenest-notes", JSON.stringify(notes));
  }, [notes]);

  const value = useMemo(
    () => ({
      notes,

      addNote: (note: Note) =>
        dispatch({ type: "ADD_NOTE", payload: note }),

      updateNote: (note: Note) =>
        dispatch({ type: "UPDATE_NOTE", payload: note }),

      deleteNote: (id: string) =>
        dispatch({ type: "DELETE_NOTE", payload: id }),

      restoreNote: (note: Note) =>
        dispatch({ type: "RESTORE_NOTE", payload: note }),

      permanentDeleteNote: (id: string) =>
        dispatch({ type: "PERMANENT_DELETE_NOTE", payload: id }),

      toggleFavorite: (id: string) =>
        dispatch({ type: "TOGGLE_FAVORITE", payload: id }),

      toggleArchive: (id: string) =>
        dispatch({ type: "TOGGLE_ARCHIVE", payload: id }),
    }),
    [notes]
  );

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);

  if (!context) {
    throw new Error("useNotes must be used inside NotesProvider");
  }

  return context;
}
