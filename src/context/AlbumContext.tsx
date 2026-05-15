import { createContext, useContext, useState } from "react";
import createRandomAlbum from "../components/createRandomAlbum";
import type { AlbumContextValue } from "../types/AlbumTypes";

const AlbumContext = createContext<AlbumContextValue | undefined>(undefined);

function AlbumProvider({ children }) {
  const [albums, setAlbums] = useState(() =>
    Array.from({ length: 30 }, () => createRandomAlbum()),
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [userName, setUserName] = useState("");

  function handleAddAlbum(album) {
    setAlbums((albums) => [album, ...albums]);
  }

  function handleClearAlbum() {
    setAlbums([]);
  }

  const searchAlbum =
    searchQuery.length > 2
      ? albums.filter((album) => {
          return `${album.title}${album.artist}`
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        })
      : albums;

  return (
    <AlbumContext.Provider
      value={{
        albums: searchAlbum,
        onAddAlbum: handleAddAlbum,
        onClearAlbum: handleClearAlbum,
        searchQuery,
        setSearchQuery,
        userName,
        setUserName,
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
