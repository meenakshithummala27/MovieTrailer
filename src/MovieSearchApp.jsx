import React, { useState } from "react";
import axios from "axios";

function MovieSearch() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [trailerUrl, setTrailerUrl] = useState("");

  const omdbApiKey = "892732b8";
  const youtubeApiKey = "AIzaSyAi6IQ6bF55QLL0OGpzT4b0oVeotgF2i0g";

  const searchMovies = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      alert("Please enter a movie name");
      return;
    }

    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?s=${query}&apikey=${omdbApiKey}`
      );

      if (response.data.Search) {
        setMovies(response.data.Search);
      } else {
        setMovies([]);
        alert("No movies found");
      }

    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  const playTrailer = async (title) => {
  try {
    const response = await axios.get(
      "https://www.googleapis.com/youtube/v3/search",
      {
        params: {
          part: "snippet",
          maxResults: 1,
          q: `${title} trailer`,
          type: "video",
          key: youtubeApiKey,
        },
      }
    );

    console.log(response.data); // check API response

    if (
      response.data.items &&
      response.data.items.length > 0 &&
      response.data.items[0].id.videoId
    ) {
      const videoId = response.data.items[0].id.videoId;
      setTrailerUrl(`https://www.youtube.com/embed/${videoId}`);
    } else {
      alert("Trailer not found");
    }

  } catch (error) {
    console.error("Error fetching trailer:", error);
  }
};

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🎬 Movie Trailer App</h1>

      <form onSubmit={searchMovies}>
        <input
          type="text"
          placeholder="Search movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: "8px", width: "200px" }}
        />
        <button type="submit" style={{ padding: "8px", marginLeft: "10px" }}>
          Search
        </button>
      </form>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "20px",
          padding: "20px",
        }}
      >
        {movies.map((movie) => (
          <div key={movie.imdbID} style={{ border: "1px solid #ccc", padding: "10px" }}>
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>

            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/150"
              }
              width="150"
            />

            <br />

            <button
              onClick={() => playTrailer(movie.Title)}
              style={{ marginTop: "10px", padding: "6px 10px" }}
            >
              Watch Trailer
            </button>
          </div>
        ))}
      </div>

      {trailerUrl && (
        <div style={{ marginTop: "40px" }}>
          <h2>Trailer</h2>
          <iframe
            width="560"
            height="315"
            src={trailerUrl}
            title="Trailer"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
}

export default MovieSearch;