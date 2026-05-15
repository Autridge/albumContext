import { useAlbums } from "../context/AlbumContext";

export default function AlbumQuery() {
  const { albums, searchQuery, setSearchQuery } = useAlbums();

  return (
    <div className="flex mx-10 justify-between">
      <div className="flex items-center gap-2">
        <input
          className="w-100"
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for album here"
        />
      </div>
      <div>
        <h1 className="text-xl">
          {albums.length} <span className="font-display italic">albums</span>
        </h1>
      </div>
    </div>
  );
}
