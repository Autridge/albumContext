import { createContext, useContext, useState } from "react";
import createRandomAlbum from "../components/createRandomAlbum";

const AlbumContext = createContext();

export default function albumProvider({ children }) {
  const [albums, setAlbum] = useState(() =>
    Array.from({ length: 30 }, () => createRandomAlbum()),
  );

  return (
    <AlbumContext.Provider value={{ albums }}>{children}</AlbumContext.Provider>
  );
}
