import React, { useState, useEffect } from 'react';
import { fetchTrending, fetchMovieVideos } from '../api/tmdb';
import YouTube from 'react-youtube';
import '../styles.css';

const Banner = () => {
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    const getTrending = async () => {
      try {
        const trending = await fetchTrending();
        console.log('Trending movies:', trending); // Debug: Log trending movies
        setMovie(trending[0] || null); // Set first movie or null
      } catch (error) {
        console.error('Error fetching trending movies:', error);
      }
    };
    getTrending();
  }, []);

  const playTrailer = async () => {
    if (movie) {
      try {
        const videos = await fetchMovieVideos(movie.id);
        const trailer = videos.find((video) => video.type === 'Trailer' && video.site === 'YouTube');
        setTrailerKey(trailer ? trailer.key : null);
      } catch (error) {
        console.error('Error fetching trailer:', error);
      }
    }
  };

  if (!movie || !movie.backdrop_path) {
    // Fallback UI if no movie or backdrop
    return (
      <div className="banner">
        <div className="banner-content">
          <h1 className="banner-title">No Featured Movie Available</h1>
          <p className="banner-overview">Unable to load featured movie. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="banner"
      style={{ backgroundImage: `ur[](https://image.tmdb.org/t/p/original${movie.backdrop_path})` }}
    >
      <div className="banner-content">
        <h1 className="banner-title">{movie.title}</h1>
        <p className="banner-overview">{movie.overview}</p>
        <button onClick={playTrailer} className="play-button">
          Play Trailer
        </button>
      </div>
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

export default Banner;