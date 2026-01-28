import React from "react";

function Search({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search books..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default Search;