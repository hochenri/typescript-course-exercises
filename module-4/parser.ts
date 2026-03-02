import { fetchProducts } from "./api";
import { isProductArray } from "./guards";
import { type Product } from "./types";

export async function loadProducts(): Promise<Product[]> {
  const data: unknown = await fetchProducts();

  if (!isProductArray(data)) {
    throw new Error("Invalid product data received from API");
  }

  return data;
}
