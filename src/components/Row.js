import React, { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import '../styles.css';

const Row = ({ title, fetchFunction }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchFunction();
      setMovies(data);
    };
    getMovies();
  }, [fetchFunction]);

  return (
    <div className="row">
      <h2 className="row-title">{title}</h2>
      <div className="row-scroll">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Row;