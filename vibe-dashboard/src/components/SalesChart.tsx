"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { useProductStore } from "@/store/useProductStore";

export default function SalesChart() {
  const { products } = useProductStore();

  const data = products.slice(0, 5).map((p) => ({
    name: p.title,
    price: p.price,
  }));

  return (
    <div className="bg-white p-4 shadow rounded mb-6">
      <h2 className="mb-4 font-semibold">Top Products</h2>

      <BarChart width={500} height={300} data={data}>
        <XAxis dataKey="name" hide />
        <YAxis />
        <Tooltip />
        <Bar dataKey="price" />
      </BarChart>
    </div>
  );
}