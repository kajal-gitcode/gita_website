function SearchPagination({
  page,
  totalPages,
  onPageChange,
}) {
  function getVisiblePages() {
    const pages = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    if (page <= 4) {
      pages.push(1, 2, 3, 4, 5, "...", totalPages);
      return pages;
    }

    if (page >= totalPages - 3) {
      pages.push(
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages
      );
      return pages;
    }

    pages.push(
      1,
      "...",
      page - 1,
      page,
      page + 1,
      "...",
      totalPages
    );

    return pages;
  }

  const hasPreviousPage = page > 1;
  const hasNextPage = page < totalPages;

  return (
    <div className="flex items-center justify-center gap-2 mt-8 flex-wrap">
      <button
        onClick={() => hasPreviousPage && onPageChange(page - 1)}
        disabled={page === 1}
        className="px-3 py-2 border rounded disabled:opacity-50"
      >
        Previous
      </button>

      {getVisiblePages().map((item, index) =>
        item === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="px-2"
          >
            …
          </span>
        ) : (
          <button
            key={item}
            onClick={() => onPageChange(item)}
            className={`px-3 py-2 rounded border ${
              item === page
                ? "bg-my-orange text-white border-my-orange"
                : ""
            }`}
          >
            {item}
          </button>
        )
      )}

      <button
        onClick={() => hasNextPage && onPageChange(page + 1)}
        disabled={page === totalPages}
        className="px-3 py-2 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}

export default SearchPagination;
