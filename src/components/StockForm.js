import React from "react";

export default function StockForm({ symbol, setSymbol, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (symbol.trim()) {
      onSearch();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 mb-6 justify-center"
    >
      <input
        type="text"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value.toUpperCase())}
        placeholder="Enter stock symbol (e.g., AAPL)"
        className="px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-black"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow"
      >
        Search
      </button>
    </form>
  );
}
