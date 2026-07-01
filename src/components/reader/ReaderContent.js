import ReaderVerse from "./ReaderVerse";
import { useReader } from "../../context/ReaderContext";
import ReaderWordMeanings from "./ReaderWordMeanings";
import ReaderTranslations from "./ReaderTranslations";

export default function ReaderContent({ verse }) {
  const { preferences } = useReader();
  if (!verse) {
    return (
      <p className="text-gray-400">
        Loading...
      </p>
    );
  }

  return (
    <div className="w-full flex flex-col items-center gap-12">

      <ReaderVerse verse={verse} />

      <ReaderWordMeanings
        wordMeanings={verse.wordMeanings}
      />

      <ReaderTranslations
        translations={verse.translations}
        englishSelections={
          preferences.selectedEnglishTranslations
        }
        hindiSelections={
          preferences.selectedHindiTranslations
        }
      />

      {/* ReaderCommentaries */}

    </div>
  );
}
