import { type Product } from "./types";

export function isProduct(value: unknown): value is Product {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as any).id === "number" &&
    typeof (value as any).title === "string" &&
    typeof (value as any).price === "number" &&
    Array.isArray((value as any).tags) &&
    (value as any).tags.every((t: unknown) => typeof t === "string")
  );
}

export function isProductArray(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every(isProduct);
}
