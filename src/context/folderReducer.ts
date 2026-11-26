
import type { Folder, FolderAction } from "../types";

export function folderReducer(
  state: Folder[],
  action: FolderAction
): Folder[] {
  switch (action.type) {
    case "ADD_FOLDER":
      return [action.payload, ...state];

    case "UPDATE_FOLDER":
      return state.map((folder) =>
        folder.id === action.payload.id
          ? action.payload
          : folder
      );

    case "DELETE_FOLDER":
      return state.filter(
        (folder) => folder.id !== action.payload
      );

    case "RESTORE_FOLDERS":
      return action.payload;

    default:
      return state;
  }
}
