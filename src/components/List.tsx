import { useAlbums } from "../context/AlbumContext";

export default function AlbumList() {
  const { albums } = useAlbums();

  return (
    <div>
      <ul className="grid grid-cols-4 grid-flow-row gap-4 bg-white p-8 rounded-2xl mx-10 my-3 border border-primary-light-100">
        {albums.map((album) => (
          <li
            key={album.title}
            className="bg-primary-light-100 px-6 py-3 rounded-xl"
          >
            <h1 className="text-md font-bold">
              <span className="font-display font-medium italic">Title: </span>
              {album.title}
            </h1>
            <p>
              <span className="font-display font-medium italic">Artist: </span>
              {album.artist}
            </p>
            <p>
              <span className="font-display font-medium italic">Genre: </span>
              {album.genre}
            </p>
            <p>
              <span className="font-display font-medium italic">
                Most Popular Song:{" "}
              </span>
              {album.song}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
