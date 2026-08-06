import { useState, useRef } from "react";
import { useAudio } from "../context/AudioContext";
import AudioQueueOverlay from "./AudioQueueOverlay";
import { Play, Pause, X, SkipForward, SkipBack, ChevronDown } from "lucide-react";
import Slider from "@mui/material/Slider";
import AllInclusiveIcon from "@mui/icons-material/AllInclusive";
import SyncIcon from "@mui/icons-material/Sync";
import { useNavigate, useLocation } from "react-router-dom";

export default function GlobalAudioBar() {
  const [queueOpen, setQueueOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const [position, setPosition] = useState({
    x: window.innerWidth - 380,
    y: window.innerHeight - 120,
  });

  const dragOffset = useRef({
    x: 0,
    y: 0,
  });

  const startDrag = (e) => {
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };

    window.addEventListener("mousemove", drag);
    window.addEventListener("mouseup", stopDrag);
  };

  const drag = (e) => {
    setPosition({
      x: e.clientX - dragOffset.current.x,
      y: e.clientY - dragOffset.current.y,
    });
  };

  const stopDrag = () => {
    window.removeEventListener("mousemove", drag);
    window.removeEventListener("mouseup", stopDrag);
  };

  const {
    currentTrack,
    isVisible,
    isPlaying,
    pause,
    resume,
    stopTrack,
    next,
    previous,
    playbackMode,
    togglePlaybackMode,

    syncEnabled,
    toggleSync,
    currentTime,
    duration,
    seek,

    repeatPerPhrase,
    setPhraseRepeat,
  } = useAudio();

    const navigate = useNavigate();
const location = useLocation();

  if (!isVisible) return null;


  if (!expanded) {
    return (
      <div
        style={{
          left: position.x,
          top: position.y,
        }}

        className="
          fixed
          z-50

          bg-orange-50
          border
          border-orange-200

          shadow-xl

          px-4
          py-2

          flex
          items-center
          gap-5
        "
      >

        {/* Drag Handle */}
        <button
          onMouseDown={startDrag}
          className="
            cursor-grab

            flex
            gap-[3px]

            items-center
          "
        >
          {[1,2,3].map((i)=>(
            <span
              key={i}
              className="
                h-4
                w-[1px]

                rounded-full

                bg-gray-400/70
              "
            />
          ))}
        </button>


        {/* Track */}
        <div className="min-w-28">
          <div className="text-orange-700 font-medium text-sm leading-tight">
            {currentTrack?.title}
          </div>

          <div className="text-gray-500 text-xs leading-tight">
            {currentTrack?.subtitle}
          </div>
        </div>


        {/* Controls */}
        <div className="flex items-center gap-4">

          <button
            onClick={previous}
            className="
              w-auto h-auto

              flex
              items-center
              justify-center

              text-orange-700
              hover:text-orange-900

              transition focus:outline-none focus:ring-0
            "
          >
            <SkipBack
              size={21}
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
          </button>


          <button
            onClick={isPlaying ? pause : resume}
            className="
              w-auto h-auto

              flex
              items-center
              justify-center

              text-orange-700

              hover:text-orange-900
              hover:scale-110

              transition focus:outline-none focus:ring-0
            "
          >
            {isPlaying ? (
              <Pause
                size={22}
                strokeLinecap="butt"
                strokeLinejoin="miter"
              />
            ) : (
              <Play
                size={22}
                fill="currentColor"
                strokeLinecap="butt"
                strokeLinejoin="miter"
              />
            )}
          </button>


          <button
            onClick={next}
            className="
              w-auto h-auto

              flex
              items-center
              justify-center

              text-orange-700
              hover:text-orange-900

              transition focus:outline-none focus:ring-0
            "
          >
            <SkipForward
              size={21}
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
          </button>

        </div>


        {/* Close */}
        <button
          onClick={stopTrack}
          className="
            text-orange-700
            hover:text-orange-900
            transition
          "
          title="Close player"
        >
          <X size={20} />
        </button>


        {/* Expand */}
        <button
          onClick={() => setExpanded(true)}
          className="
            text-orange-700
            text-lg
            leading-none
          "
        >
          ⌃
        </button>
      </div>
    );
  }


  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <>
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
  <div className="flex items-center gap-7 flex-shrink-0">

    {/* Controls */}
    {/* previous track */}
    <button
      onClick={previous}
      className="w-10 h-10 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-700 flex items-center justify-center transition"
    >
      <SkipBack size={20} />
    </button>

    {/* pause/play */}
    <button
      onClick={isPlaying ? pause : resume}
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
      onClick={next}
      className="w-10 h-10 rounded-full bg-orange-100 hover:bg-orange-200 text-orange-700 flex items-center justify-center transition"
    >
      <SkipForward size={20} />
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
  <div className="w-[420px] flex items-center gap-3 ml-2 mr-4">

    <span className="text-sm text-gray-500 w-10 text-right">
      {formatTime(currentTime)}
    </span>

    <Slider
      value={currentTime}
      min={0}
      max={duration || 0}
      onChange={(_, value) => {
  if (Array.isArray(value)) return;
  seek(value);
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

    {/* Autoplay */}
    <button
      onClick={togglePlaybackMode}
      title="Autoplay"
      className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
        playbackMode === "continuous"
          ? "bg-orange-500 text-white"
          : "bg-orange-100 hover:bg-orange-200 text-orange-700"
      }`}
    >
      <AllInclusiveIcon fontSize="small" />
    </button>


    {/* Sync */}
    <button
      onClick={toggleSync}
      title="Sync"
      className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
        syncEnabled
          ? "bg-orange-500 text-white"
          : "bg-orange-100 hover:bg-orange-200 text-orange-700"
      }`}
    >
      <SyncIcon fontSize="small" />
    </button>


    {/* Repeat Phrase */}
    <button
      onClick={() => {
        const values = [1,2,3,4,5];

        const current =
          values.indexOf(repeatPerPhrase);

        const next =
          values[(current + 1) % values.length];

        setPhraseRepeat(next);
      }}
      title="Repeat Phrase"
      className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold transition ${
        repeatPerPhrase > 1
          ? "bg-orange-500 text-white"
          : "bg-orange-100 hover:bg-orange-200 text-orange-700"
      }`}
    >
      {repeatPerPhrase}x
    </button>


    {/* Up Next */}
    <div className="relative ml-1">

      <button
        onClick={() => setQueueOpen(true)}
        className="
          px-3
          py-1
          rounded-full
          bg-orange-100
          hover:bg-orange-200
          text-orange-700
          text-sm
          transition
        "
      >
        Up Next
      </button>

      {queueOpen && (
        <AudioQueueOverlay
          onClose={() => setQueueOpen(false)}
        />
      )}

    </div>

  </div>

  {/* Collapse */}
  <button
    onClick={() => setExpanded(false)}
    className="
      ml-auto
      flex-shrink-0
      text-gray-700
      hover:text-orange-700
      transition
    "
    title="Collapse"
  >
    <ChevronDown size={26}/>
  </button>

</div>
    </div>
    </>
  );
}
