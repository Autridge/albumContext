import React from "react";
import Header from "./components/Header";
import Greetings from "./components/Greetings";
import AddAlbum from "./components/AddAlbum";
import { AlbumProvider } from "./context/AlbumContext";
import AlbumList from "./components/List";
import AlbumQuery from "./components/AlbumQuery";

export default function App() {
  return (
    <div>
      <AlbumProvider>
        <Header />
        <Greetings />
        <AddAlbum />
        <AlbumQuery />
        <AlbumList />
      </AlbumProvider>
    </div>
  );
}
