import Image from "next/image";
import { getMovies } from "./fetch";

type Movie = {
  id: string;
  title: string;
  description: string;
  images: { url: string }[];
};

export default async function Home() {
  const movies = await getMovies();
  console.log(movies);
  return (
    <main>
      <h1>Filmer</h1>
      <ul>
        {movies &&
          movies.feeds.map((movie: Movie) => (
            <li key={movie.id}>
              <h2>{movie.title}</h2>
              <p>{movie.description}</p>
            </li>
          ))}
      </ul>
    </main>
  );
}
