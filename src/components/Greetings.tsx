import { useAlbums } from "../context/AlbumContext";

export default function Greetings() {
  const { userName } = useAlbums();

  return (
    <section className="pl-10 text-2xl flex items-center gap-2">
      <h1 className="font-bold">Hey {userName}👋,</h1>
      <h2 className="italic font-medium">Create your own album</h2>
    </section>
  );
}
