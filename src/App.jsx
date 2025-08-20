import React, { useState } from 'react'
import { weatherData } from "./data/weatherData";
import WeatherInfo from "./components/WeatherInfo";
import CityCard from "./components/CityCard";
import ToggleUnit from "./components/ToggleUnit";

const App = () => {
  const [unit, setUnit] = useState("C"); // "C" or "F"

  const convertTemp = (c) => (unit === "C" ? c : (c * 9) / 5 + 32);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-800 via-gray-900 to-gray-900 
      flex flex-col items-center px-6 py-10 text-white font-sans">

      {/* App Title */}
      <h1 className="text-4xl font-extrabold mb-8 tracking-wide text-center drop-shadow-md">
        Weather Dashboard
      </h1>

      {/* Search Input */}
      <div className="w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="🔍  Search city..."
          className="w-full p-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 
            shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Toggle Celsius / Fahrenheit */}
      <ToggleUnit unit={unit} setUnit={setUnit} />

      {/* Main Weather Info */}
      <WeatherInfo 
        data={weatherData.current} 
        convertTemp={convertTemp} 
        unit={unit} 
      />

      {/* Other Cities */}
      <h2 className="text-2xl font-semibold mt-10 mb-4 tracking-wide">Other Cities</h2>
      <div className="flex gap-5 overflow-x-auto w-full max-w-5xl pb-4 hide-scrollbar">
        {weatherData.others.map((city, index) => (
          <CityCard 
            key={index} 
            data={city} 
            convertTemp={convertTemp} 
            unit={unit} 
          />
        ))}
      </div>
    </div>
  )
}

export default App
