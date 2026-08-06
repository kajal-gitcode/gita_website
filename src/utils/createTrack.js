export function createTrackFromVerse(verse) {
  const chapterId = verse.verseId.split(".")[0];

  const [ch, vs] = verse.verseId.split(".");

  const phraseFile =
    `verse_${ch.padStart(2, "0")}_${vs.padStart(2, "0")}_paused.wav`;

  return {
    title: `Verse ${verse.verseId}`,
    subtitle: `Chapter ${chapterId}`,

    verseId: verse.verseId,
    verseNumber: verse.verseNumber,
    chapterId,

    audio: verse.audio,
    phraseFile,

    navigation: verse.navigation,
  };
}