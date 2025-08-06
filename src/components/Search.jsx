"use client"

import { useState } from "react"
import { SearchIcon, MapPin, X } from "lucide-react"

export default function Search({ currentCity, onCityChange }) {
  const [searchValue, setSearchValue] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchValue.trim()) {
      onCityChange(searchValue.trim())
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit(e)
    }
  }

  const handleClear = () => {
    setSearchValue("")
    onCityChange("") 
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Discover News From Any City</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Search for local news and updates from cities around the world. Stay informed about what's happening in your
            area or explore global stories.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <MapPin className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter city name (e.g., New York, Los Angeles, Boston...)"
              className="block w-full pl-12 pr-44 py-4 text-lg border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
              {searchValue && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center justify-center w-8 h-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                type="submit"
                disabled={!searchValue.trim()}
                className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <SearchIcon className="w-4 h-4 mr-2" />
                Search
              </button>
            </div>
          </div>
        </form>

        {currentCity && currentCity !== "Global" && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Currently showing news for:
              <span className="font-semibold text-blue-600 ml-1">{currentCity}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
