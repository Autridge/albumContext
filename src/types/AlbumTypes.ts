interface Album {
  title: string;
  artist: string;
  genre: string;
  song: string;
}
interface AlbumContextValue {
  albums: Album[];
  onAddAlbum: (album: Album) => void;
  onClearAlbum: () => void;
}

export type { Album, AlbumContextValue };
