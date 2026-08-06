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

export async function getSearchResults(query, page = 1, pageSize = 20) {
  const response = await fetch(
    `${API_BASE_URL}/api/search?q=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch search results");
  }

  const result = await response.json();

  return result.data;
}

export async function getAutocompleteSuggestions(query) {
  const response = await fetch(
    `${API_BASE_URL}/api/autocomplete?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch autocomplete suggestions");
  }

  const result = await response.json();

  return result.data.suggestions;
}

