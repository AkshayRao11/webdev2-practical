import React, { useContext } from "react";
import { MovieContext } from "./MovieContext";

function MovieComponent() {
  const { movie, setMovie } = useContext(MovieContext);

  return (
    <div>
      <h2>Movie: {movie}</h2>
      <button onClick={() => setMovie("Pushpa")}>
        Change Movie
      </button>
    </div>
  );
}

export default MovieComponent;