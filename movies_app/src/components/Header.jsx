import { useEffect, useState } from "react";
import Card from "./Card";
import axios from "../utils/axios";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Header = () => {
  const [current, setCurrent] = useState(0);
  const [slider, setSlider] = useState([]);

  const getSlider = async () => {
    try {
      const res = await axios.get("/trending/all/day?language=en-US");
      setSlider(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSlider();
  }, []);

  // 🔹 AUTOPLAY
  useEffect(() => {
    if (!slider.length) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slider.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [slider]);

  // 🔹 CONTROLS
  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slider.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slider.length);
  };

  return (
    <>
      {/* HERO SLIDER */}
      <div className="rounded relative w-full h-[250px] sm:h-[380px] md:h-[500px] overflow-hidden">

        {slider.map((slide, index) => (
          <div
            key={slide.id}
            className={` absolute inset-0 transition-opacity duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Background */}
            <img
              src={`https://image.tmdb.org/t/p/original${slide.backdrop_path}`}
              alt={slide.title || slide.name}
              className="w-full h-full object-cover object-center"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            {/* Content */}
            <div className="lg:ml-20 absolute inset-0 flex items-end sm:items-center justify-center sm:justify-start px-4 sm:px-10 pb-8 sm:pb-0">
              <div className="text-white max-w-full sm:max-w-xl text-center sm:text-left">

                <h1 className="text-lg sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3">
                  {slide.title || slide.name}
                </h1>

                <p className="text-xs sm:text-base mb-3 sm:mb-5 line-clamp-2 sm:line-clamp-3">
                  {slide.overview}
                </p>

                <button className="px-4 py-1.5 sm:px-6 sm:py-2 bg-blue-600 hover:bg-blue-700 rounded-full text-sm sm:text-base">
                  Watch Trailer
                </button>

              </div>
            </div>
          </div>
        ))}

        {/* 🔹 BUTTONS */}
        {slider.length > 0 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-1.5 sm:p-2 rounded-full"
            >
              <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 text-white p-1.5 sm:p-2 rounded-full"
            >
              <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
            </button>
          </>
        )}

        {/* 🔹 DOTS */}
        <div className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
          {slider.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition ${
                index === current ? "bg-white scale-110" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>

      {/* MOVIE GRID */}
      <div className="p-4 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
          Daily Trending Movies
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {slider.slice(0, 10).map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Header;