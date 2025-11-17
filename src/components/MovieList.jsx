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
  <section style={{ padding: "0 20px", marginBottom: "20px" }}>
    <h2>My Top Movies</h2>
    {movies.map((movie, index) => (
      <div key={index} style={{ marginBottom: "10px", padding: "10px", border: "1px solid #ccc" }}>
        <h3>{movie.title}</h3>
        <p><strong>Genre:</strong> {movie.genre}</p>
        <p>{movie.reason}</p>
      </div>
    ))}
  </section>
);

export default MovieList;
