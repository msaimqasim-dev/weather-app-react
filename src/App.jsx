import React from 'react'
import { useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'

const App = () => {

  const [city, setCity] = useState("")

  const [searchedCity, setSearchedCity] = useState("")

  return (
    <div>
      <SearchBar 
      city={city}
      setCity={setCity}
      searchedCity={searchedCity}
      setSearchedCity={setSearchedCity}/>
      <WeatherCard searchedCity={searchedCity}/>
    </div>
  )
}

export default App