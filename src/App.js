import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieCard from './components/MovieCard';
import FavoritesList from './components/FavoritesList';
import RecommendationsList from './components/RecommendationsList';
import tmdbApi from './services/tmdbApi';
import './styles/App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [userRatings, setUserRatings] = useState({});
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('search');

  // Load popular movies on startup
  useEffect(() => {
    loadPopularMovies();
    loadFavoritesFromStorage();
    loadRatingsFromStorage();
  }, []);

  const loadPopularMovies = async () => {
    setLoading(true);
    const popularMovies = await tmdbApi.getPopularMovies();
    setMovies(popularMovies);
    setLoading(false);
  };

  const loadFavoritesFromStorage = () => {
    const savedFavorites = localStorage.getItem('movieFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  };

  const loadRatingsFromStorage = () => {
    const savedRatings = localStorage.getItem('movieRatings');
    if (savedRatings) {
      setUserRatings(JSON.parse(savedRatings));
    }
  };

  const handleSearch = async (query) => {
    setLoading(true);
    const searchResults = await tmdbApi.searchMovies(query);
    setMovies(searchResults);
    setLoading(false);
  };

  const handleAddToFavorites = (movie) => {
    const updatedFavorites = [...favorites, movie];
    setFavorites(updatedFavorites);
    localStorage.setItem('movieFavorites', JSON.stringify(updatedFavorites));
  };

  const handleRemoveFromFavorites = (movie) => {
    const updatedFavorites = favorites.filter(fav => fav.id !== movie.id);
    setFavorites(updatedFavorites);
    localStorage.setItem('movieFavorites', JSON.stringify(updatedFavorites));
  };

  const handleGetRecommendations = async (movieId) => {
    setLoading(true);
    const movieRecommendations = await tmdbApi.getRecommendations(movieId);
    setRecommendations(movieRecommendations);
    setActiveTab('recommendations');
    setLoading(false);
  };

  const handleRate = (movieId, rating) => {
    const updatedRatings = { ...userRatings, [movieId]: rating };
    setUserRatings(updatedRatings);
    localStorage.setItem('movieRatings', JSON.stringify(updatedRatings));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎬 Movie Recommendation System</h1>
        <SearchBar onSearch={handleSearch} />
      </header>

      <nav className="tab-navigation">
        <button 
          className={activeTab === 'search' ? 'active' : ''} 
          onClick={() => setActiveTab('search')}
        >
          Search & Discover
        </button>
        <button 
          className={activeTab === 'favorites' ? 'active' : ''} 
          onClick={() => setActiveTab('favorites')}
        >
          My Favorites ({favorites.length})
        </button>
        <button 
          className={activeTab === 'recommendations' ? 'active' : ''} 
          onClick={() => setActiveTab('recommendations')}
        >
          Recommendations
        </button>
      </nav>

      <main className="app-content">
        {loading && <div className="loading">Loading...</div>}
        
        {activeTab === 'search' && (
          <div className="movies-section">
            <h2>Movies</h2>
            <div className="movies-grid">
              {movies.map(movie => (
                <MovieCard 
                  key={movie.id}
                  movie={movie}
                  onAddToFavorites={handleAddToFavorites}
                  onGetRecommendations={handleGetRecommendations}
                  onRate={handleRate}
                  isFavorite={favorites.some(fav => fav.id === movie.id)}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'favorites' && (
          <FavoritesList 
            favorites={favorites}
            onRemoveFromFavorites={handleRemoveFromFavorites}
            onGetRecommendations={handleGetRecommendations}
            onRate={handleRate}
          />
        )}

        {activeTab === 'recommendations' && (
          <RecommendationsList 
            recommendations={recommendations}
            onAddToFavorites={handleAddToFavorites}
            onGetRecommendations={handleGetRecommendations}
            onRate={handleRate}
            favorites={favorites}
          />
        )}
      </main>
    </div>
  );
}

export default App;