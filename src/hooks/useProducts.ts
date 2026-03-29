import { useQuery } from "@tanstack/react-query";
import { productsApi, categoriesApi } from "../api/products";

export interface ProductFilters {
  name?: string;
  category?: number;
  price_order?: "ASC" | "DESC";
}

export const useProducts = (filters: ProductFilters = {}) => {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: () =>
      productsApi.getProducts({
        name: filters.name || undefined,
        category: filters.category || undefined,
        price_order: filters.price_order || undefined,
      }),
    staleTime: 1000 * 60 * 5,
  });
};

export const useProductDetail = (id: number) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productsApi.getProductById(id),
    staleTime: 1000 * 60 * 2,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: () => categoriesApi.getCategories(),
    staleTime: 1000 * 60 * 30, // categories rarely change — cache 30 min
  });
};

export const useAllCategories = () => {
  return useQuery({
    queryKey: ["categories-all"],
    queryFn: categoriesApi.getAllCategories,
    staleTime: 1000 * 60 * 10, // optional
  });
};
