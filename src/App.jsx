import './App.css';

function App() {
  const movies = [
    {
      title: "Thudarum",
      genre: "Action",
      reason: "Thudarum is an exciting action movie filled with thrilling sequences and gripping moments. I love how it keeps you on the edge of your seat while showing the hero’s journey of courage and determination."
    },
    {
      title: "The Conjuring",
      genre: "Horror",
      reason: "The Conjuring is a chilling horror movie based on true events. I love how it builds suspense and keeps you scared throughout with its eerie atmosphere and excellent performances."
    },
    {
      title: "Kantara",
      genre: "Action / Drama",
      reason: "Kantara is an intense and visually stunning movie that blends action and folklore beautifully. I love its story rooted in tradition, the breathtaking fight sequences, and the powerful performance by the lead actor."
    },
    {
      title: "Pushpa 2",
      genre: "Action / Thriller",
      reason: "Pushpa 2 is a thrilling continuation of the Pushpa saga with intense action and gripping drama. I love the larger-than-life characters, high-octane sequences, and the engaging storyline that keeps you hooked."
    },
    {
    title: "Titanic",
    genre: "Romance / Drama",
    reason: "Titanic is a timeless romantic movie that tells the tragic love story of Jack and Rose. I love its emotional depth, beautiful cinematography, and how it captures the intensity of love and loss."
  }
  ];

  return (
    <div>
      {/* Header */}
      <header>
        <h1>My Favorite Movies</h1>
        <p>Movies That Inspired Me</p>
      </header>

      {/* Introduction */}
      <section>
        <p>
          I love watching movies because they transport me to different worlds and stories.
          I enjoy a variety of genres, from thrilling action to heartfelt dramas.
          Movies give me inspiration and joy in my daily life.
        </p>
      </section>

      {/* Movies List */}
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

      {/* Preferences */}
      <section className="preferences">
        <h2>My Movie Preferences</h2>
        <p>Favorite Genres: Sci-Fi, Action, Comedy, Romance</p>
        <p>Favorite Actor: Vijay Thalapathy</p>
        <p>Watching Frequency: Weekly night movies</p>
      </section>
    </div>
  );
}

export default App;
