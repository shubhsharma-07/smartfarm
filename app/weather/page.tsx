'use client'
import React, { useState, useEffect } from 'react';

async function searchCities(query: string) {
  if (query.length < 2) return [];
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json`);
  const data = await res.json();
  return data.results || [];
}

async function getCoordsForCity(city: string) {
  const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
  const data = await res.json();
  if (data.results && data.results.length > 0) {
    return { lat: data.results[0].latitude, lon: data.results[0].longitude };
  }
  throw new Error('City not found');
}

function getOpenMeteoUrl(lat: number, lon: number) {
  return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,weathercode&forecast_days=3&timezone=auto`;
}

export default function WeatherPage() {
  const [cityInput, setCityInput] = useState('Delhi');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (city: string) => {
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const { lat, lon } = await getCoordsForCity(city);
      const res = await fetch(getOpenMeteoUrl(lat, lon));
      const data = await res.json();
      setWeather(data);
    } catch (e) {
      setError('City not found or failed to fetch weather.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCityInput(value);
    setShowSuggestions(true);
    
    if (value.length >= 2) {
      try {
        const cities = await searchCities(value);
        setSuggestions(cities);
      } catch (e) {
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (city: any) => {
    setCityInput(city.name);
    setShowSuggestions(false);
    fetchWeather(city.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    if (cityInput.trim()) {
      fetchWeather(cityInput.trim());
    }
  };

  useEffect(() => {
    fetchWeather(cityInput);
    // eslint-disable-next-line
  }, []);

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">☀️ Weather Dashboard</h1>
      <p className="text-gray-600 mb-8">Get hyperlocal weather forecasts for your farm by city.</p>
      
      <form onSubmit={handleSubmit} className="mb-6 relative">
        <div className="relative">
          <input
            type="text"
            placeholder="Search for any city..."
            value={cityInput}
            onChange={handleInputChange}
            onFocus={() => setShowSuggestions(true)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <button 
            type="submit" 
            className="absolute right-2 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
          >
            Search
          </button>
        </div>
        
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
            {suggestions.map((city, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSuggestionClick(city)}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
              >
                <div className="font-medium">{city.name}</div>
                <div className="text-sm text-gray-500">
                  {city.country} {city.admin1 && `• ${city.admin1}`}
                </div>
              </button>
            ))}
          </div>
        )}
      </form>

      {error && <div className="text-red-500 mb-4">{error}</div>}
      {loading && <div className="text-gray-500">Loading...</div>}
      
      {weather && weather.current_weather && (
        <div className="mb-8 bg-blue-50 rounded-lg p-6 text-center">
          <div className="text-lg font-bold text-blue-700 mb-2">Current Weather</div>
          <div className="text-2xl font-bold">{weather.current_weather.temperature}°C</div>
          <div className="text-gray-700">{weather.current_weather.weathercode === 0 ? 'Clear' : 'See forecast below'}</div>
          <div className="text-gray-500 text-sm mt-2">Wind: {weather.current_weather.windspeed} km/h</div>
        </div>
      )}
      
      {weather && weather.daily && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-lg font-bold text-green-700 mb-4">3-Day Forecast</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {weather.daily.time.map((date: string, i: number) => (
              <div key={date} className="bg-green-50 rounded-lg p-4 text-center">
                <div className="font-semibold mb-2">{date}</div>
                <div className="text-2xl font-bold text-green-700">{weather.daily.temperature_2m_max[i]}° / {weather.daily.temperature_2m_min[i]}°C</div>
                <div className="text-gray-700 mt-1">Precip: {weather.daily.precipitation_sum[i]} mm</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
} 