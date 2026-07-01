import Slider from "@mui/material/Slider";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

import { useAudio } from "../../context/AudioContext";

export default function ReaderControls() {
  const {
    isPlaying,
    pauseTrack,
    resumeTrack,
    previousTrack,
    nextTrack,
    currentTime,
    duration,
    seekTo,
  } = useAudio();

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <footer
      className="
        sticky
        bottom-0
        z-50
        bg-[#111111]/95
        backdrop-blur-md
        border-t
        border-[#232323]
        px-8
        py-4
      "
    >
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-center gap-6 mb-4">

          <button onClick={previousTrack}>
            <SkipBack size={22} />
          </button>

          <button
            onClick={isPlaying ? pauseTrack : resumeTrack}
          >
            {isPlaying
              ? <Pause size={22} />
              : <Play size={22} />}
          </button>

          <button onClick={nextTrack}>
            <SkipForward size={22} />
          </button>

        </div>

        <div className="flex items-center gap-4">

          <span className="text-sm text-neutral-400 w-10">
            {formatTime(currentTime)}
          </span>

          <Slider
            value={currentTime}
            min={0}
            max={duration || 0}
            onChange={(_, value) => {
              if (!Array.isArray(value)) seekTo(value);
            }}
          />

          <span className="text-sm text-neutral-400 w-10">
            {formatTime(duration)}
          </span>

        </div>

      </div>
    </footer>
  );
}
