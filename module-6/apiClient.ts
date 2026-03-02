import { fetchJSON } from "./fetcher";
import { type ApiResult } from "./result";

export class ApiClient {
  constructor(private baseUrl: string) {}

  async get<T = unknown>(path: string): Promise<T> {
    return fetchJSON<T>(`${this.baseUrl}${path}`);
  }

  async getResult<T>(path: string): Promise<ApiResult<T>> {
    return this.get<ApiResult<T>>(path);
  }

  async post<T = unknown, B = unknown>(path: string, body: B): Promise<T> {
    const res = await fetch(`${this.baseUrl}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`POST failed: ${res.status}`);
    }

    return res.json() as Promise<T>;
  }
}
