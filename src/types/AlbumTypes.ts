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
  searchQuery: string;
  setSearchQuery: () => void;
  userName: string;
  setUserName: React.Dispatch<React.SetStateAction<string>>;
}

export type { Album, AlbumContextValue };
