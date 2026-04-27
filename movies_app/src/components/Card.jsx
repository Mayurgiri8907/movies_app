import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Card = ({ trending, popular, toprated, tvserial, movie, loading }) => {
  const IMAGE_URL = "https://image.tmdb.org/t/p/w500";
  const [imgLoaded, setImgLoaded] = useState(false);

  // normalize data
  const data = movie || tvserial || toprated || popular || trending;

  useEffect(() => {
    setImgLoaded(false);
  }, [data]);

  // 🔹 Loading skeleton
  if (loading) {
    return (
      <div className="bg-white rounded-xl overflow-hidden shadow animate-pulse">
        <div className="w-full aspect-[2/3] bg-gray-300" />
        <div className="p-3 space-y-2">
          <div className="h-4 bg-gray-300 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
    );
  }

  // ❗ SAFETY CHECK
  if (!data) return null;

  // safe image
  const imagePath =
    data.poster_path || data.backdrop_path
      ? IMAGE_URL + (data.poster_path || data.backdrop_path)
      : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <Link
      to={`/details/${data.id}`}
      className="group bg-white rounded-xl overflow-hidden shadow
      hover:shadow-xl transition-all duration-300"
    >
      {/* Poster */}
      <div className="relative">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gray-300 animate-pulse" />
        )}

        <img
          src={imagePath}
          alt={data.title || data.name}
          onLoad={() => setImgLoaded(true)}
          className={`w-full aspect-[2/3] object-cover transition
            ${imgLoaded ? "opacity-100" : "opacity-0"}
            group-hover:scale-105 duration-300`}
        />

        {data.vote_average && (
          <span className="absolute top-2 right-2
            bg-black/80 text-white text-xs px-2 py-1 rounded">
            ⭐ {data.vote_average.toFixed(1)}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="text-sm sm:text-base font-semibold line-clamp-1">
          {data.title || data.name}
        </h3>

        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          {data.release_date || data.first_air_date}
        </p>
      </div>
    </Link>
  );
};

export default Card;
