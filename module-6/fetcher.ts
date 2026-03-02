export async function fetchJSON<T = unknown>(url: string): Promise<T> {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }

  const data = await res.json();
  return data as T;
}

export async function fetchObject<T extends object>(url: string): Promise<T> {
  const data = await fetchJSON<unknown>(url);

  if (typeof data !== "object" || data === null) {
    throw new Error("Expected an object response");
  }

  return data as T;
}
