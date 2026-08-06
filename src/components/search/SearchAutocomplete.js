function SearchAutocomplete({
  suggestions,
  selectedIndex,
  onSelect,
}) {
  if (suggestions.length === 0) {
    return null;
  }

  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg">
      {suggestions.map((suggestion, index) => (
        <div
          key={`${suggestion}-${index}`}
          onClick={() => onSelect(suggestion)}
          className={`cursor-pointer px-4 py-2 ${
            index === selectedIndex
              ? "bg-gray-100"
              : "hover:bg-gray-100"
          }`}
        >
          {suggestion}
        </div>
      ))}
    </div>
  );
}

export default SearchAutocomplete;
