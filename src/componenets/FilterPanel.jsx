import React from "react";
export default function FiltersPanel({
  searchText,
  minimumScore,
  sortBy,
  onSearchChange,
  onScoreChange,
  onSortChange,
  onClearFilters,
}) {
  return (
    <div className="bg-cardBg p-6 rounded-md mb-8">
      <h2 className="text-textPrimary mb-4">Filter Results</h2>
      <label>Name</label>
      <input
        type="text"
        placeholder="Search by name"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full mb-4 p-2 rounded bg-inputBg text-white"
      />
      <label>Minimum score</label>
      <input
        type="number"
        placeholder="Minimum score"
        value={minimumScore}
        onChange={(e) => onScoreChange(e.target.value)}
        className="w-full mb-4 p-2 rounded bg-inputBg text-white [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
      />

      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="w-full mb-4 p-2 rounded bg-inputBg text-white"
      >
        <option className="bg-[#182c47]" value="date">
          Release Date
        </option>
        <option className="bg-[#182c47]" value="score">
          Score
        </option>
        <option className="bg-[#182c47]" value="name">
          Name
        </option>
      </select>

      <div className="flex justify-end">
        <button
          onClick={onClearFilters}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
