export async function fetchProducts(): Promise<unknown> {
  // Simulated external API response
  return JSON.parse(`
    [
      { "id": 1, "title": "Laptop", "price": 1299, "tags": ["tech"] },
      { "id": "oops", "title": "Phone", "price": 799, "tags": ["tech"] }
    ]
  `);
}

export type ApiResponse =
  | { status: "success"; data: unknown }
  | { status: "error"; message: string }
  | { status: "loading" };
