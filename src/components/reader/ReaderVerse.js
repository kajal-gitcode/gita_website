export default function ReaderVerse({ verse }) {
  if (!verse) {
    return (
      <p className="text-gray-400">
        Loading verse...
      </p>
    );
  }

  return (
    <div className="max-w-4xl text-center">
      <h2 className="text-2xl font-semibold mb-6">
        Verse {verse.verseNumber}
      </h2>

      <div className="text-4xl leading-relaxed whitespace-pre-line">
        {verse.verseText}
      </div>
    </div>
  );
}
