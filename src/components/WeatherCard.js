import React from 'react';

function WeatherCard({ weather }) {
  if (!weather || !weather.weather || weather.weather.length === 0) {
    return null;
  }

  const {
    name,
    sys,
    main,
    wind,
    weather: weatherArr,
  } = weather;

  const condition = weatherArr[0];
  const iconUrl = `https://openweathermap.org/img/wn/${condition.icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div>
          <h2 className="city-name">
            {name}, {sys?.country}
          </h2>
          <p className="condition-text">{condition.description}</p>
        </div>
        <img src={iconUrl} alt={condition.description} className="weather-icon" />
      </div>

      <div className="weather-details">
        <div className="temp-block">
          <span className="temp-main">{Math.round(main.temp)}°C</span>
          <p className="temp-feels">
            Feels like: {Math.round(main.feels_like)}°C
          </p>
        </div>

        <div className="extra-info">
          <p>Min: {Math.round(main.temp_min)}°C</p>
          <p>Max: {Math.round(main.temp_max)}°C</p>
          <p>Humidity: {main.humidity}%</p>
          <p>Pressure: {main.pressure} hPa</p>
          <p>Wind: {wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
