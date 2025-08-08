import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { setSearch, setSortBy } from "../features/crypto/cryptoSlice";

const SearchBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { search, sortBy } = useAppSelector((state) => state.crypto);

  return (
    <div className="p-4 flex gap-4">
      <input
        type="text"
        value={search}
        onChange={(e) => dispatch(setSearch(e.target.value))}
        placeholder="Search coins..."
        className="border p-2"
      />
      <select
        value={sortBy || ""}
        onChange={(e) =>
          dispatch(setSortBy(e.target.value as "name" | "price" | null))
        }
        className="border p-2"
      >
        <option value="">Sort By</option>
        <option value="name">Name</option>
        <option value="price">Price</option>
      </select>
    </div>
  );
};

export default SearchBar;
