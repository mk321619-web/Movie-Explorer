import React from "react";

const SearchMovie = ({ search, setSearch, formHandling }) => {
  return (
    <div>
      <form className="search-form" onSubmit={formHandling}>
        <input
          type="text"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
          placeholder="search..."
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
};

export default SearchMovie;
