import SearchResultCard from "./SearchResultCard";

function SearchResultsList({ results }) {
  return (
    <div className="space-y-6">
      {results.map((result) => (
        <SearchResultCard
          key={result.verseId}
          result={result}
        />
      ))}
    </div>
  );
}

export default SearchResultsList;
