import { useAlbums } from "../context/AlbumContext";

export default function AlbumQuery() {
  const { albums } = useAlbums();

  return (
    <div className="flex mx-10 justify-between">
      <div className="flex items-center gap-2">
        <input
          className="w-100"
          type="text"
          placeholder="Search for album here"
        />
        <button>Search</button>
      </div>
      <div>
        <h1 className="text-xl">
          {albums.length} <span className="font-display italic">albums</span>
        </h1>
      </div>
    </div>
  );
}
