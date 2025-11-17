const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi",
    reason: "Mind-bending story and incredible visuals make it unforgettable."
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    reason: "Amazing performances and gripping storyline."
  },
  {
    title: "Forrest Gump",
    genre: "Drama",
    reason: "Heartwarming and inspiring journey of a unique individual."
  },
  {
    title: "The Grand Budapest Hotel",
    genre: "Comedy",
    reason: "Quirky, visually stunning, and brilliantly directed."
  }
];

const MovieList = () => (
  <section>
    <h2>My Top Movies</h2>
    {movies.map((movie, index) => (
      <div key={index} className="movie-card">
        <h3>{movie.title}</h3>
        <p><strong>Genre:</strong> {movie.genre}</p>
        <p>{movie.reason}</p>
      </div>
    ))}
  </section>
);

export default MovieList;
