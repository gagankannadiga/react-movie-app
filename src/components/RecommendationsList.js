import React from 'react';
import MovieCard from './MovieCard';

const RecommendationsList = ({ recommendations, onAddToFavorites, onGetRecommendations, favorites, onRate }) => {
  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="recommendations-list">
      <h2>Recommended for You</h2>
      <div className="movies-grid">
        {recommendations.map(movie => (
          <MovieCard 
            key={movie.id}
            movie={movie}
            onAddToFavorites={onAddToFavorites}
            onGetRecommendations={onGetRecommendations}
            onRate={onRate}
            isFavorite={favorites.some(fav => fav.id === movie.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default RecommendationsList;