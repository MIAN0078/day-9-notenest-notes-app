
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

import type { Folder } from "../types";
import { initialFolders } from "../data/initialData";
import { folderReducer } from "./folderReducer";

type FolderContextType = {
  folders: Folder[];
  addFolder: (folder: Folder) => void;
  updateFolder: (folder: Folder) => void;
  deleteFolder: (id: string) => void;
};

const FolderContext = createContext<FolderContextType | undefined>(
  undefined
);

function getSavedFolders(): Folder[] {
  try {
    const savedFolders = localStorage.getItem("notenest-folders");
    return savedFolders ? JSON.parse(savedFolders) : initialFolders;
  } catch {
    return initialFolders;
  }
}

export function FolderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [folders, dispatch] = useReducer(
    folderReducer,
    undefined,
    getSavedFolders
  );

  useEffect(() => {
    localStorage.setItem("notenest-folders", JSON.stringify(folders));
  }, [folders]);

  const value = useMemo(
    () => ({
      folders,

      addFolder: (folder: Folder) =>
        dispatch({ type: "ADD_FOLDER", payload: folder }),

      updateFolder: (folder: Folder) =>
        dispatch({ type: "UPDATE_FOLDER", payload: folder }),

      deleteFolder: (id: string) =>
        dispatch({ type: "DELETE_FOLDER", payload: id }),
    }),
    [folders]
  );

  return (
    <FolderContext.Provider value={value}>
      {children}
    </FolderContext.Provider>
  );
}

export function useFolders() {
  const context = useContext(FolderContext);

  if (!context) {
    throw new Error("useFolders must be used inside FolderProvider");
  }

  return context;
}
