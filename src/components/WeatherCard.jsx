import '../styles/WeatherCard.css';

export default function WeatherCard({ weather, onAddFavorite }) {
  if (!weather) {
    return <div className="weather-card empty">No weather data yet</div>;
  }

  const { name, sys, main, weather: weatherData, wind, clouds } = weather;
  const description = weatherData[0].description;
  const icon = weatherData[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2>{name}, {sys.country}</h2>
        <button 
          onClick={() => onAddFavorite(name)}
          className="favorite-btn"
          title="Add to favorites"
        >
          ⭐
        </button>
      </div>

      <div className="weather-main">
        <img src={iconUrl} alt={description} className="weather-icon" />
        <div className="temperature">
          <span className="temp">{Math.round(main.temp)}°C</span>
          <span className="description">{description}</span>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="label">Feels Like</span>
          <span className="value">{Math.round(main.feels_like)}°C</span>
        </div>
        <div className="detail-item">
          <span className="label">Humidity</span>
          <span className="value">{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="label">Wind Speed</span>
          <span className="value">{wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="label">Cloudiness</span>
          <span className="value">{clouds.all}%</span>
        </div>
      </div>
    </div>
  );
}
