import { useState } from "react";

const Hero = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState("America");

  const getWeather = async () => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=942a344e769410137f72a6e168f23835`
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeatherData(data);
      } else {
        setWeatherData(null);
        alert("City not found");
      }
    } catch (error) {
      console.log(error);
    }
  };
return (
  <div className="min-h-screen bg-gradient-to-br from-sky-400 via-sky-300 to-cyan-200 flex items-center justify-center px-4 py-8">
    <div className="w-full max-w-md rounded-3xl bg-white/80 backdrop-blur-lg shadow-2xl p-8">

      {/* Search */}
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter city..."
          className="flex-1 rounded-2xl border border-gray-200 bg-white px-5 py-3 outline-none focus:ring-2 focus:ring-sky-500 transition"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button
          onClick={getWeather}
          className="rounded-2xl bg-sky-500 px-6 text-white font-semibold shadow-lg hover:bg-sky-600 hover:scale-105 transition duration-300"
        >
          Search
        </button>
      </div>

      {/* Weather Card */}
      <div className="mt-10 text-center">

        <h2 className="text-4xl font-bold text-gray-800">
          {weatherData?.name || "Search for a city"}
        </h2>

        <p className="mt-1 text-gray-500 tracking-wide">
          {weatherData?.sys?.country}
        </p>

       <div className="mt-6 text-8xl">
 <div className="mt-6 text-8xl">
  {weatherData
    ? weatherData.weather[0].icon.endsWith("n")
      ? "🌙"
      : "☀️"
    : "☀️"}
</div>
</div>

        <h1 className="mt-4 text-7xl font-extrabold text-gray-800">
          {weatherData ? `${Math.round(weatherData.main.temp)}°C` : "--"}
        </h1>

        <p className="mt-3 text-2xl text-gray-600 capitalize">
          {weatherData?.weather?.[0]?.main}
        </p>

      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-2 gap-5 mt-10">

        <div className="rounded-2xl bg-white shadow-md p-5 text-center hover:shadow-xl transition">
          <p className="text-sm text-gray-500">Humidity</p>
          <h3 className="mt-2 text-3xl font-bold text-sky-600">
            {weatherData?.main?.humidity ?? "--"}%
          </h3>
        </div>

        <div className="rounded-2xl bg-white shadow-md p-5 text-center hover:shadow-xl transition">
          <p className="text-sm text-gray-500">Wind</p>
          <h3 className="mt-2 text-3xl font-bold text-sky-600">
            {weatherData?.wind?.speed ?? "--"} m/s
          </h3>
        </div>

        <div className="rounded-2xl bg-white shadow-md p-5 text-center hover:shadow-xl transition">
          <p className="text-sm text-gray-500">Feels Like</p>
          <h3 className="mt-2 text-3xl font-bold text-sky-600">
            {weatherData
              ? `${Math.round(weatherData.main.feels_like)}°C`
              : "--"}
          </h3>
        </div>

        <div className="rounded-2xl bg-white shadow-md p-5 text-center hover:shadow-xl transition">
          <p className="text-sm text-gray-500">Pressure</p>
          <h3 className="mt-2 text-3xl font-bold text-sky-600">
            {weatherData?.main?.pressure ?? "--"} hPa
          </h3>
        </div>

      </div>

    </div>
  </div>
);
 
};

export default Hero;