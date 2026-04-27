"use client";

import { useProductStore } from "@/store/useProductStore";

export default function ProductTable() {
  const { products, search, loading, error } = useProductStore();

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.price.toString().includes(search)
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  if (filteredProducts.length === 0) {
    return <p className="text-slate-500">No products found</p>;
  }

  return (
    <table className="w-full bg-white shadow rounded">
      <thead>
        <tr className="text-left border-b">
          <th className="p-3">Title</th>
          <th className="p-3">Price</th>
        </tr>
      </thead>

      <tbody>
        {filteredProducts.map((p) => (
          <tr key={p.id} className="border-b">
            <td className="p-3">{p.title}</td>
            <td className="p-3">${p.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}