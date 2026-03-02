import { fetchJSON } from "./fetcher";

export interface ApiResult<T> {
  success: boolean;
  data: T;
}

export type ApiResponse<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function fetchSafe<T>(url: string): Promise<ApiResponse<T>> {
  try {
    const data = await fetchJSON<T>(url);
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: (err as Error).message };
  }
}
