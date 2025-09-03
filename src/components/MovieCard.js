import React, { useState, useEffect } from 'react';
import { fetchMovieDetails, fetchMovieVideos } from '../api/tmdb';
import YouTube from 'react-youtube';
import '../styles.css';

const MovieCard = ({ movie }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [details, setDetails] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const toggleDetails = async () => {
    if (!showDetails) {
      const data = await fetchMovieDetails(movie.id);
      setDetails(data);
    }
    setShowDetails(!showDetails);
  };

  const playTrailer = async (e) => {
    e.stopPropagation(); // Prevent triggering toggleDetails when clicking Play
    const videos = await fetchMovieVideos(movie.id);
    const trailer = videos.find((video) => video.type === 'Trailer' && video.site === 'YouTube');
    setTrailerKey(trailer ? trailer.key : null);
  };

  const toggleFavorite = (e) => {
    e.stopPropagation(); // Prevent triggering toggleDetails
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const updated = isFavorite
      ? favorites.filter((id) => id !== movie.id)
      : [...favorites, movie.id];
    localStorage.setItem('favorites', JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setIsFavorite(favorites.includes(movie.id));
  }, [movie.id]);

  return (
    <div className="movie-card" onClick={toggleDetails}>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="movie-poster"
      />
      {showDetails && details && (
        <div className="movie-details">
          <h3 className="movie-title">{details.title}</h3>
          <p className="movie-overview">{details.overview}</p>
          <div className="movie-actions">
            <button onClick={playTrailer} className="play-button">
              Play
            </button>
            <button onClick={toggleFavorite} className="favorite-button">
              {isFavorite ? 'Remove Favorite' : 'Add Favorite'}
            </button>
          </div>
          <button onClick={toggleDetails} className="close-button">Close</button>
        </div>
      )}
      {trailerKey && (
        <div className="trailer-overlay">
          <YouTube
            videoId={trailerKey}
            opts={{
              width: '100%',
              height: '100%',
              playerVars: {
                autoplay: 1,
              },
            }}
            className="youtube-player"
          />
          <button onClick={() => setTrailerKey(null)} className="close-button">Close</button>
        </div>
      )}
    </div>
  );
};

export default MovieCard;