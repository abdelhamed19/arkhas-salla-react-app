export interface Category {
  id: number;
  name_ar: string;
  name_en: string;
  slug: string;
  image_url: string;
  created_at: string;
  updated_at: string;
}

export interface CategoriesResponse {
  success: boolean;
  results: Category[];
}

export interface Product {
  id: number;
  name_ar: string;
  name_en: string;
  barcode: string | null;
  image_url: string;
  avg_price: number;
  category: Category;
}

export interface ProductsResponse {
  success: boolean;
  results: {
    data: Product[];
    pagination: {
      currentPage: number;
      lastPage: number;
      total: number;
      nextPageUrl: string | null;
      previousPageUrl: string | null;
      links: string[];
    };
  };
}

export interface PriceHistoryEntry {
  id: number;
  price: string;
  last_update_at: string;
}

export interface Store {
  id: number;
  name: string;
  slug: string;
  logo_url: string;
  scrape_url: string;
  is_active: number;
}

export interface StorePrice {
  id: number;
  store: Store;
  price: string;
  in_stock: number;
  price_history: {
    data: PriceHistoryEntry[];
  };
  scraped_at: string;
}

export interface ProductAlias {
  id: number;
  store_sku: string;
  store_name: string;
}

export interface ProductDetail extends Product {
  prices: {
    data: StorePrice[];
  };
  aliases: {
    data: ProductAlias[];
  };
}

export interface ProductDetailResponse {
  success: boolean;
  results: ProductDetail;
}

// Computed type: best price per store (grouped from multiple entries)
export interface BestStorePrice {
  store: Store;
  bestPrice: number;
  inStock: boolean;
  history: PriceHistoryEntry[];
  scrapedAt: string;
}