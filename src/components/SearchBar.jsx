
function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full px-4 py-4 border border-gray-500 rounded-xl shadow-md  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition m-2"
    />
  );
}

export default SearchBar;


