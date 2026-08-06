import { useReader } from "./ReaderContext";
import { createContext, useContext,useEffect, useState, useRef } from "react";
import { API_BASE_URL } from "../api/gitaApi";
import { getVerse, getChapter } from "../api/gitaApi";
import { createTrackFromVerse } from "../utils/createTrack";
import { PAUSE_TIMINGS } from "../data/pauses";

const AudioContext = createContext(null);

const QUEUE_STORAGE_KEY = "gita_audio_queue";

export function AudioProvider({ children }) {
  const [currentTrack, setCurrentTrack] = useState(() => {
    const saved = sessionStorage.getItem(QUEUE_STORAGE_KEY);

    if (!saved) return null;

    try {
      return JSON.parse(saved).currentTrack || null;
    } catch {
      return null;
    }
  });

  const [playlist, setPlaylist] = useState(() => {
    const saved = sessionStorage.getItem(QUEUE_STORAGE_KEY);

    if (!saved) return [];

    try {
      return JSON.parse(saved).playlist || [];
    } catch {
      return [];
    }
  });

  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = sessionStorage.getItem(QUEUE_STORAGE_KEY);

    if (!saved) return -1;

    try {
      return JSON.parse(saved).currentIndex ?? -1;
    } catch {
      return -1;
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);

  const [isVisible, setIsVisible] = useState(false);

  const [currentTime, setCurrentTime] = useState(0);
  const [playbackMode, setPlaybackMode] = useState("single");
  const [duration, setDuration] = useState(0);

  const [syncEnabled, setSyncEnabled] = useState(false);

  const [repeatPerPhrase, setRepeatPerPhrase] = useState(1);

  const [audioRef] = useState(() => new Audio());

  const segmentsRef = useRef([]);
  const segmentIndexRef = useRef(0);
  const repeatLeftRef = useRef(0);

  const { preferences } = useReader();

  useEffect(() => {
    sessionStorage.setItem(
      QUEUE_STORAGE_KEY,
      JSON.stringify({
        playlist,
        currentIndex,
        currentTrack,
      })
    );
  }, [playlist, currentIndex, currentTrack]);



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


  /****************************toggle sync************************/
  const toggleSync = () => {
    setSyncEnabled((enabled) => !enabled);
  };


/****************************repeat per phrase************************/
  const setPhraseRepeat = (count) => {
    setRepeatPerPhrase(Math.max(1, count));
  };


/****************************play by id************************/
  const playVerseById = async (verseId) => {
    const verse = await getVerse(
      verseId,
      preferences.selectedScript
    );

    const track = createTrackFromVerse(verse);

    await playVerse(track);
  };
  

  /****************************previous track************************/
  const previousTrack = async () => {
    const previousIndex = currentIndex - 1;

    if (previousIndex < 0) {
      return;
    }

    setCurrentIndex(previousIndex);

    await loadTrack(
      playlist[previousIndex],
      playlist,
      previousIndex
    );
  };

//window.previousTrack = previousTrack;

  /****************************next track************************/
  const nextTrack = async () => {
    const nextIndex = currentIndex + 1;

    if (nextIndex >= playlist.length) {
      setIsPlaying(false);
      return;
    }

    setCurrentIndex(nextIndex);

    await loadTrack(
      playlist[nextIndex],
      playlist,
      nextIndex
    );
  };

  /****************************initialize phrase repeat ************************/
  const initializePhraseRepeat = (track) => {
    const phraseSegments =
      PAUSE_TIMINGS[track.phraseFile] || [];

    segmentsRef.current = phraseSegments;
    segmentIndexRef.current = 0;
    repeatLeftRef.current = repeatPerPhrase - 1;
  };


  /****************************resolve audio source ************************/
  const getAudioSource = (track) => {
    if (
      preferences.selectedAudio === "mool_shloka" &&
      repeatPerPhrase > 1
    ) {
      return `${process.env.PUBLIC_URL}/audio/${track.phraseFile}`;
    }

    return (
      `${API_BASE_URL}/api/audio/${track.verseId}/${preferences.selectedAudio}`
    );
  };


  /****************************load track ************************/
  const loadTrack = async (track) => {
    audioRef.pause();
    audioRef.currentTime = 0;

    setCurrentTrack(track);

    initializePhraseRepeat(track);

    const source = getAudioSource(track);


    audioRef.src = source;

    audioRef.load();

    try {
      await audioRef.play();

      setIsPlaying(true);
      setIsVisible(true);
    } catch (err) {
      console.error(err);
    }
  };

  /****************************update playlist only ************************/
  const updatePlaylistOnly = (
    playlistState
  ) => {
    setPlaylist(playlistState);
  };

  /****************************update playback state ************************/
  const updatePlaybackState = (
    playlistState,
    index
  ) => {
    updatePlaylistOnly(
      playlistState
    );

    setCurrentIndex(index);
  };

  /****************************replace playlist ************************/
  const replacePlaylist = (
    playlistState,
    index = 0
  ) => {
    updatePlaybackState(
      playlistState,
      index
    );

  };

  /****************************insert after current ************************/
  const insertAfterCurrent = (track) => {
    if (currentIndex === -1) {
      return [track];
    }

    return [
      ...playlist.slice(0, currentIndex + 1),
      track,
      ...playlist.slice(currentIndex + 1),
    ];
  };

  /****************************append to queue ************************/
  const appendToQueue = (track) => {
    return [...playlist, track];
  };

  

  /****************************play verse ************************/
  const playVerse = async (track) => {
    const existingIndex = playlist.findIndex(
      (t) => t.verseId === track.verseId
    );

    if (existingIndex !== -1) {
      updatePlaybackState(
        playlist,
        existingIndex
      );

      await loadTrack(track);
      return;
    }

    const nextPlaylist = [
      ...playlist,
      track,
    ];

    updatePlaybackState(
      nextPlaylist,
      nextPlaylist.length - 1
    );

    await loadTrack(track);
  };

  

  /****************************add to queue ************************/
  const addToQueue = (track) => {
    const nextPlaylist = appendToQueue(track);

    updatePlaylistOnly(
      nextPlaylist
    );
  };


  /****************************clear queue ************************/
  const clearQueue = () => {
    if (!currentTrack) {
      setPlaylist([]);
      setCurrentIndex(-1);
      return;
    }

    setPlaylist([currentTrack]);
    setCurrentIndex(0);
  };

  

  /****************************play queue index************************/
  const playQueueIndex = async (index) => {
    if (
      index < 0 ||
      index >= playlist.length
    ) {
      return;
    }

    setCurrentIndex(index);

    await loadTrack(
      playlist[index]
    );
  };


  /****************************play chapter************************/
  const playChapter = async (
    chapterId,
    startVerseId
  ) => {
    const chapter = await getChapter(chapterId);

    const tracks = chapter.verses.map(createTrackFromVerse);

    const startIndex = tracks.findIndex(
      (track) => track.verseId === startVerseId
    );

    const index = Math.max(
      startIndex,
      0
    );

    setPlaybackMode("continuous");

    replacePlaylist(
      tracks,
      index
    );

    await loadTrack(
      tracks[index]
    );
  };

  /****************************reload ************************/
  const reloadCurrentTrack = async () => {
      if (!currentTrack) return;

      audioRef.pause();
      audioRef.currentTime = 0;

      initializePhraseRepeat(currentTrack);

      audioRef.src =
        getAudioSource(currentTrack);

      if (isPlaying) {
        try {
          await audioRef.play();
        } catch (err) {
          console.error(err);
        }
      }
    };
  /****************************phrase repeat controller************************/
    const handlePhraseRepeat = () => {
      if (preferences.selectedAudio !== "mool_shloka") return;

      if (repeatPerPhrase <= 1) return;

      const segments = segmentsRef.current;

      console.log("REPEAT ENGINE", {
        repeatPerPhrase,
        segments: segments.length,
        segmentIndex: segmentIndexRef.current,
        repeatLeft: repeatLeftRef.current,
        time: audioRef.currentTime,
      });

      if (!segments.length) return;

      const segment =
        segments[segmentIndexRef.current];

      if (!segment) return;

      if (audioRef.currentTime < segment.end - 0.25) {
        return;
      }

      if (repeatLeftRef.current > 0) {
        repeatLeftRef.current -= 1;
        audioRef.currentTime = segment.start;
        return;
      }

      const nextIndex =
        segmentIndexRef.current + 1;

      if (nextIndex < segments.length) {
        segmentIndexRef.current = nextIndex;
        repeatLeftRef.current = repeatPerPhrase - 1;
      }
    };


  /****************************effects************************/

    useEffect(() => {
      if (!currentTrack) return;

      reloadCurrentTrack();
    }, [
      preferences.selectedAudio,
      repeatPerPhrase,
    ]);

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
        handlePhraseRepeat();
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
    }, [
      playbackMode,
      currentTrack,
      preferences.selectedScript,
      preferences.selectedAudio,
      repeatPerPhrase,
    ]);


  /****************************retun final object************************/
  return (
    <AudioContext.Provider
      value={{
        currentTrack,
        playlist,
        currentIndex,

        playbackMode,
        togglePlaybackMode,

        syncEnabled,
        repeatPerPhrase,

        isPlaying,

        isVisible,

        // Canonical API
        playVerse,
        playChapter,
        addToQueue,
        clearQueue,
        playQueueIndex,

        pause: pauseTrack,
        resume: resumeTrack,
        next: nextTrack,
        previous: previousTrack,
        seek: seekTo,

        toggleSync,
        setPhraseRepeat,

        stopTrack,
        audioRef,
        currentTime,
        duration,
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