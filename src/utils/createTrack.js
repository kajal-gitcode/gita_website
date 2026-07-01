export function createTrackFromVerse(verse) {
  const chapterId = verse.verseId.split(".")[0];

  return {
    title: `Verse ${verse.verseId}`,
    subtitle: `Chapter ${chapterId}`,

    verseId: verse.verseId,
    verseNumber: verse.verseNumber,
    chapterId,

    audio: verse.audio,
    navigation: verse.navigation,
  };
}