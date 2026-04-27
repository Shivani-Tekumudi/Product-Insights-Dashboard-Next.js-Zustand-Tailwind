import { create } from "zustand";
import { api } from "../libs/api";

type Product = {
  id: number;
  title: string;
  price: number;
};

type Store = {
  products: Product[];
  loading: boolean;
  error: string | null;
  search: string;
  setSearch: (value: string) => void;
  fetchProducts: () => Promise<void>;
  getFilteredProducts: () => Product[];
};

export const useProductStore = create<Store>((set, get) => ({
  products: [],
  loading: false,
  error: null,
search: "",

  setSearch: (value) => set({ search: value }),
  fetchProducts: async () => {
    set({ loading: true, error: null });

    try {
      const res = await api.get("/products");
      set({ products: res.data.products, loading: false });
    } catch (err) {
      set({ error: "Failed to fetch", loading: false });
    }
  },
  
getFilteredProducts: () => {
    const { products, search } = get();

    return products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );
  },

}));