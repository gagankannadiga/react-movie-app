import React, { useState } from 'react';
import WatchProviders from './WatchProviders';
import '../styles/MovieCard.css';

const MovieCard = ({ movie, onAddToFavorites, onGetRecommendations, isFavorite, onRate }) => {
  const [showWatchOptions, setShowWatchOptions] = useState(false);
  
  const imageUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` 
    : '/placeholder-image.jpg';

  const handleRating = (rating) => {
    onRate(movie.id, rating);
  };

  return (
    <div className="movie-card">
      <img src={imageUrl} alt={movie.title} className="movie-poster" />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">{movie.release_date?.substring(0, 4)}</p>
        <p className="movie-rating">⭐ {movie.vote_average}/10</p>
        <p className="movie-overview">{movie.overview?.substring(0, 100)}...</p>
        
        {/* Rating System */}
        <div className="user-rating">
          <span>Your Rating: </span>
          {[1, 2, 3, 4, 5].map(star => (
            <span 
              key={star} 
              className="star" 
              onClick={() => handleRating(star)}
            >
              ⭐
            </span>
          ))}
        </div>

        <div className="movie-actions">
          <button 
            onClick={() => onAddToFavorites(movie)}
            className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
          >
            {isFavorite ? '❤️ Favorited' : '🤍 Add to Favorites'}
          </button>
          <button 
            onClick={() => onGetRecommendations(movie.id)}
            className="recommend-btn"
          >
            Get Recommendations
          </button>
          <button 
            onClick={() => setShowWatchOptions(!showWatchOptions)}
            className="watch-btn"
          >
            {showWatchOptions ? '📱 Hide Watch Options' : '📱 Where to Watch'}
          </button>
        </div>

        {/* Watch Providers Section */}
        {showWatchOptions && (
          <WatchProviders 
            movieId={movie.id} 
            movieTitle={movie.title}
          />
        )}
      </div>
    </div>
  );
};

export default MovieCard;