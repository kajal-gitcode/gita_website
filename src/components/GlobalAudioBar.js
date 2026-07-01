import { useAudio } from "../context/AudioContext";
import { Play, Pause, X, SkipForward, SkipBack, } from "lucide-react";
import Slider from "@mui/material/Slider";
import { useNavigate, useLocation } from "react-router-dom";

export default function GlobalAudioBar() {
  const {
    currentTrack,
    isVisible,
    isPlaying,
    pauseTrack,
    resumeTrack,
    stopTrack,
    nextTrack,
    previousTrack,
    playbackMode,
    togglePlaybackMode,
    currentTime,
    duration,
    seekTo,
  } = useAudio();

    const navigate = useNavigate();
const location = useLocation();

  if (!isVisible) return null;


  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  console.log({
  currentTime,
  duration,
});

  return (
    <div
      className="
        fixed
        bottom-0
        left-0
        right-0
        bg-orange-50
        border-t
        border-orange-200
        shadow-lg
        z-50
        px-6
        py-1
      "
    >

      <div className="w-full flex items-center">

  {/* Left Section */}
  <div className="flex items-center gap-5 flex-shrink-0">

    {/* Controls */}
    {/* previous track */}
    <button
      onClick={previousTrack}
      className="w-10 h-10 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-700 flex items-center justify-center transition"
    >
      <SkipBack size={20} />
    </button>

    {/* pause/play */}
    <button
      onClick={isPlaying ? pauseTrack : resumeTrack}
      className="w-10 h-10 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-700 flex items-center justify-center transition"
    >
      {isPlaying ? (
        <Pause size={20} />
      ) : (
        <Play size={20} fill="currentColor" />
      )}
    </button>

    {/* next track */}
    <button
      onClick={nextTrack}
      className="w-10 h-10 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-700 flex items-center justify-center transition"
    >
      <SkipForward size={20} />
    </button>

    {/* autoplay */}
    <button
      onClick={togglePlaybackMode}
      className="px-3 py-1 rounded-full border border-orange-300 text-sm hover:bg-orange-100 transition"
    >
      {playbackMode === "single" ? "Autoplay: OFF" : "Autoplay: ON"}
    </button>

    <button
      onClick={() => navigate("/reader")}
      className="px-3 py-1 rounded-full border border-orange-300 text-sm hover:bg-orange-100 transition"
    >
      Reader
    </button>

    {/* Track Info */}
    <div className="w-44">
      <button
        onClick={() => {
          if (!currentTrack) return;

          const path = `/chapter/${currentTrack.chapterId}/verse/${currentTrack.verseNumber}`;

          if (location.pathname !== path) {
            navigate(path);
          }
        }}
        className="font-medium text-orange-700 hover:text-orange-800 hover:underline"
      >
        {currentTrack?.title || "Now Playing"}
      </button>

      <button
        onClick={() => {
          if (!currentTrack) return;

          const path = `/chapter/${currentTrack.chapterId}`;

          if (location.pathname !== path) {
            navigate(path);
          }
        }}
        className="block text-sm text-gray-500 hover:text-orange-600 hover:underline transition"
      >
        {currentTrack?.subtitle || ""}
      </button>
    </div>

  </div>

  {/* Progress */}
  <div className="w-[1000px] flex items-center gap-3 mx-8">

    <span className="text-sm text-gray-500 w-10 text-right">
      {formatTime(currentTime)}
    </span>

    <Slider
      value={currentTime}
      min={0}
      max={duration || 0}
      onChange={(_, value) => {
  if (Array.isArray(value)) return;
  seekTo(value);
}}
      className="flex-1"
      sx={{
        color: "#fb923c",
        height: 2.5,

        "& .MuiSlider-track": {
          border: "none",
          transition: "background-color 0.2s ease",
        },

        "&:hover .MuiSlider-track": {
          backgroundColor: "#ea580c", // darker orange
        },

        "& .MuiSlider-rail": {
          opacity: 1,
          backgroundColor: "#fed7aa",
        },


        "& .MuiSlider-thumb": {
  width: 13,
  height: 13,
  opacity: 0,
  transition: "opacity 0.2s ease",

  "&:hover, &.Mui-focusVisible": {
    boxShadow: "none",
  },
},

"&:hover .MuiSlider-thumb": {
  opacity: 1,
},
      }}
    />

    <span className="text-sm text-gray-500 w-10">
      {formatTime(duration)}
    </span>

  </div>

  {/* Close */}
  <button
    onClick={stopTrack}
    className="ml-auto flex-shrink-0 text-gray-800 hover:text-red-500 transition"
  >
    <X size={25} />
  </button>

</div>
    </div>
  );
}
