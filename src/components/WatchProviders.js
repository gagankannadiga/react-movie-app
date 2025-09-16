import React, { useState, useEffect } from 'react';
import tmdbApi from '../services/tmdbApi';
import '../styles/WatchProviders.css';

const WatchProviders = ({ movieId, movieTitle }) => {
  const [providers, setProviders] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState('US');

  // Popular OTT platforms with their direct search URLs
  const ottPlatforms = {
    'Netflix': {
      logo: 'https://image.tmdb.org/t/p/original/9A1JSVmSxsyaBK4SUFsYVqbAYfW.jpg',
      searchUrl: `https://www.netflix.com/search?q=${encodeURIComponent(movieTitle)}`,
      color: '#E50914'
    },
    'Amazon Prime Video': {
      logo: 'https://image.tmdb.org/t/p/original/emthp39XA2YScoYL1p0sdbAH2WA.jpg',
      searchUrl: `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encodeURIComponent(movieTitle)}`,
      color: '#00A8E1'
    },
    'Disney Plus': {
      logo: 'https://image.tmdb.org/t/p/original/dgPueyEdOwpQ10fjuhL2WYFQwQs.jpg',
      searchUrl: `https://www.disneyplus.com/search?q=${encodeURIComponent(movieTitle)}`,
      color: '#113CCF'
    },
    'HBO Max': {
      logo: 'https://image.tmdb.org/t/p/original/nmU4Z2djnTZUQWaWGkYy9B8jlKu.jpg',
      searchUrl: `https://play.hbomax.com/search?q=${encodeURIComponent(movieTitle)}`,
      color: '#7B2CBF'
    },
    'Hulu': {
      logo: 'https://image.tmdb.org/t/p/original/kjsPeOHaNygGfPmjiIyFm4kWjL9.jpg',
      searchUrl: `https://www.hulu.com/search?q=${encodeURIComponent(movieTitle)}`,
      color: '#1CE783'
    },
    'YouTube': {
      logo: 'https://image.tmdb.org/t/p/original/peURlLlr8jggOwK53fJ5wdQl05y.jpg',
      searchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(movieTitle + ' full movie')}`,
      color: '#FF0000'
    },
    'Apple TV': {
      logo: 'https://image.tmdb.org/t/p/original/peURlLlr8jggOwK53fJ5wdQl05y.jpg',
      searchUrl: `https://tv.apple.com/search?term=${encodeURIComponent(movieTitle)}`,
      color: '#000000'
    },
    'Hotstar': {
      logo: 'https://via.placeholder.com/50x50/1f80e0/ffffff?text=HS',
      searchUrl: `https://www.hotstar.com/in/search?q=${encodeURIComponent(movieTitle)}`,
      color: '#1f80e0'
    },
    'Zee5': {
      logo: 'https://via.placeholder.com/50x50/6c5ce7/ffffff?text=Z5',
      searchUrl: `https://www.zee5.com/search?q=${encodeURIComponent(movieTitle)}`,
      color: '#6c5ce7'
    },
    'SonyLIV': {
      logo: 'https://via.placeholder.com/50x50/ff6b6b/ffffff?text=SL',
      searchUrl: `https://www.sonyliv.com/search?q=${encodeURIComponent(movieTitle)}`,
      color: '#ff6b6b'
    }
  };

  const countries = {
    'US': 'United States',
    'IN': 'India',
    'GB': 'United Kingdom',
    'CA': 'Canada',
    'AU': 'Australia',
    'DE': 'Germany',
    'FR': 'France',
    'JP': 'Japan',
    'BR': 'Brazil'
  };

  useEffect(() => {
    fetchWatchProviders();
  }, [movieId, selectedCountry]);

  const fetchWatchProviders = async () => {
    setLoading(true);
    const watchProviders = await tmdbApi.getWatchProviders(movieId);
    setProviders(watchProviders);
    setLoading(false);
  };

  const getProviderLogo = (providerName) => {
    return ottPlatforms[providerName]?.logo || 
           'https://via.placeholder.com/50x50?text=OTT';
  };

  const getDirectLink = (providerName) => {
    return ottPlatforms[providerName]?.searchUrl || '#';
  };

  const getProviderColor = (providerName) => {
    return ottPlatforms[providerName]?.color || '#667eea';
  };

  if (loading) {
    return <div className="watch-providers-loading">Loading watch options...</div>;
  }

  const countryData = providers[selectedCountry];
  
  return (
    <div className="watch-providers">
      <div className="providers-header">
        <h3>🎬 Where to Watch</h3>
        <select 
          value={selectedCountry} 
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="country-select"
        >
          {Object.entries(countries).map(([code, name]) => (
            <option key={code} value={code}>{name}</option>
          ))}
        </select>
      </div>

      {countryData ? (
        <div className="providers-content">
          {countryData.flatrate && (
            <div className="provider-section">
              <h4>🔓 Stream (Subscription)</h4>
              <div className="providers-grid">
                {countryData.flatrate.map(provider => (
                  <div key={provider.provider_id} className="provider-card">
                    <img 
                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="provider-logo"
                    />
                    <div className="provider-info">
                      <span className="provider-name">{provider.provider_name}</span>
                      <a 
                        href={getDirectLink(provider.provider_name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="watch-button"
                        style={{backgroundColor: getProviderColor(provider.provider_name)}}
                      >
                        Watch Now
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {countryData.rent && (
            <div className="provider-section">
              <h4>💰 Rent/Buy</h4>
              <div className="providers-grid">
                {countryData.rent.map(provider => (
                  <div key={provider.provider_id} className="provider-card">
                    <img 
                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="provider-logo"
                    />
                    <div className="provider-info">
                      <span className="provider-name">{provider.provider_name}</span>
                      <a 
                        href={getDirectLink(provider.provider_name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="watch-button rent-button"
                      >
                        Rent/Buy
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {countryData.buy && !countryData.rent && (
            <div className="provider-section">
              <h4>🛒 Buy</h4>
              <div className="providers-grid">
                {countryData.buy.map(provider => (
                  <div key={provider.provider_id} className="provider-card">
                    <img 
                      src={`https://image.tmdb.org/t/p/original${provider.logo_path}`}
                      alt={provider.provider_name}
                      className="provider-logo"
                    />
                    <div className="provider-info">
                      <span className="provider-name">{provider.provider_name}</span>
                      <a 
                        href={getDirectLink(provider.provider_name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="watch-button buy-button"
                      >
                        Buy Now
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="no-providers">
          <p>No official streaming options available in {countries[selectedCountry]}.</p>
          <div className="search-alternatives">
            <h4>🔍 Try searching on these platforms:</h4>
            <div className="providers-grid">
              {Object.entries(ottPlatforms).map(([name, platform]) => (
                <div key={name} className="provider-card">
                  <div className="provider-info">
                    <span className="provider-name">{name}</span>
                    <a 
                      href={platform.searchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="watch-button search-button"
                      style={{backgroundColor: platform.color}}
                    >
                      Search
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      <div className="provider-disclaimer">
        <small>* Availability may vary. Click to search on the respective platforms.</small>
      </div>
    </div>
  );
};

export default WatchProviders;