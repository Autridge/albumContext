import { faker } from "@faker-js/faker";
export default function createRandomAlbum() {
  return {
    title: faker.music.album(),
    artist: faker.music.artist(),
    genre: faker.music.genre(),
    song: faker.music.songName(),
  };
}
