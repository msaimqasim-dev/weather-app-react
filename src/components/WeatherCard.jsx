import React, { useState, useEffect } from 'react'

const WeatherCard = ({ searchedCity }) => {

  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [weatherLocation, setWeatherLocation] = useState(null)
  const [unit, setUnit] = useState("C")

  useEffect(() => {
    if (!searchedCity) return

    const fetchWeather = async () => {
      try {
        setLoading(true)
        setError("")

        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${searchedCity}&count=1`
        )

        const data = await response.json()

        const location = data.results?.[0]

        if (!location) {
          setError("Location not found!!!")
          return
        }

        setWeatherLocation(location)

        const { latitude, longitude } = location

        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5`
        )

        const weatherData = await weatherResponse.json()

        setWeather(weatherData)

      } catch (error) {
        setError("Something went wrong!!!")
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()

  }, [searchedCity])


  const getWeatherCondition = (code) => {
    switch (code) {
      case 0:
        return "Clear Sky"

      case 1:
      case 2:
      case 3:
        return "Cloudy"

      case 45:
      case 48:
        return "Foggy"

      case 51:
      case 53:
      case 55:
      case 56:
      case 57:
        return "Drizzle"

      case 61:
      case 63:
      case 65:
      case 66:
      case 67:
        return "Rain"

      case 71:
      case 73:
      case 75:
      case 77:
        return "Snow"

      case 80:
      case 81:
      case 82:
        return "Rain Showers"

      case 85:
      case 86:
        return "Snow Showers"

      case 95:
      case 96:
      case 99:
        return "Thunderstorm"

      default:
        return "Unknown"
    }
  }

  const getWeatherIcon = (code) => {
    switch (code) {
      case 0:
        return "☀️"

      case 1:
      case 2:
      case 3:
        return "⛅"

      case 45:
      case 48:
        return "🌫️"

      case 51:
      case 53:
      case 55:
      case 56:
      case 57:
        return "🌦️"

      case 61:
      case 63:
      case 65:
      case 66:
      case 67:
      case 80:
      case 81:
      case 82:
        return "🌧️"

      case 71:
      case 73:
      case 75:
      case 77:
      case 85:
      case 86:
        return "❄️"

      case 95:
      case 96:
      case 99:
        return "⛈️"

      default:
        return "🌤️"
    }
  }

  const convertTemperature = (temp) => {
    if (unit === "C") return Math.round(temp)

    return Math.round((temp * 9) / 5 + 32)
  }

  return (
    <>
      <div className="max-w-2xl mx-auto px-4 mt-10 pb-10">

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-slate-700 border-t-blue-500 rounded-full animate-spin"></div>

            <p className="text-slate-400 mt-4 text-sm">
              Fetching weather...
            </p>
          </div>
        )}


        {/* Error */}
        {error && (
          <div className="max-w-md mx-auto mt-10 bg-red-50 border border-red-500/40 rounded-2xl p-8 text-center shadow-xl">

            <div className="text-4xl mb-4">
              🔍
            </div>

            <h3 className="text-xl font-semibold text-red-500">
              City not found
            </h3>

            <p className="text-slate-700 mt-2">
              We couldn't find weather information for "{searchedCity}".
            </p>

            <p className="text-slate-500 text-sm mt-3">
              Try checking the spelling and search again.
            </p>

          </div>
        )}


        {/* Weather Card */}
        {!loading && !error && weather && (
          <div className='flex flex-col gap-8'>
            <div>
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 text-white shadow-2xl">

                {/* Decorative circles */}
                <div className="absolute -top-20 -right-20 w-56 h-56 bg-white/10 rounded-full blur-2xl"></div>

                <div className="absolute -bottom-24 -left-20 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl"></div>


                {/* Header */}
                <div className="relative flex items-start justify-between">

                  <div>
                    <p className="text-blue-100 text-xs font-semibold uppercase tracking-[0.2em]">
                      Current Weather
                    </p>

                    <h2 className="text-4xl font-bold mt-2 capitalize">
                      {searchedCity}, {weatherLocation.country}
                    </h2>
                  </div>

                  <div className="text-5xl">
                    {getWeatherIcon(weather.current.weather_code)}
                  </div>

                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => setUnit("C")}
                    className={`px-4 py-2 rounded-lg ${unit === "C"
                        ? "bg-white text-blue-600"
                        : "bg-white/10 text-white"
                      }`}
                  >
                    °C
                  </button>

                  <button
                    onClick={() => setUnit("F")}
                    className={`px-4 py-2 rounded-lg ${unit === "F"
                        ? "bg-white text-blue-600"
                        : "bg-white/10 text-white"
                      }`}
                  >
                    °F
                  </button>
                </div>

                {/* Main Temperature */}
                <div className="relative mt-10 flex items-center">

                  <span className="text-8xl font-bold tracking-tight">
                    {convertTemperature(weather.current.temperature_2m)}°{unit}
                  </span>

                  <div className="ml-3">
                    <span className="text-3xl font-medium">
                      °C
                    </span>

                    <p className="text-blue-100 mt-1 text-sm">
                      Temperature
                    </p>
                  </div>

                </div>


                {/* Condition */}
                <div className="relative mt-3">

                  <p className="text-2xl font-semibold">
                    {getWeatherCondition(
                      weather.current.weather_code
                    )}
                  </p>

                  <p className="text-blue-100 text-sm mt-1">
                    Feels like {convertTemperature(weather.current.apparent_temperature)}°{unit}
                  </p>

                </div>


                {/* Details */}
                <div className="relative grid grid-cols-2 gap-4 mt-10">

                  {/* Humidity */}
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5">

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">
                        💧
                      </div>

                      <div>
                        <p className="text-blue-100 text-xs">
                          Humidity
                        </p>

                        <p className="text-xl font-bold mt-1">
                          {weather.current.relative_humidity_2m}%
                        </p>
                      </div>
                    </div>

                  </div>


                  {/* Wind */}
                  <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5">

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">
                        💨
                      </div>

                      <div>
                        <p className="text-blue-100 text-xs">
                          Wind Speed
                        </p>

                        <p className="text-xl font-bold mt-1">
                          {weather.current.wind_speed_10m}
                          <span className="text-sm font-normal ml-1">
                            km/h
                          </span>
                        </p>
                      </div>
                    </div>

                  </div>

                </div>




                {/* Bottom info */}
                <div className="relative mt-6 pt-5 border-t border-white/10">

                  <p className="text-blue-100 text-xs text-center">
                    Live weather information
                  </p>

                </div>


              </div>
            </div>
            {/* ================== 5 Day Forecast ================== */}

            <div className="rounded-[30px] bg-blue-500/20 backdrop-blur-xl border border-white/10 p-8 shadow-2xl">

              <div className="flex items-center justify-between mb-8">

                <div>
                  <h2 className="text-3xl font-bold text-black">
                    5 Day Forecast
                  </h2>

                  <p className="text-slate-800 mt-1">
                    Upcoming weather prediction
                  </p>
                </div>

                <div className="text-5xl">
                  📅
                </div>

              </div>

              <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">

                {weather.daily.time.map((date, index) => (

                  <div
                    key={date}
                    className="group rounded-3xl border border-blue-500/30 bg-white/10 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl"
                  >

                    {/* Date */}

                    <p className="text-center text-sm text-slate-700">
                      {new Date(date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>

                    {/* Icon */}

                    <div className="my-5 text-center text-6xl transition-transform duration-300 group-hover:scale-110">
                      {getWeatherIcon(weather.daily.weather_code[index])}
                    </div>

                    {/* Weather */}

                    <p className="text-center font-semibold text-black">
                      {getWeatherCondition(
                        weather.daily.weather_code[index]
                      )}
                    </p>

                    {/* Temperature */}

                    <div className="mt-6 flex justify-between items-center">

                      <div>

                        <p className="text-xs text-slate-600">
                          High
                        </p>

                        <h3 className="text-2xl font-bold text-black">
                          {convertTemperature(weather.daily.temperature_2m_max[index])}°{unit}
                        </h3>

                      </div>

                      <div className="text-right">

                        <p className="text-xs text-slate-600">
                          Low
                        </p>

                        <h3 className="text-xl font-semibold text-cyan-600">
                          Low {convertTemperature(weather.daily.temperature_2m_min[index])}°{unit}
                        </h3>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>
          </div>




        )}



      </div>


    </>
  )
}

export default WeatherCard