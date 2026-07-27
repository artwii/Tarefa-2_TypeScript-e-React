import "./moviesRender.css";

type Movie = {
  id: number;
  nome: string;
  genero: string;
  imagem: string;
};

type foundMoviesProps = {
  foundMovies: Movie[];
};

export default function MoviesRender({ foundMovies }: foundMoviesProps) {
  if (foundMovies.length == 0) {
    return <p>Nenhum filme encontrado.</p>;
  }
  return (
    <>
      {foundMovies.map((movie) => (
        <div className="movie">
          <img src={movie.imagem} alt={movie.nome} />
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Gênero</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{movie.id}</td>
                <td>{movie.nome}</td>
                <td>
                  {movie.genero.charAt(0).toUpperCase() + movie.genero.slice(1)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      ))}
    </>
  );
}
