"use client";

import { useProductStore } from "@/store/useProductStore";

export default function SearchBar() {
  const { search, setSearch } = useProductStore();

  return (
    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search by title or price..."
      className="w-full md:w-1/3 border border-slate-600 rounded-lg px-4 py-2 mb-4"
    />
  );
}