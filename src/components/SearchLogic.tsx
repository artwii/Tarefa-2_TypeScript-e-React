import moviesData from "./filmes.json";
import MoviesRender from "./MoviesRender";

type Movie = {
  id: number;
  nome: string;
  genero: string;
  imagem: string;
};

type Search = {
  search: string;
};

const movies: Movie[] = moviesData;

export default function SearchLogic({ search }: Search) {
  const foundMovies = movies.filter((movie) =>
    movie.nome.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <MoviesRender foundMovies={foundMovies} />
    </>
  );
}
