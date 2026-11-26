
import type { Note, NotesAction } from "../types";

export function notesReducer(
  state: Note[],
  action: NotesAction
): Note[] {
  switch (action.type) {
    case "ADD_NOTE":
      return [action.payload, ...state];

    case "UPDATE_NOTE":
      return state.map((note) =>
        note.id === action.payload.id
          ? action.payload
          : note
      );

    case "DELETE_NOTE":
      return state.map((note) =>
        note.id === action.payload
          ? { ...note, isDeleted: true }
          : note
      );

    case "PERMANENT_DELETE_NOTE":
      return state.filter(
        (note) => note.id !== action.payload
      );

    case "TOGGLE_FAVORITE":
      return state.map((note) =>
        note.id === action.payload
          ? { ...note, isFavorite: !note.isFavorite }
          : note
      );

    case "TOGGLE_ARCHIVE":
      return state.map((note) =>
        note.id === action.payload
          ? { ...note, isArchived: !note.isArchived }
          : note
      );

    case "RESTORE_NOTE":
      return state.map((note) =>
        note.id === action.payload.id
          ? { ...action.payload, isDeleted: false }
          : note
      );

    case "RESTORE_NOTES":
      return action.payload;

    default:
      return state;
  }
}
