import React from 'react'
import { WiCloud, WiDaySunny, WiRain, WiStrongWind } from "react-icons/wi";

const getIcon = (condition) => {
  switch (condition) {
    case "Sunny":
      return <WiDaySunny size={48} className="text-yellow-400" />;
    case "Cloudy":
      return <WiCloud size={48} className="text-gray-300" />;
    case "Rainy":
      return <WiRain size={48} className="text-blue-400" />;
    case "Windy":
      return <WiStrongWind size={48} className="text-teal-300" />;
    default:
      return <WiDaySunny size={48} className="text-yellow-400" />;
  }
};

const CityCard = ({ data, convertTemp, unit }) => {
  return (
    <div className="bg-gradient-to-br from-white/30 to-white/10 border border-white/30 
      backdrop-blur-lg rounded-3xl p-6 w-56 flex-shrink-0 text-center 
      shadow-xl hover:scale-105 transition-transform duration-300 ease-in-out">
      
      {/* City Name */}
      <h3 className="text-lg font-bold text-white drop-shadow-md tracking-wide">
        {data.city}
      </h3>
      
      {/* Weather Icon */}
      <div className="flex justify-center items-center my-4">
        {getIcon(data.condition)}
      </div>
      
      {/* Temperature */}
      <p className="text-3xl font-extrabold text-white drop-shadow-sm">
        {Math.round(convertTemp(data.temperatureC))}°{unit}
      </p>
      
      {/* Condition */}
      <p className="text-sm mt-2 text-white/80 italic">
        {data.condition}
      </p>
    </div>
  )
}

export default CityCard
