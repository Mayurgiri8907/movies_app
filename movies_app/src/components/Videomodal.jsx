import { X } from "lucide-react";

const Videomodal = ({ close }) => {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

      {/* Alert Box */}
      <div className="bg-slate-900 p-4 rounded-xl relative w-[90%] md:w-[700px]">

        {/* Close Button */}
        <button
          onClick={close}
          className="absolute top-3 right-3 text-white hover:text-red-500"
        >
          <X size={22} />
        </button>

        {/* Video */}
        <div className="aspect-video">
          <iframe
            className="w-full h-full rounded-lg"
            src="https://www.youtube.com/embed/TcMBFSGVi1c"
            title="Trailer"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>

      </div>
    </div>
  );
};

export default Videomodal;