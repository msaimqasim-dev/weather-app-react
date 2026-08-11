import React, { useState } from 'react'

const SearchBar = ({city, setCity, searchedCity, setSearchedCity}) => {
    // const [city, setCity] = useState("")

    const submitHandler = (e) => {
        e.preventDefault()

        if(!city.trim()){
            return
        }

        setSearchedCity(city.trim())

        setCity("")
    }

    return (
        <div className="max-w-2xl mx-auto pt-20 px-4">

            <h1 className="text-5xl font-bold text-center mb-4">
                Weather App
            </h1>

            <p className="text-center text-slate-400 mb-10">
                Search weather by city name
            </p>

            <form
                onSubmit={submitHandler}
                className="flex flex-col sm:flex-row gap-3"
            >

                <input
                    type="text"
                    placeholder="Enter city name..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="flex-1 bg-slate-200 border border-2 border-slate-400 rounded-lg p-4 outline-none focus:border-blue-500 placeholder:text-slate-500"
                />

                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-500 transition px-8 py-4 rounded-lg font-medium active:scale-95"
                >
                    Search
                </button>

            </form>

        </div>
    )
}

export default SearchBar