import { ArrowLeft, MapPin, Globe, Calendar } from "lucide-react"

export default function NewsDetailPage({ news, onBack }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  if (!news) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">News article not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <button
        onClick={onBack}
        className="fixed top-4 left-4 z-50 inline-flex items-center px-4 py-2 bg-white text-blue-600 hover:text-blue-800 font-medium transition-colors rounded-lg shadow-lg border border-gray-200 hover:shadow-xl"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to News
      </button>

      <article className="w-full px-4 sm:px-6 lg:px-8 py-8 pt-20">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="relative h-64 md:h-96">
            <img src={news.imageUrl || "/placeholder.svg"} alt={news.title} className="w-full h-full object-cover" />
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
              <div className="flex items-center">
                {news.city ? (
                  <>
                    <MapPin className="w-4 h-4 mr-1" />
                    {news.city.name}
                  </>
                ) : (
                  <>
                    <Globe className="w-4 h-4 mr-1" />
                    Global
                  </>
                )}
              </div>
              <span className="text-gray-300">•</span>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                {formatDate(news.publishedAt)}
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">{news.title}</h1>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-6 font-medium">{news.content}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
