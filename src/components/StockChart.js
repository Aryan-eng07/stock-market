import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function StockChart({ history }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="bg-white/20 p-6 rounded-xl mt-6">
      <h2 className="text-lg font-semibold mb-4 text-center">
        📊 Last 30 Days Closing Price
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={history}>
          <CartesianGrid strokeDasharray="3 3" stroke="#888888" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 10, fill: "#fff" }} 
            tickFormatter={(str) => str.substring(5)} // Show only month-day
          />
          <YAxis
            domain={['dataMin - 5', 'dataMax + 5']} // BEST FIX: Adds padding
            type="number" // Explicitly set type
            tick={{ fill: "#fff" }}
            tickFormatter={(val) => `$${val.toFixed(0)}`} // Format tick as currency
          />
          <Tooltip
            contentStyle={{ 
              backgroundColor: "rgba(30, 30, 30, 0.8)", // Darker, slightly transparent
              borderColor: "#555",
              color: "#fff",
              borderRadius: "8px"
            }}
            formatter={(value) => [`$${value.toFixed(2)}`, "Price"]} // Format tooltip content
            labelStyle={{ fontWeight: "bold" }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#FFD700" // A nice gold color
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6, fill: "#FFD700" }} // Emphasize dot on hover
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}