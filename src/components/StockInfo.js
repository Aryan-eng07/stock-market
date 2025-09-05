import React from "react";

export default function StockInfo({ data }) {
  // A small helper to ensure data exists before trying to format it
  const formatPrice = (price) => {
    return price ? parseFloat(price).toFixed(2) : "N/A";
  };

  return (
    <div className="bg-white/20 p-6 rounded-xl text-center mb-6">
      <p className="text-xl font-bold">{data["01. symbol"]}</p>
      <p className="text-4xl font-extrabold my-2">
        💵 ${formatPrice(data["05. price"])}
      </p>
      <p className="text-sm text-gray-200">
        📅 Last Update: {data["07. latest trading day"]}
      </p>
      <p className="mt-2">
        Change:{" "}
        <span
          className={
            parseFloat(data["09. change"]) >= 0
              ? "text-green-300 font-semibold"
              : "text-red-300 font-semibold"
          }
        >
          {formatPrice(data["09. change"])} ({data["10. change percent"]})
        </span>
      </p>
      <div className="grid grid-cols-3 gap-4 mt-4 text-sm pt-4 border-t border-white/20">
        <p>
          <span className="block text-gray-300">📊 Open</span>
          <span className="font-semibold">${formatPrice(data["02. open"])}</span>
        </p>
        <p>
          <span className="block text-gray-300">📈 High</span>
          <span className="font-semibold">${formatPrice(data["03. high"])}</span>
        </p>
        <p>
          <span className="block text-gray-300">📉 Low</span>
          <span className="font-semibold">${formatPrice(data["04. low"])}</span>
        </p>
      </div>
    </div>
  );
}