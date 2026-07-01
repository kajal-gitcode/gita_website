import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAudio } from "../context/AudioContext";
import { getVerse } from "../api/gitaApi";
import ReaderContent from "../components/reader/ReaderContent";
import ReaderHeader from "../components/reader/ReaderHeader";
import ReaderControls from "../components/reader/ReaderControls";

export default function ReaderPage() {
  const navigate = useNavigate();

  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
  } = useAudio();

  const [currentVerse, setCurrentVerse] = useState(null);

  useEffect(() => {
    if (!currentTrack?.verseId) return;

    async function loadVerse() {
      try {
        const verse = await getVerse(currentTrack.verseId);
        setCurrentVerse(verse);
      } catch (err) {
        console.error(err);
      }
    }

    loadVerse();
  }, [currentTrack]);


  return (
    <div className="
      fixed inset-0
      bg-black
      text-white
      overflow-y-auto
    ">
      <ReaderHeader />

      <main
        className="
          flex-1
          overflow-y-auto
          px-8
          py-8
        "
      >
        <div
          className="
            max-w-5xl
            mx-auto
            flex
            flex-col
            items-center
          ">
      <ReaderContent verse={currentVerse} />

        </div>
      </main>

      <ReaderControls />
    </div>
  );
}
