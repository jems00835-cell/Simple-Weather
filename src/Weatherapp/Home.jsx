import React from "react";
import WeatherApp from "./WeatherApp.jsx";

function Home() {
  return (
    <div>
      <h1 style={{ textAlign: "center", color: "#fff", marginTop: "20px" }}>
        Welcome to My Weather App
      </h1>
      <WeatherApp />
    </div>
  );
}

export default Home;
