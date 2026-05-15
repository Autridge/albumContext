import { useState } from "react";
import { useAlbums } from "../context/AlbumContext";

export default function AddAlbum() {
  const { onAddAlbum } = useAlbums();
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [genre, setGenre] = useState("");
  const [song, setSong] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !artist) return;
    onAddAlbum({ title, artist, genre, song });
    setTitle("");
    setArtist("");
    setGenre("");
    setSong("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center p-10 pt-3 gap-2  "
    >
      <div>
        <input
          className="w-xl"
          type="text"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="title goes here"
        />
      </div>
      <div>
        <input
          type="text"
          name="artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          id=""
          placeholder="artist name"
        />
      </div>
      <div>
        <input
          className="w-60"
          type="text"
          name="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          id=""
          placeholder="what type of music you make"
        />
      </div>
      <div>
        <input
          type="text"
          name="title"
          id=""
          name="song"
          value={song}
          onChange={(e) => setSong(e.target.value)}
          placeholder="your most popular song"
        />
      </div>
      <button>Let's go.. </button>
    </form>
  );
}
