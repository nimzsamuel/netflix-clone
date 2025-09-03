import React, { useState, useEffect } from 'react';
import Banner from '../components/Banner';
import Row from '../components/Row';
import MovieCard from '../components/MovieCard'; // Add this import
import { fetchTrending, fetchTopRated, fetchGenres, fetchMoviesByGenre } from '../api/tmdb';
import '../styles.css'; // Import custom CSS

const Home = ({ searchResults }) => {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    const getGenres = async () => {
      const data = await fetchGenres();
      setGenres(data.slice(0, 5)); // Limit to 5 genres for performance
    };
    getGenres();
  }, []);

  if (searchResults && searchResults.length > 0) {
    return (
      <div className="home-container">
        <h2 className="section-title">Search Results</h2>
        <div className="movie-grid">
          {searchResults.map((movie) => (
            <MovieCard key={movie.id} movie={movie} /> // Line 24: Now defined
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="home-container">
      <Banner />
      <Row title="Trending Now" fetchFunction={fetchTrending} />
      <Row title="Top Rated" fetchFunction={fetchTopRated} />
      {genres.map((genre) => (
        <Row key={genre.id} title={genre.name} fetchFunction={() => fetchMoviesByGenre(genre.id)} />
      ))}
    </div>
  );
};

export default Home;