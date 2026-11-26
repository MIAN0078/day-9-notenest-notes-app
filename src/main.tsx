
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { NotesProvider } from "./context/NotesContext";
import { FolderProvider } from "./context/FolderContext";
import { UIProvider } from "./context/UIContext";

import "./index.css";
import "./styles/global.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <UIProvider>
      <FolderProvider>
        <NotesProvider>
          <App />
        </NotesProvider>
      </FolderProvider>
    </UIProvider>
  </React.StrictMode>
);
