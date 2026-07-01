import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAudio } from "../../context/AudioContext";

export default function ReaderHeader() {
  const navigate = useNavigate();

  const { currentTrack } = useAudio();

  return (
    <header
      className="
        sticky
        top-0
        z-50
        h-[70px]
        bg-[#111111]/95
        backdrop-blur-md
        border-b
        border-[#232323]
        shadow-[0_2px_12px_rgba(0,0,0,0.35)]
        flex
        items-center
        justify-between
        px-6
      "
    >
      <button
        onClick={() => navigate(-1)}
        className="
          flex
          items-center
          gap-2
          text-neutral-400
          hover:text-white
          transition-colors
        "
      >
        <ArrowLeft size={20} />
        Exit Reader
      </button>

      <div className="text-center">
        <div className="text-sm text-neutral-500 tracking-wide uppercase">
          Bhagavad Gita
        </div>

        <div className="text-lg font-semibold text-neutral-100">
          {currentTrack
            ? `Chapter ${currentTrack.chapterId} • Verse ${currentTrack.verseNumber}`
            : "Reader"}
        </div>
      </div>

      <div className="w-24" />
    </header>
  );
}
