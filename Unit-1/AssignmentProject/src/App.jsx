import './App.css';

function App() {
  const movieTitle = "3 Idiots";
  const releaseYear = 2009;
  const tagline = "All Is Well!";
  const currentYear = 2026;

  return (
    <div className="movie-banner">
      <h1>{movieTitle}</h1>

      <h2>Release Year: {releaseYear}</h2>

      <p>{tagline}</p>

      <p>
        I love this movie because it teaches students to follow their passion,
        enjoy learning, and never be afraid of failure.
      </p>

      <p>
        It's been {currentYear - releaseYear} years since release.
      </p>
    </div>
  );
}

export default App;