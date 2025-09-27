function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search resources..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="px-4 py-2 mb-4 w-full max-w-md rounded border border-gray-300 dark:border-gray-600"
    />
  );
}

export default SearchBar;
