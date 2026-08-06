import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAutocompleteSuggestions } from "../api/gitaApi";
import SearchAutocomplete from "./search/SearchAutocomplete";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const navigate = useNavigate();
  const searchContainerRef = useRef(null);


  useEffect(() => {
    function handleDocumentMouseDown(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsAutocompleteOpen(false);
        setSelectedIndex(-1);
      }
    }

    document.addEventListener(
      "mousedown",
      handleDocumentMouseDown
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleDocumentMouseDown
      );
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadSuggestions() {
      if (!isAutocompleteOpen) {
        return;
      }

      if (query.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      setLoadingSuggestions(true);

      try {
        const results = await getAutocompleteSuggestions(query);

        if (!cancelled) {
          setSuggestions(results);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(error);
          setSuggestions([]);
        }
      } finally {
        if (!cancelled) {
          setLoadingSuggestions(false);
        }
      }
    }

    const timeoutId = setTimeout(() => {
      loadSuggestions();
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, [query, isAutocompleteOpen]);

  const uniqueSuggestions = [...new Set(suggestions)];

  const handleKeyDown = (event) => {
    if (!isAutocompleteOpen || uniqueSuggestions.length === 0) {
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setSelectedIndex((index) =>
          Math.min(index + 1, uniqueSuggestions.length - 1)
        );
        break;

      case "ArrowUp":
        event.preventDefault();
        setSelectedIndex((index) =>
          Math.max(index - 1, -1)
        );
        break;

      case "Enter":
        if (selectedIndex >= 0) {
          event.preventDefault();
          handleSuggestionSelect(
            uniqueSuggestions[selectedIndex]
          );
        }
        break;

      case "Escape":
        event.preventDefault();
        setSelectedIndex(-1);
        setIsAutocompleteOpen(false);
        break;

      default:
        break;
    }
  };

  const handleSuggestionSelect = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
    setIsAutocompleteOpen(false);
    navigate(`search/${encodeURIComponent(suggestion)}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSelectedIndex(-1);
    setSuggestions([]);
    setIsAutocompleteOpen(false);

    navigate(`search/${encodeURIComponent(query)}`);
    setQuery("");
  };

  return (
    <div
      ref={searchContainerRef}
      className="relative w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto px-2"
    >
      <form onSubmit={handleSubmit} className="relative flex text-gray-600">
        <button type="submit" className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            className="h-5 w-5 text-gray-400 dark:text-gray-50"
          >
            <path
              fillRule="evenodd"
              d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
              clipRule="evenodd"
            />
          </svg>
        </button>
        <input
          type="text"
          placeholder="Search verses..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(-1);
            setIsAutocompleteOpen(true);
          }}
          onKeyDown={handleKeyDown}
          className="block w-full rounded-md border border-gray-300 bg-white py-2 pl-10 pr-3 leading-5 placeholder:text-gray-500 focus:border-my-orange focus:outline-none focus:ring-1 focus:ring-my-orange focus:placeholder:text-gray-400 dark:bg-dark-100 dark:text-black dark:placeholder:text-gray-50 sm:text-sm"
        />
      </form>

      {isAutocompleteOpen && (
        <SearchAutocomplete
          suggestions={uniqueSuggestions}
          selectedIndex={selectedIndex}
          onSelect={handleSuggestionSelect}
        />
      )}
    </div>
  );
};

export default SearchBar;






