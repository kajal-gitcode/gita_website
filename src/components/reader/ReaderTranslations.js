export default function ReaderTranslations({
  translations,
  englishSelections = [],
  hindiSelections = [],
}) {
  const english = translations?.english ?? {};
  const hindi = translations?.hindi?.hindi ?? {};

  const selectedEnglish = englishSelections
    .map((author) => ({
      author,
      text: english[author],
    }))
    .filter(({ text }) => text);

  const selectedHindi = hindiSelections
    .map((author) => ({
      author,
      text: hindi[author],
    }))
    .filter(({ text }) => text);

  if (
    selectedEnglish.length === 0 &&
    selectedHindi.length === 0
  ) {
    return null;
  }

  return (
    <section className="w-full max-w-5xl space-y-8">

      {selectedEnglish.length > 0 && (
        <div className="space-y-5">
          <h2 className="text-xl font-semibold text-orange-400">
            English Translations
          </h2>

          {selectedEnglish.map(({ author, text }) => (
            <article key={author}>
              <h3 className="font-semibold text-neutral-200 mb-2">
                {author}
              </h3>

              <p className="leading-8 text-neutral-300 whitespace-pre-line">
                {text}
              </p>
            </article>
          ))}
        </div>
      )}

      {selectedHindi.length > 0 && (
        <div className="space-y-5">
          <h2 className="text-xl font-semibold text-orange-400">
            Hindi Translations
          </h2>

          {selectedHindi.map(({ author, text }) => (
            <article key={author}>
              <h3 className="font-semibold text-neutral-200 mb-2">
                {author}
              </h3>

              <p className="leading-8 text-neutral-300 whitespace-pre-line">
                {text}
              </p>
            </article>
          ))}
        </div>
      )}

    </section>
  );
}
