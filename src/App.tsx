import React from "react";
import Header from "./components/Header";
import Greetings from "./components/Greetings";
import AddAlbum from "./components/AddAlbum";
import { AlbumProvider } from "./context/AlbumContext";
import AlbumList from "./components/AlbumList";

export default function App() {
  return (
    <div>
      <AlbumProvider>
        <Header />
        <Greetings />
        <AddAlbum />
        <AlbumList />
      </AlbumProvider>
    </div>
  );
}
