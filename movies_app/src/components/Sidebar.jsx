import {
  X,
  TrendingUp,
  PartyPopper,
  Clapperboard,
  Monitor,
  Popcorn,
  Settings,
  Home,
} from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = ({ open, setOpen }) => {
  return (
    <>
      {/* Overlay (Mobile Only) */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}

      <aside
        className={`fixed z-40 h-full w-64 bg-slate-900 text-white
        transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <h1 className="text-xl font-bold">MovieAdda</h1>
          <button onClick={() => setOpen(false)} className="md:hidden">
            <X />
          </button>
        </div>

        {/* Menu */}
        <nav className="z-50 mt-6 space-y-2 px-4">
          <SidebarLink to="/" icon={<Home size={20} />} label="Home" setOpen={setOpen} />
          <SidebarLink to="/trending" icon={<TrendingUp size={20} />} label="Trending" setOpen={setOpen} />
          <SidebarLink to="/popular" icon={<PartyPopper size={20} />} label="Popular" setOpen={setOpen} />
          <SidebarLink to="/movies" icon={<Clapperboard size={20} />} label="Movies" setOpen={setOpen} />
          <SidebarLink to="/tvserial" icon={<Monitor size={20} />} label="TV Serial" setOpen={setOpen} />
          <SidebarLink to="/toprated" icon={<Popcorn size={20} />} label="Top Rated" setOpen={setOpen} />
          <SidebarLink to="/setting" icon={<Settings size={20} />} label="Setting" setOpen={setOpen} />
        </nav>
      </aside>
    </>
  );
};

const SidebarLink = ({ to, icon, label, setOpen }) => (
  <Link to={to} onClick={() => setOpen(false)}>
    <div
      className="flex items-center gap-3 px-4 py-2 rounded-lg
      text-gray-300 hover:bg-slate-800 hover:text-white
      cursor-pointer transition"
    >
      {icon}
      <span>{label}</span>
    </div>
  </Link>
);

export default Sidebar;
