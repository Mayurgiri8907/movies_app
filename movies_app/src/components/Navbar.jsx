import { Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "../utils/axios";
import defaultimage from "../assets/noimagefound.jpg";
import { Link } from "react-router-dom";

const Navbar = ({ setOpen }) => {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  const getsearch = async () => {
    if (!search.trim()) {
      setResults([]);
      return;
    }

    try {
      // ✅ FIX 1: correct template string
      const res = await axios.get(`/search/multi?query=${search}`);
      setResults(res.data.results);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getsearch();
    }, 400); // debounce

    return () => clearTimeout(timer);
  }, [search]);

  const clearSearch = () => {
    setSearch("");
    setResults([]);
  };

  return (
    <header className="sticky top-0 z-20 bg-white shadow">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">

        {/* Left */}
        <div className="flex items-center gap-3">
          <button onClick={() => setOpen(true)} className="md:hidden">
            <Menu />
          </button>

          <Link to="/">
            <h1 className="text-2xl font-extrabold tracking-wide">
              <span className="text-red-600">Movie</span>
              <span className="text-black">Adda</span>
            </h1>
          </Link>
        </div>

        {/* Center Search */}
        <div className="relative flex-1 max-w-xl mx-4">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full rounded-full border border-gray-300 pl-10 pr-10 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {search && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
            >
              <X size={18} />
            </button>
          )}

          {/* Results Dropdown */}
          {results.length > 0 && (
            <div className="fixed sm:absolute left-0 right-0 mt-2 w-full max-h-[60vh] sm:max-h-72 overflow-y-auto rounded-none sm:rounded-xl border bg-white shadow-lg z-50">
              {results.map((item) => {
                const imagePath =
                  item.backdrop_path || item.poster_path || item.profile_path;

                return (
                  <Link
                    // ✅ FIX 2: correct absolute path
                    to={`/details/${item.id}`}

                    // ✅ FIX 3: clear search + close dropdown
                    onClick={clearSearch}

                    key={item.id}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-gray-100"
                  >
                    <img
                      src={
                        imagePath
                          ? `https://image.tmdb.org/t/p/w200${imagePath}`
                          : defaultimage
                      }
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = defaultimage;
                      }}
                      alt={item.title || item.name || "No image"}
                      className="w-12 h-16 sm:w-10 sm:h-14 object-cover rounded-md flex-shrink-0"
                    />

                    <span className="text-base sm:text-sm font-medium text-gray-800 line-clamp-2">
                      {item.original_title || item.title || item.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center"></div>
      </div>
    </header>
  );
};

export default Navbar;
