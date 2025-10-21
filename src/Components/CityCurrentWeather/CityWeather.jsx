import React from "react"
import { useCityWeatherQuery } from "../app/Features/WeatherApi"

const CityWeather = () => {
  // 🔹 This hook automatically fetches weather data for "London"
  const { data, error, isLoading } = useCityWeatherQuery("Rahim Yar Khan")

  // 🔹 Loading State
  if (isLoading) {
    return <p className="text-blue-500 text-lg">Loading weather data...</p>
  }

  // 🔹 Error State
  if (error) {
    return <p className="text-red-500 text-lg">Something went wrong fetching weather!</p>
  }

  // 🔹 Once data is ready, display it
  return (
    <div
      className="p-6 max-w-md mx-auto bg-blue-100 rounded-2xl shadow-md mt-10 text-center"
    >
      <h2 className="text-2xl font-bold mb-2 text-blue-700">
        🌤 Weather in {data.location.name}, {data.location.country}
      </h2>
      <p className="text-lg text-gray-700">
        Temperature: <strong>{data.current.temp_c}°C</strong>
      </p>
      <p className="text-gray-600">
        Condition: <strong>{data.current.condition.text}</strong>
      </p>
      <img
        src={data.current.condition.icon}
        alt="Weather Icon"
        className="mx-auto mt-2"
      />
      <p className="mt-2 text-gray-500 text-sm">
        Feels like {data.current.feelslike_c}°C
      </p>
    </div>
  )
}

export default CityWeather



// import React from 'react'
// import { useCityWeatherQuery } from '../app/Features/WeatherApi'

// const CityWeather = () => {
//   const { isLoading, data, error } = useCityWeatherQuery("london")

//   console.log(data)

//   return <div>CityWeather</div>
// }

// export default CityWeather
