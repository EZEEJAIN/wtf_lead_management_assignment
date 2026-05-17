import React from "react";

export default function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search here..."
      onChange={e => onSearch(e.target.value)}
      className="text-sm border border-gray-200 rounded-lg px-3 py-2 w-56 focus:outline-none focus:border-gray-400 text-black"
    />
  );
}
