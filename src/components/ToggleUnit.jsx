import React from 'react'

const ToggleUnit = ({ unit, setUnit }) => {
  return (
    <div className="flex items-center bg-white/20 backdrop-blur-md rounded-full p-1 shadow-inner mb-6 border border-white/30">
      <button
        onClick={() => setUnit("C")}
        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
          ${unit === "C" 
            ? "bg-white text-blue-600 shadow-md" 
            : "text-white/80 hover:text-white"}`}
      >
        °C
      </button>
      <button
        onClick={() => setUnit("F")}
        className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
          ${unit === "F" 
            ? "bg-white text-blue-600 shadow-md" 
            : "text-white/80 hover:text-white"}`}
      >
        °F
      </button>
    </div>
  )
}

export default ToggleUnit
