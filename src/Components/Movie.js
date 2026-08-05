
import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [input, setInput] = useState("");
  const [movie, setMovie] = useState([]);

  const search = async () => {
    try {
      const response = await axios.get(`http://www.omdbapi.com/?s=${input}&apikey=9d60b11b`);

      setMovie(response.data.Search || []);
    } catch (error) {
      console.log("API not working...", error);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        placeholder="Enter movie name"
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={search}>Search Movie</button>

      {movie.map((item) => (
        <div key={item.imdbID}>
          <img src={item.Poster} alt={item.Title} width="150" />
          <h3>{item.Title}</h3>
          <p>{item.Year}</p>
        </div>
      ))}
    </div>
  );
};

export default App;