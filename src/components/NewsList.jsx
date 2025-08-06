import { Newspaper } from "lucide-react"
import NewsCard from "./NewsCard"
import Pagination from "./Pagination"

export default function NewsList({ data, onPageChange, onNewsClick }) {

  const handlePageChange = (page) => {
    if (onPageChange) {
      onPageChange(page)
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (data.empty) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
          <Newspaper className="w-full h-full" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No news available</h3>
        <p className="text-gray-500">Check back later for the latest updates.</p>
      </div>
    )
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Latest News</h1>
            <p className="text-gray-600">
              Showing {data.content.length} of {data.totalElements} articles
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {data.content.map((news) => (
          <NewsCard key={news.id} news={news} onReadMore={onNewsClick} />
        ))}
      </div>

      {data.totalPages > 1 && (
        <Pagination
          currentPage={data.page + 1}
          totalPages={data.totalPages}
          onPageChange={(page) => handlePageChange(page - 1)}
          isFirst={data.page === 0}
          isLast={data.page === data.totalPages}
        />
      )}
    </div>
  )
}
