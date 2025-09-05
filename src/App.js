import React, { useState, useEffect } from "react";
import StockForm from "./components/StockForm";
import StockInfo from "./components/StockInfo";
import StockChart from "./components/StockChart";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";

export default function StockApp() {
  const [symbol, setSymbol] = useState("");
  const [stockData, setStockData] = useState(null);
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [topStocks, setTopStocks] = useState([]);

  // ❗ Replace with your own free API keys
  const finnhubApiKey = "d2q5eapr01qn21mhs4ggd2q5eapr01qn21mhs4h0";
  const alphaVantageApiKey = "IDMGHH7QLNEOBVB7";

  const fetchStockData = async (searchSymbol) => {
    if (!searchSymbol) return;
    setLoading(true);
    setError(null);
    setStockData(null);
    setHistoryData([]); // Clear previous data

    const symbolUpper = searchSymbol.toUpperCase();

    try {
      // --- 1. Fetch Current Quote from Finnhub (Fast, high rate limit) ---
      const quoteRes = await fetch(
        `https://finnhub.io/api/v1/quote?symbol=${symbolUpper}&token=${finnhubApiKey}`
      );
      if (!quoteRes.ok) throw new Error(`Finnhub quote error: ${quoteRes.statusText}`);
      const quoteData = await quoteRes.json();

      if (!quoteData || (quoteData.c === 0 && quoteData.pc === 0)) {
        setError("Invalid symbol or no quote data available.");
        setLoading(false);
        return;
      }

      const formattedStockData = {
        "01. symbol": symbolUpper,
        "02. open": quoteData.o,
        "03. high": quoteData.h,
        "04. low": quoteData.l,
        "05. price": quoteData.c,
        "09. change": quoteData.d,
        "10. change percent": `${quoteData.dp ? quoteData.dp.toFixed(2) : '0.00'}%`,
      };
      setStockData(formattedStockData);

      // --- 2. Fetch Historical Data from Alpha Vantage (For the chart) ---
      const histRes = await fetch(
        `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbolUpper}&apikey=${alphaVantageApiKey}`
      );
      if (!histRes.ok) throw new Error(`Alpha Vantage history error: ${histRes.statusText}`);
      const histData = await histRes.json();

      if (histData && histData["Time Series (Daily)"]) {
        const dailySeries = histData["Time Series (Daily)"];
        const formattedHistory = Object.keys(dailySeries)
          .slice(0, 30) // Get the last 30 days
          .map((date) => ({
            date,
            price: parseFloat(dailySeries[date]["4. close"]),
          }))
          .reverse(); // Reverse to be in chronological order
        setHistoryData(formattedHistory);
      } else {
        setHistoryData([]); // No history found, clear the chart
        console.warn(`No Alpha Vantage historical data for ${symbolUpper}.`);
      }
    } catch (err) {
      setError("Error fetching stock data. Please check the console.");
      console.error(`Failed to fetch data for ${symbolUpper}:`, err);
    }

    setLoading(false);
  };

  // Fetch Top Companies on Mount (Using Finnhub for its high rate limit)
  useEffect(() => {
    const topCompanies = [
      "AAPL", "MSFT", "GOOGL", "AMZN", "TSLA",
      "META", "NVDA", "NFLX", "JPM", "V",
    ];

    const fetchTopStocks = async () => {
      const results = [];
      for (const symbol of topCompanies) {
        try {
          const res = await fetch(
            `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${finnhubApiKey}`
          );
          const data = await res.json();
          if (data.c !== 0) {
            results.push({
              "01. symbol": symbol,
              "05. price": data.c,
              "10. change percent": `${data.dp.toFixed(2)}%`,
            });
          }
        } catch (err) {
          console.error("Error fetching top stock:", symbol, err);
        }
      }

      // Sort by % Change
      results.sort(
        (a, b) =>
          parseFloat(b["10. change percent"]) -
          parseFloat(a["10. change percent"])
      );
      setTopStocks(results);
    };

    fetchTopStocks();
  }, []); // Empty dependency array ensures this runs only once on mount

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-r from-[#6552D0] to-[#A5A5A5] p-6">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg w-full max-w-5xl p-8 text-white">
        <h1 className="text-3xl font-bold text-center mb-6">
          📈 Stock Market Dashboard
        </h1>

        <StockForm
          symbol={symbol}
          setSymbol={setSymbol}
          onSearch={() => fetchStockData(symbol)}
        />

        {loading && <Loader />}
        {error && <ErrorMessage message={error} />}

        {stockData && (
          <>
            <StockInfo data={stockData} />
            <StockChart history={historyData} />
          </>
        )}

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-center">
          🔝 Top 10 Performing Companies
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {topStocks.map((stock, idx) => (
            <div
              key={idx}
              className="bg-white/20 rounded-xl p-4 shadow-md hover:scale-105 transition"
            >
              <h3 className="text-lg font-bold">
                {stock["01. symbol"]}
              </h3>
              <p>💵 Price: ${parseFloat(stock["05. price"]).toFixed(2)}</p>
              <p
                className={`font-semibold ${
                  parseFloat(stock["10. change percent"]) >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {stock["10. change percent"]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}