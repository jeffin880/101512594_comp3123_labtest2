import React, { useState, useEffect } from 'react';
import axios from 'axios';
import WeatherForm from './components/WeatherForm';
import WeatherCard from './components/WeatherCard';
import './index.css';

function App() {
  const [city, setCity] = useState('Toronto');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const apiKey = process.env.REACT_APP_WEATHER_API_KEY;
  
  console.log('API KEY IN REACT:', apiKey);


  const fetchWeather = async (cityName) => {
    if (!cityName || !apiKey) {
      setError('Missing city or API key.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setWeather(null);

      const response = await axios.get(
        'https://api.openweathermap.org/data/2.5/weather',
        {
          params: {
            q: cityName,
            appid: apiKey,
            units: 'metric',
          },
        }
      );

      setWeather(response.data);
      setCity(response.data.name);
    } catch (err) {
      console.error(err);
      setError('City not found or problem fetching weather.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // fetchWeather(city); 
   
  }, []);

  const handleSearch = (cityName) => {
    fetchWeather(cityName);
  };

  return (
    <div className="app-container">
      <div className="weather-app">
        <h1 className="app-title">Weather Now</h1>
        <p className="app-subtitle">Search weather by city name</p>

        <WeatherForm onSearch={handleSearch} />

        {loading && <p className="status-text">Loading...</p>}
        {error && <p className="error-text">{error}</p>}

        {weather && !loading && !error && (
          <WeatherCard weather={weather} />
        )}

        <footer className="app-footer">
          <span>Data from OpenWeatherMap</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
