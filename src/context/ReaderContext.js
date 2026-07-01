import { createContext, useContext, useEffect, useState } from "react";

const ReaderContext = createContext(null);

const DEFAULT_PREFERENCES = {
  selectedScript: "devanagari",

  selectedAudio: "mool_shloka",

  selectedEnglishTranslations: [],
  selectedHindiTranslations: [],

  selectedEnglishCommentaries: [],
  selectedHindiCommentaries: [],
  selectedSanskritCommentaries: [],
};

export function ReaderProvider({ children }) {
  const [preferences, setPreferences] = useState(() => {
    const saved = localStorage.getItem("readerPreferences");

    if (!saved) {
      return DEFAULT_PREFERENCES;
    }

    try {
      return JSON.parse(saved);
    } catch {
      return DEFAULT_PREFERENCES;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "readerPreferences",
      JSON.stringify(preferences)
    );
  }, [preferences]);

  return (
    <ReaderContext.Provider
      value={{
        preferences,
        setPreferences,
      }}
    >
      {children}
    </ReaderContext.Provider>
  );
}

export function useReader() {
  const context = useContext(ReaderContext);

  if (!context) {
    throw new Error(
      "useReader must be used within ReaderProvider"
    );
  }

  return context;
}