import { useState } from "react";
import { Menu, X, Car, Bike, User, LogOut } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* 🔥 LOGO */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img
            src="/ridebazaarlogo.png"
            alt="RideBazaar Logo"
            className="h-10 md:h-12 object-contain"
          />
          <h1 className="text-white text-lg md:text-xl font-semibold tracking-wide">
            RideBazaar
          </h1>
        </div>

        {/* 🔹 MENU */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium">

          <li className="hover:text-orange-400 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-orange-400 cursor-pointer transition">
            About
          </li>

          <li className="hover:text-orange-400 cursor-pointer transition">
            Rate
          </li>

          <li className="flex items-center gap-1 hover:text-orange-400 cursor-pointer">
            <Car size={18} /> Car
          </li>

          <li className="flex items-center gap-1 hover:text-orange-400 cursor-pointer">
            <Bike size={18} /> Bike
          </li>
        </ul>

        {/* 🔹 PROFILE */}
        <div className="hidden md:flex items-center gap-4 relative">

          <div
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-9 h-9 bg-gray-800 text-white flex items-center justify-center rounded-full cursor-pointer hover:bg-gray-700"
          >
            <User size={18} />
          </div>

          {/* DROPDOWN */}
          {profileOpen && (
            <div className="absolute right-0 top-12 w-44 bg-white text-gray-800 rounded-xl shadow-lg py-2">

              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Profile
              </p>

              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                My Bookings
              </p>

              <hr />

              <p className="px-4 py-2 hover:bg-red-100 text-red-500 cursor-pointer flex items-center gap-2">
                <LogOut size={16} /> Logout
              </p>
            </div>
          )}
        </div>

        {/* 🔹 MOBILE MENU BUTTON */}
        <div className="md:hidden text-white">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* 🔹 MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 px-5 py-4 space-y-4 text-gray-300">

          <p className="hover:text-orange-400 cursor-pointer">Home</p>
          <p className="hover:text-orange-400 cursor-pointer">About</p>
          <p className="hover:text-orange-400 cursor-pointer">Rate</p>

          <div className="flex items-center gap-2 hover:text-orange-400">
            <Car size={18} /> Car
          </div>

          <div className="flex items-center gap-2 hover:text-orange-400">
            <Bike size={18} /> Bike
          </div>

          <hr className="border-gray-700" />

          <p className="cursor-pointer">Profile</p>
          <p className="cursor-pointer">My Bookings</p>
          <p className="text-red-500 cursor-pointer">Logout</p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;