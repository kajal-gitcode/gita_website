import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAudio } from "../context/AudioContext";

export default function AudioNavigationSync() {
  const navigate = useNavigate();

  const {
    currentTrack,
    syncEnabled,
  } = useAudio();

  useEffect(() => {
    if (!syncEnabled) return;
    if (!currentTrack) return;

    navigate(
      `/chapter/${currentTrack.chapterId}/verse/${currentTrack.verseNumber}`
    );
  }, [
    currentTrack,
    syncEnabled,
    navigate,
  ]);

  return null;
}
