
import { useParams, useNavigate } from "react-router-dom";
import { go } from "../utils/nav";
import { useEffect, useState, useRef } from "react";
import { useReader } from "../context/ReaderContext";
import { getVerse, getChapter } from "../api/gitaApi";
import { SCRIPT_LABELS } from "../constants/ReaderOptions";
import AudioButton from "../components/AudioButton";
import AddQueueButton from "../components/AddQueueButton";
import { createTrackFromVerse } from "../utils/createTrack";
import { useAudio } from "../context/AudioContext";

export default function VersePage() {
  const { chapterId, verseId } = useParams();
  const navigate = useNavigate();

  const chapterNum = parseInt(chapterId);
  const verseNum = parseInt(verseId);


  const [verse, setVerse] = useState(null);
  const [chapter, setChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showTranslationsDropdown, setShowTranslationsDropdown] = useState(false);
  const [selectedTranslations, setSelectedTranslations] = useState([]);
  window.__selectedTranslations = selectedTranslations;

  const [showCommentariesDropdown, setShowCommentariesDropdown] = useState(false);
  const [selectedCommentaries, setSelectedCommentaries] = useState([]);

  const translationsDropdownRef = useRef(null);
  const commentariesDropdownRef = useRef(null);


  const { preferences } = useReader();
  const {
    currentTrack,
    playbackMode,
  } = useAudio();

  useEffect(() => {
    async function loadVerse() {
      try {
        const [verseData, chapterData] =
          await Promise.all([
            getVerse(
              `${chapterId}.${verseId}`,
              preferences.selectedScript
            ),
            getChapter(chapterId),
          ]);

        setVerse(verseData);
        setChapter(chapterData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadVerse();
  }, [chapterId, verseId, preferences.selectedScript]);

    

  console.log("VERSE DATA", verse);
  window.__verse = verse;

  if (loading) {
    return <div className="p-6">Loading verse...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">Error: {error}</div>;
  }

  // Navigation
  const goPrevious = () => {
    if (!verse.navigation.previous) return;

    const [chapter, verseNumber] =
      verse.navigation.previous.split(".");

    navigate(
      go(`/chapter/${chapter}/verse/${verseNumber}`)
    );
  };

  const goNext = () => {
    if (!verse.navigation.next) return;

    const [chapter, verseNumber] =
      verse.navigation.next.split(".");

    navigate(
      go(`/chapter/${chapter}/verse/${verseNumber}`)
    );
  };

  // Format chapter & verse numbers for audio file names
  const chapterStr = String(chapterNum).padStart(2, "0");
  const verseStr = String(verseNum).padStart(2, "0");

  //  Split Devanagari and Transliteration by newline
  const devParts = verse.verseText.split("\n").filter(Boolean);
  const transParts = verse.romanText.split("\n").filter(Boolean);

  // Make sure both arrays have same length
  const maxLines = Math.max(devParts.length, transParts.length);
  const devLines = Array.from({ length: maxLines }, (_, i) => devParts[i] || "");
  const transLines = Array.from({ length: maxLines }, (_, i) => transParts[i] || "");



  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white pt-2 px-4 pb-4 flex flex-col items-center">
      {chapter && (
  <div
    className="
      w-full
      px-8
      pt-4
      mb-1

      text-left
      text-[14px] tracking-[0.02em]
      leading-none

      text-stone-500
    "
    style={{
      fontFamily: '"Inter", system-ui, sans-serif',
    }}
  >
    
    <span className="mx-2 text-stone-400">
      ⟨
    </span>

    <button
      onClick={() =>
        navigate(
          go(`/chapter/${chapter.chapterNumber}`)
        )
      }

      
      className="
        text-stone-600
        hover:text-orange-700
        hover:underline
        transition
      "
    >
      
      {chapter.name}
    </button>


  </div>
)}

      <div className="max-w-4xl w-full px-8 -mt-3 pt-2 pb-6">

        {/* Hero Navigation */}
        <div className="grid grid-cols-3 items-center max-w-3xl mx-auto -mt-[8px] mb-0">

          {/* Previous */}
          <div className="flex justify-end">
            {verse.navigation.previous && (
              <button
                onClick={goPrevious}
                className="text-[#8a847d] hover:text-orange-700 transition italic"
                style={{
                  
                  fontFamily: '"Spectral", sans-serif'
                }}
              >
                <span className="text-m font-medium"> ← Verse {verse.navigation.previous}</span>
              </button>
            )}
          </div>

          {/* Current */}
          <div className="flex justify-center">
            <h2
              className="text-3xl font-normal text-orange-700 mt-[6px]"
              style={{ fontFamily: '"Garamond", serif' }}
            >
              Verse {chapterId}.{verse.verseNumber}
            </h2>
          </div>

          {/* Next */}
          <div className="flex justify-start">
            {verse.navigation.next && (
              <button
                onClick={goNext}
                className="text-[#8a847d] hover:text-orange-700 transition italic"
                style={{
                  
                  fontFamily: '"Spectral", sans-serif'
                }}
              >
                <span className="text-m font-medium">
                  Verse {verse.navigation.next} →
                </span>
              </button>
            )}
          </div>

        </div>

        {/* Sanskrit Verse */}

        <div className="mt-[64px] pb-8">
          <div
            className="text-center text-lg sm:text-3xl leading-relaxed font-serif space-y-1"
            style={{ fontFamily: '"EB Garamond", serif' }}
          >
            {devLines.map((line, i) => (
              <p
                key={i}
                className="text-orange-600"
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Transliteration */}
        <div className="text-base sm:text-lg text-gray-800 text-center leading-relaxed">
          {transLines.map((line, i) => (
            <p key={i}>
              {line}{" "}
              {/* {i === transLines.length - 1 && (
                <span className="font-normal">
                  ॥{chapterId}.{verse.verseNumber}॥
                </span>
              )} */}
            </p>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-6 mb-[32px]">
          <AudioButton
            track={createTrackFromVerse(verse)}
          />

          <AddQueueButton
            track={createTrackFromVerse(verse)}
          />
        </div>

        {/* Word meanings */}
        <p className="text-sm sm:text-base text-gray-800 text-center max-w-3xl mx-auto leading-relaxed">
          {verse.wordMeanings?.map((item, i) => (
            <span key={i}>
              <span className="text-orange-500 font-semibold">
                {item.word}
              </span>
              {" — "}
              {item.meaning}
              {i < verse.wordMeanings.length - 1 ? "; " : ""}
            </span>
          ))}
        </p>

        <div className="mt-10 border-t border-stone-300 pt-8">
          <div className="grid grid-cols-2 gap-8">

            <div ref={translationsDropdownRef} className="relative flex justify-center">
              <button
                onClick={() => {
                  setShowCommentariesDropdown(false);
                  setShowTranslationsDropdown(prev => !prev);
                }}
                className="uppercase tracking-[0.18em] text-sm text-stone-700 hover:text-orange-700 transition flex items-center gap-2"
                style={{ fontFamily: '"EB Garamond", serif' }}
              >
                <span>Translations</span>
                <span
                  className={`text-xs transition-transform duration-200 ${
                    showTranslationsDropdown ? "rotate-180" : ""
                  }`}
                >
                  ▾
                </span>
              </button>

              {showTranslationsDropdown && (
                <div
                  className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-96 max-h-96 overflow-y-auto  border border-stone-300 bg-stone-100 shadow-2xl z-20"
                >
                  <div className="h-1 bg-slate-500 " />

                  <div className="p-5">

                    <div
                      className="text-xs uppercase tracking-[0.22em] text-stone-600 mb-2 text-center"
                      style={{
                        fontFamily: '"EB Garamond", serif'
                      }}
                    >
                      Available Translations
                    </div>

                    <div className="flex justify-between text-xs mb-4">
                      <button
                        onClick={() =>
                          setSelectedTranslations(
                            Object.keys({
                          ...verse.translations.english,
                          ...verse.translations.hindi.hindi,
                        })
                          )
                        }
                        className="text-orange-700 hover:underline"
                        style={{ fontFamily: '"EB Garamond", serif' }}
                      >
                        Select All
                      </button>

                      <button
                        onClick={() => setSelectedTranslations([])}
                        className="text-orange-700 hover:underline"
                        style={{ fontFamily: '"EB Garamond", serif' }}
                      >
                        Clear All
                      </button>
                    </div>

                    {Object.keys({
                          ...verse.translations.english,
                          ...verse.translations.hindi.hindi,
                        }).map((name) => (
                      <label
                        key={name}
                        className="flex items-center gap-3 px-3 py-2 hover:bg-stone-200 transition cursor-pointer"
                        style={{
                          fontFamily: '"EB Garamond", serif'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedTranslations.includes(name)}
                          onChange={() =>
                            setSelectedTranslations((prev) =>
                              prev.includes(name)
                                ? prev.filter((item) => item !== name)
                                : [...prev, name]
                            )
                          }
                          className="h-4 w-4 accent-orange-600"
                        />

                        <span className="text-slate-700">
                          {name.replaceAll("_", " ")}
                        </span>
                      </label>
                    ))}

                  </div>
                </div>
              )}
            </div>

            <div ref={commentariesDropdownRef} className="relative flex justify-center">
              <button
                onClick={() => {
                  setShowTranslationsDropdown(false);
                  setShowCommentariesDropdown(prev => !prev);
                }}
                className="uppercase tracking-[0.18em] text-sm text-stone-700 hover:text-orange-700 transition flex items-center gap-2"
                style={{ fontFamily: '"EB Garamond", serif' }}
              >
                <span>Commentaries</span>
                <span
                  className={`text-xs transition-transform duration-200 ${
                    showCommentariesDropdown ? "rotate-180" : ""
                  }`}
                >
                  ▾
                </span>
              </button>

              {showCommentariesDropdown && (
                <div
                  className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-96 max-h-96 overflow-y-auto  border border-stone-300 bg-stone-100 shadow-2xl z-20"
                >
                  <div className="h-1 bg-slate-500 " />

                  <div className="p-5">

                    <div
                      className="text-xs uppercase tracking-[0.22em] text-stone-600 mb-2 text-center"
                      style={{
                        fontFamily: '"EB Garamond", serif'
                      }}
                    >
                      Available Commentaries
                    </div>

                    <div className="flex justify-between text-xs mb-4">
                      <button
                        onClick={() =>
                          setSelectedCommentaries(
                            Object.keys({
                          ...verse.commentaries.english,
                          ...verse.commentaries.hindi,
                          ...verse.commentaries.sanskrit,
                        })
                          )
                        }
                        className="text-orange-700 hover:underline"
                        style={{ fontFamily: '"EB Garamond", serif' }}
                      >
                        Select All
                      </button>

                      <button
                        onClick={() => setSelectedCommentaries([])}
                        className="text-orange-700 hover:underline"
                        style={{ fontFamily: '"EB Garamond", serif' }}
                      >
                        Clear All
                      </button>
                    </div>

                    {Object.keys({
                          ...verse.commentaries.english,
                          ...verse.commentaries.hindi,
                          ...verse.commentaries.sanskrit,
                        }).map((name) => (
                      <label
                        key={name}
                        className="flex items-center gap-3 px-3 py-2 hover:bg-stone-200 transition cursor-pointer"
                        style={{
                          fontFamily: '"EB Garamond", serif'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedCommentaries.includes(name)}
                          onChange={() =>
                            setSelectedCommentaries((prev) =>
                              prev.includes(name)
                                ? prev.filter((item) => item !== name)
                                : [...prev, name]
                            )
                          }
                          className="h-4 w-4 accent-orange-600"
                        />

                        <span className="text-slate-700">
                          {name.replaceAll("_", " ")}
                        </span>
                      </label>
                    ))}

                  </div>
                </div>
              )}
            </div>

          </div>
        </div>


      </div>

      <div className="max-w-7xl w-full px-8 mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          <div>
        {/* Selected Translations */}
        {selectedTranslations.map((name) => (
          <div
            key={name}
            className="max-w-2xl w-full mx-auto mt-10 border-t border-stone-400 pt-8"
          >
            <h3
              className="text-center text-lg text-orange-700 mb-5"
              style={{ fontFamily: '"EB Garamond", serif' }}
            >
              {name.replaceAll("_", " ")}
            </h3>

            <p
              className="text-lg text-stone-800 leading-8 whitespace-pre-line"
              style={{ fontFamily: '"EB Garamond", serif' }}
            >
              {
                verse.translations.english[name] ??
                verse.translations.hindi?.hindi?.[name]
              }
            </p>
          </div>
        ))}

          </div>

          <div>

        {/* Selected Commentaries */}
        {selectedCommentaries.map((name) => (
          <div
            key={name}
            className="max-w-2xl w-full mx-auto mt-10 border-t border-stone-400 pt-8"
          >
            <h3
              className="text-center text-lg text-orange-700 mb-5"
              style={{ fontFamily: '"EB Garamond", serif' }}
            >
              {name.replaceAll("_", " ")}
            </h3>

            <p
              className="text-lg text-stone-800 leading-8 whitespace-pre-line"
              style={{ fontFamily: '"EB Garamond", serif' }}
            >
              {
                verse.commentaries.english[name] ??
                verse.commentaries.hindi[name] ??
                verse.commentaries.sanskrit[name]
              }
            </p>
          </div>
        ))}

          </div>

        </div>

      </div>

        {/* Audio */}
        {/* <VersePlayer verseFile={verse.audio.mool_shloka} /> */}

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-4 flex justify-center space-x-6 md:hidden">
        <button
          onClick={goPrevious}
          disabled={!verse.navigation.previous}
          className="rounded-full p-3 bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition"
          >
     {/* Left Arrow SVG */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 6L9 12L15 18" />
    </svg>
    </button>
        <button
          onClick={goNext}
          disabled={!verse.navigation.next}
          className="rounded-full p-3 bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition"
       >
    {/* Right Arrow SVG */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 6L15 12L9 18" />
    </svg>
  </button>
      </div>
    </div>
  );
}






