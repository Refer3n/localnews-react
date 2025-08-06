import { MapPin, ChevronRight, Globe } from "lucide-react";

export default function NewsCard({ news, onReadMore }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <article className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={news.imageUrl || "/placeholder.svg"}
          alt={news.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center text-sm text-gray-500">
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
          <time className="text-sm text-gray-500">
            {formatDate(news.publishedAt)}
          </time>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {news.title}
        </h2>

        <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
          {news.content}
        </p>

        <button
          onClick={() => onReadMore && onReadMore(news)}
          className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center gap-1 transition-colors"
        >
          Read more
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
