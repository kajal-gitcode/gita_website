import { Link } from "react-router-dom";

function formatMatchedIn(values) {
  const labels = {
    commentary: "Commentary",
    translation: "Translation",
    verse: "Verse",
    word_meaning: "Word Meanings",
  };

  return values
    .map((value) => labels[value] || value)
    .join(" • ");
}

function SearchResultCard({ result }) {
  return (
    <div className="rounded-2xl border border-orange-200 bg-orange-50/40 p-4 shadow-sm hover:shadow-md transition mb-3">

      <div className="mb-3">
        <p className="text-xs tracking-[0.25em] uppercase text-orange-600 font-semibold mb-2">
          Chapter {result.chapterNumber} · Verse {result.verseNumber}
        </p>

        <div className="h-px bg-orange-200 w-full" />
      </div>

      <p className="whitespace-pre-line text-lg leading-relaxed text-gray-800 mb-3">
        {result.verseText}
      </p>

      <p className="italic text-gray-600 leading-relaxed mb-3">
        {result.romanText}
      </p>

      <p className="text-sm text-gray-500 mb-3">
        Matched in: {formatMatchedIn(result.matchedIn)}
      </p>

      <Link
        to={`/chapter/${result.chapterNumber}/verse/${result.verseNumber}`}
        className="inline-block rounded-full bg-orange-600 px-5 py-2 text-white text-sm font-medium hover:bg-orange-700 transition"
      >
        View Verse →
      </Link>

    </div>
  );
}

export default SearchResultCard;
