import React from 'react';
import MovieCard from './MovieCard';
import '../styles/FavoritesList.css';

const FavoritesList = ({ favorites, onRemoveFromFavorites, onGetRecommendations, onRate }) => {
  if (favorites.length === 0) {
    return (
      <div className="favorites-list">
        <h2>Your Favorites</h2>
        <p className="no-favorites">No favorite movies yet. Start adding some!</p>
      </div>
    );
  }

  return (
    <div className="favorites-list">
      <h2>Your Favorites ({favorites.length})</h2>
      <div className="movies-grid">
        {favorites.map(movie => (
          <div key={movie.id} className="favorite-item">
            <MovieCard 
              movie={movie}
              onAddToFavorites={onRemoveFromFavorites}
              onGetRecommendations={onGetRecommendations}
              onRate={onRate}
              isFavorite={true}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;