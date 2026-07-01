import { useEffect, useRef } from "react";
import { useNavigate, useLocation, useNavigationType } from "react-router-dom";

import { useAudio } from "../context/AudioContext";

export default function AudioNavigationSync() {
  const navigate = useNavigate();
  const location = useLocation();
  const navigationType = useNavigationType();

  const {
    currentTrack,
  } = useAudio();

  const previousTrackRef = useRef(null);

  useEffect(() => {
    if (!currentTrack) return;

    // Only synchronize on Verse pages
    if (!location.pathname.includes("/verse/")) {
        previousTrackRef.current = currentTrack;
        return;
    }

    // First track ever played
    if (!previousTrackRef.current) {
        previousTrackRef.current = currentTrack;
        return;
    }
    const currentPageVerseId =
    location.pathname.split("/").slice(-2).join(".");

    const previousTrackVerseId =
    previousTrackRef.current.verseId;

    if (currentPageVerseId !== previousTrackVerseId) {
        previousTrackRef.current = currentTrack;
        return;
    }

    }, [currentTrack, location.pathname]);
  

  return null;
}