
import { useMemo } from "react";
import { useNotes } from "../context/NotesContext";
import { useUI } from "../context/UIContext";

export function useFilteredNotes() {
  const { notes } = useNotes();

  const {
    searchQuery,
    selectedFolderId,
    activeView,
  } = useUI();

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        note.content
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesFolder =
        selectedFolderId === "all" ||
        note.folderId === selectedFolderId;

      const matchesView =
        activeView === "all"
          ? !note.isArchived && !note.isDeleted
          : activeView === "favorites"
            ? note.isFavorite &&
              !note.isArchived &&
              !note.isDeleted
            : activeView === "archive"
              ? note.isArchived && !note.isDeleted
              : activeView === "trash"
                ? note.isDeleted === true
                : false;

      return matchesSearch && matchesFolder && matchesView;
    });
  }, [
    notes,
    searchQuery,
    selectedFolderId,
    activeView,
  ]);

  return filteredNotes;
}
