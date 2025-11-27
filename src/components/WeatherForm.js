import React, { useState } from 'react';

function WeatherForm({ onSearch }) {
  const [inputCity, setInputCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputCity.trim()) return;
    onSearch(inputCity.trim());
    setInputCity('');
  };

  return (
    <form className="weather-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter city (e.g., Toronto)"
        value={inputCity}
        onChange={(e) => setInputCity(e.target.value)}
        className="city-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}

export default WeatherForm;
