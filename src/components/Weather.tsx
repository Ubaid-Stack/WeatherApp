import { useState } from "react";
import useWeather from "../hooks/useWeather";

const Weather = () => {
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");
  const { weather, error, loading, setLoading } = useWeather(search);

  const handleSearch = () => {
    if (city.trim() === "") return;
    setLoading(true);
    setSearch(city);
  };

  return (
    <div>
      <h1>Weather App</h1>
      <div>
        <input
          type="text"
          placeholder="Enter City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button className="" onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
      {!search && <p>Please enter a city name.</p>}
      {loading && search && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {!loading && weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>Temp: {weather.main.temp}°C</p>
          <p>Feels like: {weather.main.feels_like}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Wind: {weather.wind.speed} m/s</p>
          <p>{weather.weather[0].description}</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt={weather.weather[0].description}
          />
        </div>
      )}
    </div>
  );
};

export default Weather;
