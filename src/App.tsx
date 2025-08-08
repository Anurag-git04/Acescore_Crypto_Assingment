import React from "react";
import CryptoList from "./components/CryptoList";
import SearchBar from "./components/SearchBar";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


const App: React.FC = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-center mt-4">Crypto Price Tracker</h1>
      <SearchBar />
      <CryptoList />
    </div>
  );
};

export default App;
