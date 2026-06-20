import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div>
      <img src={movie.poster} alt={movie.Title} />
      <h2>{movie.Title}</h2>
      <p>{movie.Year}</p>
      <p>{movie.Genre}</p>
    </div>
  );
};

export default MovieCard;
