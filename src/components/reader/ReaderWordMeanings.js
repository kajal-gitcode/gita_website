export default function ReaderWordMeanings({ wordMeanings = [] }) {
  if (wordMeanings.length === 0) {
    return null;
  }

  return (
    <section className="w-full max-w-5xl">
      <h3 className="mb-4 text-xl font-semibold text-orange-400">
        Word Meanings
      </h3>

      <div className="space-y-3">
        {wordMeanings.map(({ word, meaning }, index) => (
          <div
            key={index}
            className="flex gap-4 border-b border-neutral-700 pb-2"
          >
            <div className="font-semibold min-w-[180px]">
              {word}
            </div>

            <div className="text-gray-300">
              {meaning}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
