```jsx
import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const App = () => {

  const [input, setInput] = useState("");
  const [movie, setMovie] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ms = async () => {

    if (input.trim() === "") {
      setError("Please enter a movie name!");
      setMovie([]);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://www.omdbapi.com/?s=${encodeURIComponent(input)}&apikey=9d60b11b`
      );

      if (response.data.Response === "True") {
        setMovie(response.data.Search);
      } else {
        setMovie([]);
        setError("No movies found. Try another search!");
      }

    } catch (error) {
      setError("Something went wrong. Please try again!");
      setMovie([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Movie<span>Hub</span></h2>
        <p>Discover Your Favourite Movies</p>
      </nav>

      {/* Search Section */}
      <section className="hero">

        <h1>Explore the World of Movies</h1>

        <p>Search your favourite movies and discover something amazing.</p>

        <div className="search-box">

          <input
            type="text"
            placeholder="Search movies..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") ms();
            }}
          />

          <button onClick={ms}>
            Search
          </button>

        </div>

      </section>

      {/* Movie Section */}
      <section className="movie-section">

        <h2>Popular Search Results</h2>

        {loading && (
          <p className="message">Searching movies...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        <div className="container">

          {movie.map((item) => (

            <div key={item.imdbID} className="child">

              <div className="poster">
                <img
                  src={
                    item.Poster !== "N/A"
                      ? item.Poster
                      : "https://placehold.co/300x450/222/fff?text=No+Poster"
                  }
                  alt={item.Title}
                />
              </div>

              <div className="movie-info">

                <h3>{item.Title}</h3>

                <div className="details">
                  <span>{item.Year}</span>
                  <span className="type">{item.Type}</span>
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 MovieHub | Explore Movies. Enjoy Entertainment.</p>
      </footer>

    </div>
  );
};

export default App;
```
