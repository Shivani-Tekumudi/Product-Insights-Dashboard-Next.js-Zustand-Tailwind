"use client";

import { useProductStore } from "@/store/useProductStore";

export default function KPI() {
  const { products } = useProductStore();

  const totalProducts = products.length;
  const totalValue = products.reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      <div className="bg-white p-4 shadow rounded">
        <p className="text-sm text-gray-500">Total Products</p>
        <h2 className="text-xl font-bold">{totalProducts}</h2>
      </div>

      <div className="bg-white p-4 shadow rounded">
        <p className="text-sm text-gray-500">Total Value</p>
        <h2 className="text-xl font-bold">${totalValue}</h2>
      </div>
    </div>
  );
}