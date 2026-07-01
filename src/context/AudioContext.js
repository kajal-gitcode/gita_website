import { useReader } from "./ReaderContext";
import { createContext, useContext,useEffect, useState } from "react";
import { API_BASE_URL } from "../api/gitaApi";
import { getVerse } from "../api/gitaApi";
import { createTrackFromVerse } from "../utils/createTrack";

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(null);

  const [playlist, setPlaylist] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(-1);

  const [isPlaying, setIsPlaying] = useState(false);

  const [isVisible, setIsVisible] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [playbackMode, setPlaybackMode] = useState("single");
  const [duration, setDuration] = useState(0);
  const [audioRef] = useState(() => new Audio());

  const { preferences } = useReader();


/****************************autoplay************************/
  const togglePlaybackMode = () => {
    setPlaybackMode((mode) => {
      const nextMode =
        mode === "single"
          ? "continuous"
          : "single";

      return nextMode;
    });
  };


  /****************************play by id************************/
  const playVerseById = async (verseId) => {
    const verse = await getVerse(
      verseId,
      preferences.selectedScript
    );

    const track = createTrackFromVerse(verse);

    await playTrack(track);
  };
  

  /****************************previous track************************/
  const previousTrack = async () => {
    const previousVerseId =
      currentTrack?.navigation?.previous;

    if (!previousVerseId) {
      return;
    }

    await playVerseById(previousVerseId);
  };

//window.previousTrack = previousTrack;

  /****************************next track************************/
  const nextTrack = async () => {
  console.log("nextTrack called");

  try {
    const nextVerseId = currentTrack?.navigation?.next;
    if (!nextVerseId) {
      setIsPlaying(false);
      return;
    }
       await playVerseById(nextVerseId);

  } catch (err) {
    console.error("nextTrack failed:", err);
  }
};

  /****************************load track ************************/
  const loadTrack = async (track) => {
    audioRef.pause();
    audioRef.currentTime = 0;

    console.log("PLAY TRACK:", track);

    setCurrentTrack(track);

    audioRef.src =
      `${API_BASE_URL}/api/audio/${track.verseId}/${preferences.selectedAudio}`;

    audioRef.load();

    try {
      await audioRef.play();

      setIsPlaying(true);
      setIsVisible(true);
    } catch (err) {
      console.error(err);
    }
  };

  /****************************play track ************************/
  const playTrack = async (track) => {
    await loadTrack(track);
  };

    /****************************play playlist************************/
  const playPlaylist = async (tracks, startIndex = 0) => {
    if (!Array.isArray(tracks) || tracks.length === 0) {
      return;
    }

    setPlaylist(tracks);
    setCurrentIndex(startIndex);

    await loadTrack(tracks[startIndex]);
  };

  /****************************reload ************************/
  const reloadCurrentTrack = async () => {
      if (!currentTrack) return;

      audioRef.pause();
      audioRef.currentTime = 0;

      audioRef.src =
        `${API_BASE_URL}/api/audio/${currentTrack.verseId}/${preferences.selectedAudio}`;

      if (isPlaying) {
        try {
          await audioRef.play();
        } catch (err) {
          console.error(err);
        }
      }
    };
  /****************************effects************************/

    useEffect(() => {
      if (!currentTrack) return;

      reloadCurrentTrack();
    }, [preferences.selectedAudio]);

    const pauseTrack = () => {
      audioRef.pause();
      setIsPlaying(false);
    };

    const resumeTrack = async () => {
      try {
        await audioRef.play();
        setIsPlaying(true);
      } catch (err) {
        console.error(err);
      }
    };

    const seekTo = (time) => {
      if (!Number.isFinite(time)) return;

      audioRef.currentTime = time;
      setCurrentTime(time);
    };

    const stopTrack = () => {
      audioRef.pause();
      audioRef.currentTime = 0;

      setCurrentTrack(null);
      setIsPlaying(false);
      setIsVisible(false);
    };

      /****************************effects************************/

    useEffect(() => {
      const handleEnded = () => {
        if (playbackMode === "continuous") {
          nextTrack();
        } else {
          setIsPlaying(false);
        }
      };

      const handleTimeUpdate = () => {
        setCurrentTime(audioRef.currentTime);
      };

      const handleLoadedMetadata = () => {
        setDuration(audioRef.duration);
      };

      audioRef.addEventListener("ended", handleEnded);

      audioRef.addEventListener(
        "timeupdate",
        handleTimeUpdate
      );

      audioRef.addEventListener(
        "loadedmetadata",
        handleLoadedMetadata
      );

      return () => {
        audioRef.removeEventListener("ended", handleEnded);
        audioRef.removeEventListener(
          "timeupdate",
          handleTimeUpdate
        );

        audioRef.removeEventListener(
          "loadedmetadata",
          handleLoadedMetadata
        );
      };
    }, [playbackMode, currentTrack, preferences.selectedScript, preferences.selectedAudio, ]);


  /****************************retun final object************************/
  return (
    <AudioContext.Provider
      value={{
        currentTrack,

        playbackMode,
        togglePlaybackMode,

        isPlaying,

        isVisible,

        playTrack,
        playPlaylist,
        nextTrack,
        previousTrack,
        pauseTrack,
        resumeTrack,
        stopTrack,
        audioRef,
        currentTime,
        duration,
        seekTo,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

  /****************************custom hook - placeholder************************/
  export function useAudio() {
    const context = useContext(AudioContext);

    if (!context) {
      throw new Error(
        "useAudio must be used within AudioProvider"
      );
    }

    return context;
  }