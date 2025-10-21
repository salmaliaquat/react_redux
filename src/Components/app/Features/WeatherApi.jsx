import {createApi , fetchBaseQuery} from "@reduxjs/toolkit/query/react"


export const WeatherData = createApi({
    reducerPath : "weather",
    baseQuery : fetchBaseQuery({baseUrl : "http://api.weatherapi.com/v1"}),
    endpoints : (builder)=>({

        CityWeather : builder.query({
            query : (cityName)=> `current.json?key=3a24777667dd43d099460139252506&q=${cityName}&aqi=yes`
        }),


    })
})


export const  {useCityWeatherQuery} = WeatherData