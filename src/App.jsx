import { useState, useEffect } from 'react';
import axios from 'axios';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import FavoritesList from './components/FavoritesList';
import LoadingSpinner from './components/LoadingSpinner';
import './styles/App.css';

const API_KEY = 'ad56fc69e19125eef63123b2e44e2ac9';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

export default function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('weatherFavorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('weatherFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const searchWeather = async (city) => {
    if (!city.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await axios.get(API_URL, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'metric',
        },
      });
      setWeather(response.data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('City not found');
      } else {
        setError('Failed to fetch weather data');
      }
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const addFavorite = (city) => {
    if (!favorites.includes(city)) {
      setFavorites([...favorites, city]);
    } else {
      alert('Already in favorites!');
    }
  };

  const deleteFavorite = (city) => {
    setFavorites(favorites.filter(fav => fav !== city));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🌤️ Weather App</h1>
        <p>Get real-time weather for any city</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={searchWeather} loading={loading} />

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <LoadingSpinner />
        ) : (
          <WeatherCard weather={weather} onAddFavorite={addFavorite} />
        )}

        <FavoritesList
          favorites={favorites}
          onSelectFavorite={searchWeather}
          onDeleteFavorite={deleteFavorite}
        />
      </main>

      <footer className="app-footer">
        <p>Data from OpenWeatherMap API</p>
      </footer>
    </div>
  );
}
