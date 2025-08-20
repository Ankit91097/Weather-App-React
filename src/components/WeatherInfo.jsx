import React from 'react'
import { WiHumidity, WiStrongWind, WiCloud, WiDaySunny, WiRain } from "react-icons/wi";

const getIcon = (condition) => {
  switch (condition) {
    case "Sunny":
      return <WiDaySunny size={90} className="text-yellow-400 drop-shadow-md" />;
    case "Cloudy":
      return <WiCloud size={90} className="text-gray-300 drop-shadow-md" />;
    case "Rainy":
      return <WiRain size={90} className="text-blue-400 drop-shadow-md" />;
    default:
      return <WiDaySunny size={90} className="text-yellow-400 drop-shadow-md" />;
  }
};

const WeatherInfo = ({ data, convertTemp, unit }) => {
  return (
    <div className="bg-gradient-to-br from-white/30 to-white/10 border border-white/30 
      backdrop-blur-xl rounded-3xl p-8 w-full max-w-md shadow-2xl text-center 
      hover:scale-[1.02] transition-transform duration-300 ease-in-out">
      
      {/* City */}
      <h1 className="text-3xl font-extrabold mb-3 tracking-wide text-white drop-shadow-sm">
        {data.city}
      </h1>

      {/* Weather Icon */}
      <div className="flex justify-center mb-4">{getIcon(data.condition)}</div>

      {/* Temperature */}
      <p className="text-6xl font-extrabold mb-2 text-white drop-shadow-md">
        {Math.round(convertTemp(data.temperatureC))}°{unit}
      </p>

      {/* Condition */}
      <p className="text-lg opacity-90 italic text-white/90 mb-6">
        {data.condition}
      </p>

      {/* Extra Info */}
      <div className="flex justify-between items-center border-t border-white/30 pt-4">
        <div className="flex items-center gap-2 text-white/90">
          <WiHumidity size={28} className="text-cyan-300" />
          <span className="font-medium">{data.humidity}%</span>
        </div>
        <div className="flex items-center gap-2 text-white/90">
          <WiStrongWind size={28} className="text-teal-300" />
          <span className="font-medium">{data.wind} km/h</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherInfo
