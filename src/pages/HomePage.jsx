import { useEffect, useState } from "react"
import NewsList from "../components/NewsList"
import Header from "../components/Header"
import Search from "../components/Search"
import { getNews } from "../api/api"
import NewsDetailPage from "./NewsDetailPage"

export default function HomePage() {
  const [page, setPage] = useState(0)
  const [city, setCity] = useState("")
  const [newsData, setNewsData] = useState(null)
  const [selectedNews, setSelectedNews] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const fetchNews = async () => {
      setIsLoading(true)
      try {
        const data = await getNews(city, page, 9);
        setNewsData(data)
      } catch (error) {
        console.error("Error fetching news:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNews()
  }, [page, city])

  const handlePageChange = (newPage) => {
    setPage(newPage)
  }

  const handleCityChange = (newCity) => {
    setCity(newCity)
    setPage(0) 
  }

  const handleNewsClick = (news) => {
    setSelectedNews(news)
  }

  const handleBackToList = () => {
    setSelectedNews(null)
  }

  if (selectedNews) {
    return <NewsDetailPage news={selectedNews} onBack={handleBackToList} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Search currentCity={city} onCityChange={handleCityChange} />

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-center text-gray-500 ml-4">Loading news...</p>
        </div>
      ) : newsData ? (
        <NewsList data={newsData} onPageChange={handlePageChange} onNewsClick={handleNewsClick} />
      ) : (
        <p className="text-center text-gray-500 mt-10">No news available</p>
      )}
    </div>
  )
}
