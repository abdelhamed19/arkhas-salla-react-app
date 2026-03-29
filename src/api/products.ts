import client from "./client";
import type {
  ProductsResponse,
  ProductDetailResponse,
  CategoriesResponse,
} from "../types";

export const productsApi = {
  // GET /api/v1/products?name=...&category=...&price_order=ASC|DESC
  getProducts: async (params?: {
    name?: string;
    category?: number;
    price_order?: "ASC" | "DESC";
    page?: number;
  }): Promise<ProductsResponse> => {
    const { data } = await client.get("/products", { params });
    return data;
  },

  // GET /api/v1/products/show/{id}
  getProductById: async (id: number): Promise<ProductDetailResponse> => {
    const { data } = await client.get(`/products/show/${id}`);
    return data;
  },
};

export const categoriesApi = {
  // GET /api/v1/categories
  getCategories: async (): Promise<CategoriesResponse> => {
    const { data } = await client.get("/categories");
    return data;
  },

  getAllCategories: async (): Promise<CategoriesResponse> => {
    const { data } = await client.get("/categories/get/all");
    return data;
  },
};
