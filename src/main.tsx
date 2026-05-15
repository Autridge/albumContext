import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import Welcome from "./Pages/Welcome.tsx";
import { AlbumProvider } from "./context/AlbumContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AlbumProvider>
        <Routes>
          <Route index element={<Welcome />} />
          {/* <Route index element={<Navigate to="welcome" replace />} /> */}
          <Route path="app" element={<App />} />
        </Routes>
      </AlbumProvider>
    </BrowserRouter>
  </StrictMode>,
);
