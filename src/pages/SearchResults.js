import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSearchResults } from "../api/gitaApi";
import SearchResultsList from "../components/search/SearchResultsList";
import SearchPagination from "../components/search/SearchPagination";

function SearchResults() {
  const { query } = useParams();
  const decodedQuery = decodeURIComponent(query);

  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const totalPages = Math.max(
    1,
    Math.ceil(total / pageSize)
  );

  const hasPreviousPage = page > 1;
  const hasNextPage = page < totalPages;

  useEffect(() => {
    setPage(1);
  }, [decodedQuery]);

  useEffect(() => {
    let cancelled = false;

    async function loadResults() {
      setLoading(true);
      setError("");
      setResults([]);

      try {
        const data = await getSearchResults(
          decodedQuery,
          page,
          pageSize
        );

        if (!cancelled) {
          setResults(data.results);
          setTotal(data.total);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to fetch search results."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadResults();

    return () => {
      cancelled = true;
    };
  }, [decodedQuery, page, pageSize]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {!loading && (
        <p className="text-gray-600 mb-6">
          {total} result{total === 1 ? "" : "s"} for "{decodedQuery}"
        </p>
      )}

      {loading && (
        <p>Loading search results...</p>
      )}

      {!loading && error && (
        <p className="text-red-600">{error}</p>
      )}

      {!loading && !error && results.length === 0 && (
        <p>No verses found.</p>
      )}

      {!loading && !error && results.length > 0 && (
        <>
          <SearchResultsList results={results} />

          <SearchPagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}

export default SearchResults;
