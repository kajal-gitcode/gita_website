
import { useParams, useNavigate } from "react-router-dom";
import { go } from "../utils/nav";
import { useEffect, useState } from "react";
import { useReader } from "../context/ReaderContext";
import { getVerse } from "../api/gitaApi";
import { SCRIPT_LABELS } from "../constants/ReaderOptions";
import AudioButton from "../components/AudioButton";
import { createTrackFromVerse } from "../utils/createTrack";
import { useAudio } from "../context/AudioContext";

export default function VersePage() {
  const { chapterId, verseId } = useParams();
  const navigate = useNavigate();

  const chapterNum = parseInt(chapterId);
  const verseNum = parseInt(verseId);


  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { preferences } = useReader();
  const {
    currentTrack,
    playbackMode,
  } = useAudio();

  useEffect(() => {
    async function loadVerse() {
      try {
        const data = await getVerse(
          `${chapterId}.${verseId}`,
          preferences.selectedScript
        );

        setVerse(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadVerse();
  }, [chapterId, verseId, preferences.selectedScript]);

    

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


  console.dir(verse);
  console.log(JSON.stringify(verse.verseText));
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white p-4 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white shadow-xs rounded-2xl p-6 space-y-6">

        {/* Heading */}
        <h3 className="text-2xl sm:text-3xl font-bold text-center text-orange-700">
          Verse {chapterId}.{verse.verseNumber}
        </h3>

        {/* Chapter Names */}
        <div className="text-center">
          <h2 className="text-lg sm:text-xl bg-orange-100 inline-block px-4 py-2 rounded-lg font-bold text-gray-900">
            {name}
          </h2>
        </div>


        {/* Sanskrit Verse */}
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-center text-gray-600 text-1xl font-semibold mb-4"
            style={{ fontFamily: "Noto Serif" }}
          >
            {SCRIPT_LABELS[preferences.selectedScript]}
          </h3>
          <div
            className="text-center text-lg sm:text-3xl leading-loose font-serif space-y-1"
            style={{ fontFamily: "Noto Serif Devanagari" }}
          >
            {devLines.map((line, i) => (
              <p
                key={i}
                className={
                  line.includes("मूल श्लोकः")
                    ? "text-stone-500 font-medium text-base"
                    : "text-orange-600"
                }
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


        {/* Word meanings */}
        <p className="text-sm sm:text-base text-gray-800 text-center max-w-3xl leading-relaxed">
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

        {/* English translation */}
        {verse.translation && (
          <p className="text-base sm:text-lg text-gray-900 text-center max-w-3xl leading-relaxed">
            {verse.translation}
          </p>
        )}

        {/* Audio */}
        {/* <VersePlayer verseFile={verse.audio.mool_shloka} /> */}
        <AudioButton
          track={createTrackFromVerse(verse)}
        />
      </div>
{/* Desktop Arrows */}
<div className="hidden md:flex justify-between mt-6">
  {/* Previous */}
  <button
    onClick={goPrevious}
    disabled={!verse.navigation.previous}
    className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition"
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
    Prev
  </button>

  {/* Next */}
  <button
    onClick={goNext}
    disabled={!verse.navigation.next}
    className="flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition"
  >
    Next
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






