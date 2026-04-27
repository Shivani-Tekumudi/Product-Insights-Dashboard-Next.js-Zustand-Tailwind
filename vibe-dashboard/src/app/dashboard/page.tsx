'use client'
import Layout from "@/components/Layout";
import { useProductStore } from "@/store/useProductStore";
import { useEffect } from "react";
import ProductTable from "@/components/ProductTable";
import KPI from "@/components/KPI";
import SalesChart from "@/components/SalesChart";
import SearchBar from "@/components/SearchBar";

export default function DashboardPage() {
    const { fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);
  return (
    <Layout>
      <KPI />
<SalesChart />
<SearchBar />
<ProductTable />
    </Layout>
  );
}