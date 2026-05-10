function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <label className="search-bar">
      <span className="sr-only">Search songs</span>
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by title, artist, album, or genre"
      />
    </label>
  )
}

export default SearchBar
