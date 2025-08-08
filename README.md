# 🪙 Acescore Crypto Price Tracker

A simple **Crypto Price Tracker** web application built with **React, TypeScript, and Redux Toolkit** that displays the top 10 cryptocurrencies with live prices.  
This project was created as part of **Assignment 2** for Acescore.

## 🚀 Live Demo
🔗 [View on Vercel](https://acescore-crypto-assingment.vercel.app/)

---

## 📌 Features
- Fetches **top 10 cryptocurrencies** using the [CoinRanking API](https://api.coinranking.com/v2/coins?limit=10) (no API key required).
- Displays **name, symbol, and live price** in USD.
- Auto-refreshes data **every 60 seconds**.
- **Search** functionality to filter coins by name.
- **Sort** by name or price.
- Built with **Redux Toolkit** for state management and **TypeScript** for type safety.

---

## 🛠️ Tech Stack
- **Frontend:** React + TypeScript
- **State Management:** Redux Toolkit
- **HTTP Client:** Axios
- **Styling:** TailwindCSS
- **Deployment:** Vercel

---

---

## 🧩 How It Works

1. **State Management with Redux Toolkit**  
   - The app uses a Redux slice (`cryptoSlice.ts`) to handle:
     - Fetching crypto data from the API.
     - Managing loading and error states.
     - Filtering by search term.
     - Sorting by name or price.

2. **Auto-Refresh Feature**  
   - The data refreshes automatically every **60 seconds** using `setInterval`.
   - The refresh is managed inside a `useEffect` hook to keep data live without manual reload.

3. **Search and Sort**  
   - Search filters coins based on their name.
   - Sort dropdown allows sorting by **name** (alphabetically) or **price** (ascending).

4. **API**  
   - Fetches data from:
     ```
     https://api.coinranking.com/v2/coins?limit=10
     ```
   - Does **not require an API key** for basic usage.

---

## 📖 Example Redux Flow
1. `fetchCryptos` async thunk sends API request.
2. Data is stored in Redux state.
3. UI components subscribe to the Redux store using `useAppSelector`.
4. Search and sort actions update state and trigger re-render.

---

