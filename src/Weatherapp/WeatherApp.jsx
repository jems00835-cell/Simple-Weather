import React, { useState } from "react";
import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiFog,
} from "react-icons/wi";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const apiKey = import.meta.env.VITE_OPENWEATHER_KEY;
  console.log("api", apiKey)

  const getWeather = async () => {
    if (!city) return;
    try {
      

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);

      if (data.cod === 200) {
        setWeather({
          name: data.name,
          temp: Math.round(data.main.temp),
          condition: data.weather[0].description,
          main: data.weather[0].main.toLowerCase(),
        });
      } else {
        setWeather(null);
        alert(data.message || "City not found!");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  const getIcon = (main) => {
    if (main.includes("clear")) return <WiDaySunny size={60} color="#f39c12" />;
    if (main.includes("rain")) return <WiRain size={60} color="#3498db" />;
    if (main.includes("snow")) return <WiSnow size={60} color="#00f2fe" />;
    if (main.includes("cloud")) return <WiCloud size={60} color="#95a5a6" />;
    if (main.includes("thunder")) return <WiThunderstorm size={60} color="#34495e" />;
    if (main.includes("fog")) return <WiFog size={60} color="#7f8c8d" />;
    return <WiDaySunny size={60} color="#f39c12" />;
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Weather App</h2>
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={styles.input}
        />
        <button onClick={getWeather} style={styles.button}>
          Get Weather
        </button>

        {weather && (
          <div style={styles.result}>
            <h3>{weather.name}</h3>
            <div style={styles.icon}>{getIcon(weather.main)}</div>
            <div style={styles.temp}>{weather.temp}°C</div>
            <div style={styles.condition}>{weather.condition}</div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "40px",
  },
  card: {
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
    padding: "20px",
    textAlign: "center",
    width: "300px",
  },
  input: {
    padding: "10px",
    margin: "10px 0",
    width: "80%",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 15px",
    background: "#4facfe",
    border: "none",
    borderRadius: "6px",
    color: "#fff",
    cursor: "pointer",
  },
  result: {
    marginTop: "20px",
  },
  icon: {
    margin: "10px 0",
  },
  temp: {
    fontSize: "40px",
    fontWeight: "bold",
    color: "#ff5722",
  },
  condition: {
    fontSize: "18px",
    color: "#555",
  },
};

export default WeatherApp;
