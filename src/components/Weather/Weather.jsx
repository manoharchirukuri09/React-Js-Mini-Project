import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      setError("");
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=437324e5f0c640daa04160900260402&q=${city}&days=1`
      );
      const data = await res.json();

      if (data.error) {
        setError(data.error.message);
        setWeather(null);
        return;
      }

      setWeather(data);
    } catch {
      setError("Failed to fetch weather data");
    }
  };

  return (
    <div className="container" style={{ maxWidth: "400px", margin: "20px auto" }}>
      <h2>Weather Forecast</h2>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div style={{ marginTop: "15px" }}>
          <h3>{weather.location.name}</h3>
          <p>Last Updated: {weather.current.last_updated}</p>

          <img src={weather.current.condition.icon} alt="icon" />
          <p>{weather.current.condition.text}</p>

          <p>Temperature: {weather.current.temp_c} °C</p>
          <p>Feels Like: {weather.current.feelslike_c} °C</p>
          <p>Humidity: {weather.current.humidity} %</p>
          <p>Wind: {weather.current.wind_kph} kph</p>
          <p>Pressure: {weather.current.pressure_mb} mb</p>
          <p>Visibility: {weather.current.vis_km} km</p>
          <p>UV Index: {weather.current.uv}</p>

          <hr />

          <h4>Today’s Forecast</h4>
          <p>Date: {weather.forecast.forecastday[0].date}</p>
          <p>
            Max: {weather.forecast.forecastday[0].day.maxtemp_c} °C | 
            Min: {weather.forecast.forecastday[0].day.mintemp_c} °C
          </p>
          <p>
            Rain Chance: {weather.forecast.forecastday[0].day.daily_chance_of_rain} %
          </p>
          <p>
            Avg Humidity: {weather.forecast.forecastday[0].day.avghumidity} %
          </p>
        </div>
      )}
    </div>
  );
}

export default Weather;
