import { useAlbums } from "../context/AlbumContext";

export default function AlbumList() {
  const { albums } = useAlbums();
  console.log(albums);
  return (
    <div>
      <ul className="grid">
        {albums.map((album) => (
          <li
            key={album.title}
            className="bg-white rounded-2xl mx-10 my-3 border border-primary-light-100"
          >
            <h2>{album.title}</h2>
            <p>{album.artist}</p>
            <p>{album.genre}</p>
            <p>{album.song}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
