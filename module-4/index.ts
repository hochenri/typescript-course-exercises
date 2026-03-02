import { loadProducts } from "./parser";
import { type ApiResponse } from "./api";
import { isProductArray } from "./guards";

function handleResponse(res: ApiResponse) {
  switch (res.status) {
    case "success":
      if (!isProductArray(res.data)) {
        throw new Error("Invalid product data");
      }
      return res.data;

    case "error":
      throw new Error(res.message);

    case "loading":
      console.log("Loading...");
      return [];

    default:
      const _exhaustive: never = res;
      return _exhaustive;
  }
}

async function main() {
  try {
    const products = await loadProducts();

    for (const p of products) {
      console.log(`${p.title} — $${p.price}`);
    }
  } catch (err) {
    console.error("Failed to load products:", err);
  }
}

main();
