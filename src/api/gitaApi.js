export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3000";

export async function getChapters() {
  const response = await fetch(`${API_BASE_URL}/api/chapters`);

  if (!response.ok) {
    throw new Error("Failed to fetch chapters");
  }

  const result = await response.json();

  return result.data;
}

export async function getChapter(chapterNumber) {
  const response = await fetch(
    `${API_BASE_URL}/api/chapters/${chapterNumber}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch chapter");
  }

  const result = await response.json();

  return result.data;
}

export async function getVerse(verseId, script = "devanagari") {
 

  const response = await fetch(
    `${API_BASE_URL}/api/verses/${verseId}?script=${script}`
  );
   console.log("Response received:", response);


  if (!response.ok) {
    throw new Error("Failed to fetch verse");
  }

  const result = await response.json();

  return result.data;
}