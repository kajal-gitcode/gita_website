import { Play, Pause} from "lucide-react";
import { useAudio } from "../context/AudioContext";

export default function AudioButton({
  track,
}) {
  const {
    currentTrack,
    isPlaying,
    playVerse,
    pause,
    resume,
  } = useAudio();


const isCurrentTrack =
  currentTrack?.verseId === track.verseId &&
  currentTrack?.chapterId === track.chapterId;

  const handleClick = () => {
    if (!isCurrentTrack) {
      playVerse(track);
      return;
    }

    if (isPlaying) {
      pause();
    } else {
      resume();
    }
  };
  return (
    <button
  onClick={handleClick}
  className="flex items-center justify-center rounded-full bg-orange-100 hover:bg-orange-200 text-orange-700 transition p-2"
>
  {isCurrentTrack && isPlaying ? (
    <Pause size={20} />
  ) : (
    <Play size={20} fill="currentColor" />
  )}
</button>
  );
}