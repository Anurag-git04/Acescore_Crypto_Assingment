import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { fetchCryptos } from "../features/crypto/cryptoSlice";

const CryptoList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, loading, error, search, sortBy } = useAppSelector(
    (state) => state.crypto
  );

  useEffect(() => {
    dispatch(fetchCryptos());
    const interval = setInterval(() => {
      dispatch(fetchCryptos());
    }, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, [dispatch]);

  const filteredData = data.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  if (sortBy) {
    filteredData.sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "price") return parseFloat(a.price) - parseFloat(b.price);
      return 0;
    });
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border p-2">Icon</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Symbol</th>
            <th className="border p-2">Price (USD)</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((coin) => (
            <tr key={coin.uuid}>
              <td className="border p-2"><img src={coin.iconUrl} alt={coin.name} width="50" height="50" /></td>
              <td className="border p-2">{coin.name}</td>
              <td className="border p-2">{coin.symbol}</td>
              <td className="border p-2">
                ${parseFloat(coin.price).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoList;
