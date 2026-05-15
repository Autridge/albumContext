import { createContext, useContext, useState } from "react";
import createRandomAlbum from "../components/createRandomAlbum";
import type { AlbumContextValue } from "../types/AlbumTypes";

const AlbumContext = createContext<AlbumContextValue | undefined>(undefined);

function AlbumProvider({ children }) {
  const [albums, setAlbums] = useState(() =>
    Array.from({ length: 30 }, () => createRandomAlbum()),
  );

  function handleAddAlbum(album) {
    setAlbums((albums) => [album, ...albums]);
  }

  function handleClearAlbum() {
    setAlbums([]);
  }
  return (
    <AlbumContext.Provider
      value={{
        albums,
        onAddAlbum: handleAddAlbum,
        onClearAlbum: handleClearAlbum,
      }}
    >
      {children}
    </AlbumContext.Provider>
  );
}

function useAlbums() {
  const context = useContext(AlbumContext);

  if (context === undefined) {
    throw new Error("Context was used outside of the provider");
  }

  return context;
}

export { AlbumProvider, useAlbums };
