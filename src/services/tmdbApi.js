import axios from 'axios';

// Replace 'YOUR_API_KEY' with your actual TMDB API key
const API_KEY = '1fb5507efb232610c032762d5a25ea32';
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = {
  // Search movies
  searchMovies: async (query) => {
    try {
      const response = await axios.get(`${BASE_URL}/search/movie`, {
        params: {
          api_key: API_KEY,
          query: query,
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error searching movies:', error);
      return [];
    }
  },

  // Get popular movies
  getPopularMovies: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/popular`, {
        params: {
          api_key: API_KEY,
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      return [];
    }
  },

  // Get movie recommendations
  getRecommendations: async (movieId) => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/${movieId}/recommendations`, {
        params: {
          api_key: API_KEY,
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      return [];
    }
  },

  // Get watch providers (OTT platforms)
  getWatchProviders: async (movieId) => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/${movieId}/watch/providers`, {
        params: {
          api_key: API_KEY,
        }
      });
      return response.data.results;
    } catch (error) {
      console.error('Error fetching watch providers:', error);
      return {};
    }
  },

  // Get movie details (includes homepage link)
  getMovieDetails: async (movieId) => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/${movieId}`, {
        params: {
          api_key: API_KEY,
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return null;
    }
  }
};

export default tmdbApi;