import { go } from "../utils/nav";
import { useParams, useNavigate } from "react-router-dom";
//import data from "../data/verse.json";
//import chapters from "../data/chapter.json";
//import VersePlayer from "../components/VersePlayer";
import AudioButton from "../components/AudioButton";
import AddQueueButton from "../components/AddQueueButton";
import { useEffect, useState } from "react";
import { getChapter, getChapters } from "../api/gitaApi";
import AllInclusiveIcon from "@mui/icons-material/AllInclusive";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

import { useAudio } from "../context/AudioContext";
import { createTrackFromVerse } from "../utils/createTrack";




// --- Reusable Verse Card Component ---
function VerseCard({
  verse,
  chapterId,
  getAudioPath,
}) {
  const navigate = useNavigate(); 
  const handleCardClick = () => {
    navigate(
      go(`/chapter/${chapterId}/verse/${verse.verseNumber}`)
    );
  };

  const track = createTrackFromVerse(verse);

  return (
    <div
      key={verse.verseId}
      className={`relative bg-orange-50 border border-orange-100 shadow-md rounded-2xl p-4 sm:p-5 hover:shadow-lg hover:border-orange-300 transition cursor-pointer
      `}
      onClick={handleCardClick}
    >
      <h3 className="flex items-center gap-2 mb-2">
  <span className="text-sm uppercase tracking-[0.2em] text-orange-600">
    Verse
  </span>

  <span className="font-bold text-m text-orange-600 leading-none">
    {verse.verseNumber}
  </span>
</h3>
{/* 
      <h2 className="text-base sm:text-lg mb-1 text-gray-900">
        {verse.sanskrit_name}
      </h2> */}

      <p className="text-gray-900 font-serif text-l sm:text-base mb-1">
        {verse.verseText}
      </p>

      <p className="text-gray-800 italic text-l sm:text-sm mb-1 max-w-[50rem]">
        {verse.romanText}
      </p>

      <div 
        onClick={(e) => e.stopPropagation()} 
        className="absolute bottom-4 right-4 flex gap-2"
      >
        
        <AudioButton
          track={track}
        />

        <AddQueueButton
          track={track}
        />

      </div>
    </div>
  );
}

// --- Main Page Component ---
export default function ChapterPage() {
  const { chapterId } = useParams();
  const navigate = useNavigate();

  const { playChapter } = useAudio();

  const [chapterData, setChapterData] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadChapter() {
      try {
        const [chapter, chapterList] = await Promise.all([
          getChapter(chapterId),
          getChapters(),
        ]);

        console.log("Chapter API data:", chapter);
        console.log("First verse:", chapter.verses[0]);
        console.log("First verse navigation:", chapter.verses[0]?.navigation);

        setChapterData(chapter);
        setChapters(chapterList);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadChapter();
  }, [chapterId]);

  // const verses = data.filter((v) => v.chapter_number === parseInt(chapterId));
  // const chapter = chapters.find((c) => c.id === parseInt(chapterId));

  const verses = chapterData?.verses || [];


  const chapter = chapterData;

  const currentChapterNumber = Number(chapterId);

  const previousChapter = chapters.find(
    (c) => c.number === currentChapterNumber - 1
  );

  const nextChapter = chapters.find(
    (c) => c.number === currentChapterNumber + 1
  );

  console.log("Current:", currentChapterNumber);
  console.log("Previous:", previousChapter);
  console.log("Next:", nextChapter);

  // const chapter = {
  //   name: `Chapter ${chapterId}`,
  // };

  //  Get correct audio path
  const getAudioPath = (chapter, verse) => {
    const ch = String(chapter).padStart(2, "0");
    const vs = String(verse).padStart(2, "0");
    return `verse_${ch}_${vs}_paused.wav`;
  };

  if (loading) {
    return <div className="p-6">Loading chapter...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-600">Error: {error}</div>;
  }

   return (
 
 <div className="p-4 sm:p-6 max-w-6xl mx-auto ">
    {/* ====== HEADER of chapter page ====== */}

{/* ====== NEW DESKTOP HEADER ====== */}
<div className="hidden sm:grid grid-cols-3 items-center mb-6">

  {/* Previous */}
  <div className="flex justify-start">
    <button
      disabled={parseInt(chapterId) === 1}
      onClick={() =>
        navigate(go(`/chapter/${parseInt(chapterId) - 1}`))
      }
      className="flex flex-col items-start text-left text-orange-700 hover:text-orange-900 transition disabled:opacity-40"
    >
      <div className="w-52">
        <>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-gray-500">
            {previousChapter && (
              <>
                <ArrowBackIosNewIcon sx={{ fontSize: 12 }} />
                <span>Chapter {previousChapter.number}</span>
              </>
            )}
          </div>

          <div className="font-gita-title italic text-xl leading-tight text-orange-700">
            {previousChapter?.name}
          </div>
        </>
      </div>
    </button>
  </div>

  {/* Center */}
  <div className="flex flex-col items-center">
    <span className="text-sm uppercase tracking-[0.2em] text-gray-500">
      Chapter {chapterId}
    </span>

    <div className="w-28 h-px bg-orange-300 mt-1 mb-1 rounded-full"></div>

    <h1 className="font-gita-title text-3xl font-light text-gray-800 mt-1 text-center">
      {chapter?.name}
    </h1>
  </div>

  {/* Next */}
  <div className="flex justify-end">
    <button
      disabled={parseInt(chapterId) === 18}
      onClick={() =>
        navigate(go(`/chapter/${parseInt(chapterId) + 1}`))
      }
      className="flex flex-col items-end text-right text-orange-700 hover:text-orange-900 transition disabled:opacity-40"
    >
      
        <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.15em] text-gray-500">
          {nextChapter && (
            <>
              <span>Chapter {nextChapter.number}</span>
              <ArrowForwardIosIcon sx={{ fontSize: 12 }} />
            </>
          )}
        </div>

        <div className="font-gita-title italic text-xl leading-tight text-orange-700 ">
          {nextChapter?.name}
        </div>
      
    </button>
  </div>

</div>


    <div className="hidden">
    {/* --- Left: Chapter Number --- */}
     <div className="flex items-center justify-center">
       <div className="bg-orange-400 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg">
      {chapterId}
     </div>
     <span className="hidden sm:block text-sm font-medium text-gray-600 mt-1 opacity-80 ml-2">
      Chapter
    </span>
     </div>

    {/* --- Center: Chapter Name --- */}
    <div className="flex flex-col items-center sm:flex-row sm:items-center sm:gap-4">
      <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 border-b-2 border-orange-300 pb-1 leading-none text-center sm:text-left">
      {chapter?.name}
       </h1>
  
    {/* --- Desktop Nav Buttons  --- */}
    <div className="hidden sm:flex items-center gap-3">
      <button
        disabled={parseInt(chapterId) === 1}
        onClick={() => navigate(go(`/chapter/${parseInt(chapterId) - 1}`))}
        className="rounded-full p-3 bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <path d="M15 6L9 12L15 18" />
        </svg>
      </button>

      <button
      //temporary
        disabled={parseInt(chapterId) === 18}
        onClick={() => navigate(go(`/chapter/${parseInt(chapterId) + 1}`))}
        className="rounded-full p-3 bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition">
         <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <path d="M9 6L15 12L9 18" />
        </svg>
      </button>
    </div>
  </div>

{/* --- Mobile View Nav + Toggle --- */}
 <div className="flex sm:hidden items-center justify-between w-full px-2 mt-1">
  <div className="flex items-center gap-3">
    <button
      disabled={parseInt(chapterId) === 1}
      onClick={() => navigate(go(`/chapter/${parseInt(chapterId) - 1}`))}
      className="rounded-full p-3 bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M15 6L9 12L15 18" />
      </svg>
     </button>
    <button
    //temporary
      disabled={parseInt(chapterId) === 18}
      onClick={() => navigate(go(`/chapter/${parseInt(chapterId) + 1}`))}
      className="rounded-full p-3 bg-orange-100 text-orange-700 hover:bg-orange-200 disabled:opacity-40 transition">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round">
        <path d="M9 6L15 12L9 18" />
      </svg>
     </button>
    </div>
    {/* Play All */}
    <button
      onClick={() => playChapter(Number(chapterId))}
      className="flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 transition"
    >
      <AllInclusiveIcon fontSize="small" />
      <span className="text-sm font-medium">
        Play All
      </span>
    </button>
</div>
</div>

{/* ====== SUMMARY ====== */}
 <p className="text-gray-700 text-sm sm:text-base mb-2 text-center max-w-3xl mx-auto leading-relaxed">
    {chapter?.summary}
  </p>
{/*toggle switch for desktop */}
{/* <div className=" justify-between  px-2 py-2 items-center mt-2">
<div className="hidden sm:flex relative  flex bg-orange-100 rounded-full w-36 h-14 items-center justify-between px-2 transition-all duration-300"> */}
<div className="hidden sm:flex justify-end mb-2 px-4">
  <button
    onClick={() => playChapter(Number(chapterId))}
    className="flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 transition shadow-md"
  >
    <AllInclusiveIcon fontSize="small" />
    <span className="text-sm font-medium">
      Play All
    </span>
  </button>
</div>
 
  
 {/* ====== VERSES DISPLAY ====== */}
<div className="grid gap-2 sm:gap-2 grid-cols-1 sm:grid-cols-1 lg:grid-cols-1">
  {verses.map((v, index) => (
    <VerseCard
      key={v.verseId}
      verse={v}
      chapterId={chapterId}
      getAudioPath={getAudioPath}
    />
  ))}
</div>

{/* ====== GO TO TOP BUTTON (MOBILE ONLY) ====== */}
<button
  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
  className=" fixed bottom-5 right-5 bg-gray-400 text-white p-3 rounded-full shadow-lg hover:bg-gray-600 transition-all"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
  </svg>
</button>
</div>
  )}






