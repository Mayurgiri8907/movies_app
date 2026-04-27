import Castcard from "./Castcard";
import { useState, useEffect } from "react";
import {
  Heart,
  Share2,
  Download,
  Star,
  PlayCircle,
  X,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { removemovie } from "../store/reducers/movies";
import { useDispatch, useSelector } from "react-redux";
import { asyncshowmovie } from "../store/actions/moviesAction";
import Videomodal from "./Videomodal";

const Singlecard = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();
  const { info } = useSelector((state) => state.moviereducer);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(asyncshowmovie(id));
    }

    return () => {
      dispatch(removemovie());
    };
  }, [id, dispatch]);

  /* ✅ Loading State */
  if (!info) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        <h2 className="text-xl animate-pulse">Loading movie...</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* 🎬 Backdrop */}
      <div
        className="h-[350px] bg-cover bg-center relative"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${info?.details?.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-black/70" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 p-2 rounded-full transition"
        >
          <X size={22} />
        </button>
      </div>

      {/* 🎥 Content */}
      <div className="relative max-w-6xl mx-auto px-4 -mt-40">
        <div className="flex flex-col md:flex-row gap-6">

          {/* Poster */}
          <img
            src={`https://image.tmdb.org/t/p/w500${info?.details?.poster_path}`}
            alt={info?.details?.title}
            className="w-56 rounded-xl shadow-lg"
          />

          {/* Info */}
          <div className="xl:mt-[200px] flex-1">
            <h1 className="text-3xl font-bold">
              {info?.details?.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-gray-300 mt-2">
              <span>{info?.details?.release_date}</span>
              <span>{info?.details?.runtime} min</span>

              <span className="flex items-center gap-1 text-yellow-400">
                <Star size={16} /> {info?.details?.vote_average}
              </span>
            </div>

            <p className="mt-4 text-gray-300 max-w-3xl">
              {info?.details?.overview}
            </p>

            {/* Buttons */}
            <div className="flex gap-3 mt-6 flex-wrap">
              <button
                className="btn-outline"
                onClick={() => setShowVideo(true)}
              >
                <PlayCircle /> Watch
              </button>

              <button className="btn-outline">
                <Heart /> Favorite
              </button>

              <button className="btn-outline">
                <Share2 /> Share
              </button>

              <button className="btn-outline">
                <Download /> Download
              </button>
            </div>
          </div>
        </div>

        {/* 🎬 Similar Movies */}

        <div className="mt-12 mb-5">
          <h2 className="text-2xl font-semibold mb-6">Similar Movies</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {info?.similar?.results?.map((movie) => (
              <div
                key={movie.id}
                className="group relative rounded-xl overflow-hidden bg-slate-900 shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-[280px] object-cover"
                />

                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition duration-300" />

                {/* Movie title */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                  <p className="text-sm font-semibold line-clamp-2">
                    {movie.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* 🎬 Video Modal */}
      {showVideo && (
        <Videomodal
          close={() => setShowVideo(false)}
          videoKey={info?.videos?.results?.[0]?.key}
        />
      )}

    </div>
  );
};

export default Singlecard;